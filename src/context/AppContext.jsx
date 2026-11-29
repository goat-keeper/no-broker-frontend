import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useRef,
  useState,
} from 'react';
import {
  useMutation,
  useQuery,
  useQueryClient,
} from '@tanstack/react-query';
import {
  addFavorite as saveFavorite,
  getFavorites as fetchFavorites,
  removeFavorite as deleteFavorite,
} from '../api/favorites';
import {
  createProperty as createPropertyRequest,
  getMyProperties,
} from '../api/properties';
import { queryKeys } from '../queryKeys';
import { useAuth } from './AuthContext';
import { MOCK_ENQUIRIES, MOCK_PROPERTIES } from '../data/properties';

const AppContext = createContext(undefined);

export const AppProvider = ({ children }) => {
  const { user } = useAuth();
  const userId = user?.id;
  const queryClient = useQueryClient();
  const favoritesQuery = useQuery({
    queryKey: queryKeys.favorites(userId),
    queryFn: fetchFavorites,
    enabled: Boolean(userId),
    retry: false,
  });
  const managedPropertiesQuery = useQuery({
    queryKey: queryKeys.managedProperties(userId),
    queryFn: getMyProperties,
    enabled: Boolean(userId),
    retry: false,
  });
  const [favoritePendingIds, setFavoritePendingIds] = useState([]);
  const [enquiries, setEnquiries] = useState(MOCK_ENQUIRIES);
  const [propertyOverrides, setPropertyOverrides] = useState({});
  const [toasts, setToasts] = useState([]);
  const pendingFavoriteIds = useRef(new Set());
  const favoriteProperties = favoritesQuery.data ?? [];
  const favorites = favoriteProperties.map(property => property.id);
  const favoritesLoading = Boolean(userId && favoritesQuery.isPending);
  const managedProperties = [
    ...(managedPropertiesQuery.data ?? []),
    ...MOCK_PROPERTIES,
  ].map(property => ({
    ...property,
    ...(propertyOverrides[property.id] ?? {}),
  }));
  const favoritesError = favoritesQuery.error
    ? typeof favoritesQuery.error.response?.data?.message === 'string'
      ? favoritesQuery.error.response.data.message
      : 'Could not load your saved properties. Please try again.'
    : null;

  const isFavorite = useCallback(
    propertyId => favorites.includes(propertyId),
    [favorites]
  );

  const addEnquiry = useCallback(enquiry => {
    const newEnquiry = {
      ...enquiry,
      id: globalThis.crypto.randomUUID(),
      date: new Date().toISOString().slice(0, 10),
      status: 'new',
    };
    setEnquiries(currentEnquiries => [newEnquiry, ...currentEnquiries]);
  }, []);

  const createPropertyMutation = useMutation({
    mutationFn: ({ propertyData }) => createPropertyRequest(propertyData),
    onSuccess: (property, { userId: mutationUserId }) => {
      queryClient.setQueryData(
        queryKeys.managedProperties(mutationUserId),
        currentProperties => [property, ...(currentProperties ?? [])]
      );
    },
  });

  const addManagedProperty = useCallback(
    propertyData => createPropertyMutation.mutateAsync({ propertyData, userId }),
    [createPropertyMutation, userId]
  );

  const updateManagedProperty = useCallback((propertyId, updates) => {
    setPropertyOverrides(currentOverrides => ({
      ...currentOverrides,
      [propertyId]: { ...currentOverrides[propertyId], ...updates },
    }));
  }, []);

  const updatePropertyStatus = useCallback((propertyId, status) => {
    setPropertyOverrides(currentOverrides => ({
      ...currentOverrides,
      [propertyId]: { ...currentOverrides[propertyId], status },
    }));
  }, []);

  const dismissToast = useCallback(toastId => {
    setToasts(currentToasts => currentToasts.filter(toast => toast.id !== toastId));
  }, []);

  const showToast = useCallback((message, type = 'success') => {
    setToasts(currentToasts => [
      ...currentToasts,
      { id: globalThis.crypto.randomUUID(), message, type },
    ]);
  }, []);

  const favoriteMutation = useMutation({
    mutationFn: ({ propertyId, removing }) => (
      removing
        ? deleteFavorite(propertyId).then(() => null)
        : saveFavorite(propertyId)
    ),
    onSuccess: (property, { propertyId, removing, userId: mutationUserId }) => {
      queryClient.setQueryData(queryKeys.favorites(mutationUserId), currentProperties => {
        const properties = currentProperties ?? [];
        return removing
          ? properties.filter(item => item.id !== propertyId)
          : [
              property,
              ...properties.filter(item => item.id !== propertyId),
            ];
      });
      showToast(removing ? 'Removed from saved' : 'Saved to favorites', removing ? 'info' : 'success');
    },
    onError: error => {
      const message = error.response?.data?.message;
      showToast(
        typeof message === 'string'
          ? message
          : 'Could not update saved properties. Please try again.',
        'error'
      );
    },
    onSettled: (_property, _error, { propertyId }) => {
      pendingFavoriteIds.current.delete(propertyId);
      setFavoritePendingIds(currentIds => currentIds.filter(id => id !== propertyId));
    },
  });

  const toggleFavorite = useCallback(propertyId => {
    if (!userId || favoritesLoading || pendingFavoriteIds.current.has(propertyId)) return;

    const removing = favorites.includes(propertyId);
    pendingFavoriteIds.current.add(propertyId);
    setFavoritePendingIds(currentIds => [...currentIds, propertyId]);
    favoriteMutation.mutate({ propertyId, removing, userId });
  }, [favoriteMutation, favorites, favoritesLoading, userId]);

  useEffect(() => {
    if (toasts.length === 0) return undefined;

    const timeoutIds = toasts.map(toast => (
      window.setTimeout(() => dismissToast(toast.id), 3000)
    ));
    return () => timeoutIds.forEach(timeoutId => window.clearTimeout(timeoutId));
  }, [toasts, dismissToast]);

  return (
    <AppContext.Provider
      value={{
        favorites,
        favoriteProperties,
        favoritePendingIds,
        favoritesLoading,
        favoritesError,
        enquiries,
        managedProperties,
        managedPropertiesLoading: Boolean(userId && managedPropertiesQuery.isPending),
        managedPropertiesError: managedPropertiesQuery.error
          ? typeof managedPropertiesQuery.error.response?.data?.message === 'string'
            ? managedPropertiesQuery.error.response.data.message
            : 'Could not load your properties. Please try again.'
          : null,
        addingProperty: createPropertyMutation.isPending,
        toasts,
        isFavorite,
        toggleFavorite,
        addEnquiry,
        addManagedProperty,
        updateManagedProperty,
        updatePropertyStatus,
        showToast,
        dismissToast,
      }}
    >
      {children}
    </AppContext.Provider>
  );
};

// Keep the app hook beside its provider for this small shared state context.
// eslint-disable-next-line react-refresh/only-export-components
export const useApp = () => {
  const context = useContext(AppContext);

  if (context === undefined) {
    throw new Error('useApp must be used within an AppProvider');
  }

  return context;
};
