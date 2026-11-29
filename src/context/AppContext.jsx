import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useState,
} from 'react';
import { MOCK_ENQUIRIES, MOCK_PROPERTIES } from '../data/properties';

const AppContext = createContext(undefined);

export const AppProvider = ({ children }) => {
  const [favorites, setFavorites] = useState([]);
  const [enquiries, setEnquiries] = useState(MOCK_ENQUIRIES);
  const [managedProperties, setManagedProperties] = useState(MOCK_PROPERTIES);
  const [toasts, setToasts] = useState([]);

  const isFavorite = useCallback(
    propertyId => favorites.includes(propertyId),
    [favorites]
  );

  const toggleFavorite = useCallback(propertyId => {
    setFavorites(currentFavorites => (
      currentFavorites.includes(propertyId)
        ? currentFavorites.filter(id => id !== propertyId)
        : [...currentFavorites, propertyId]
    ));
  }, []);

  const addEnquiry = useCallback(enquiry => {
    const newEnquiry = {
      ...enquiry,
      id: globalThis.crypto.randomUUID(),
      date: new Date().toISOString().slice(0, 10),
      status: 'new',
    };
    setEnquiries(currentEnquiries => [newEnquiry, ...currentEnquiries]);
  }, []);

  const addManagedProperty = useCallback(property => {
    setManagedProperties(currentProperties => [property, ...currentProperties]);
  }, []);

  const updateManagedProperty = useCallback((propertyId, updates) => {
    setManagedProperties(currentProperties => currentProperties.map(property => (
      property.id === propertyId ? { ...property, ...updates } : property
    )));
  }, []);

  const updatePropertyStatus = useCallback((propertyId, status) => {
    setManagedProperties(currentProperties => currentProperties.map(property => (
      property.id === propertyId ? { ...property, status } : property
    )));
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
        enquiries,
        managedProperties,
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
