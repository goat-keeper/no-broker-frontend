import { createContext, useCallback, useContext } from 'react';
import { useQuery, useQueryClient } from '@tanstack/react-query';
import {
  completeProfile as completeProfileUser,
  getCurrentUser as fetchCurrentUser,
  login as loginUser,
  logout as logoutUser,
  register as registerUser,
  updateProfile as updateProfileUser,
} from '../api/auth';
import { queryKeys } from '../queryKeys';

const AuthContext = createContext(undefined);

async function fetchCurrentUserOrNull() {
  try {
    return await fetchCurrentUser();
  } catch (error) {
    if (error.response?.status === 401) return null;
    throw error;
  }
}

export const AuthProvider = ({ children }) => {
  const queryClient = useQueryClient();
  const {
    data: user,
    error,
    isPending,
    refetch: refetchCurrentUser,
  } = useQuery({
    queryKey: queryKeys.currentUser,
    queryFn: fetchCurrentUserOrNull,
    retry: false,
  });

  const getCurrentUser = useCallback(async () => {
    const result = await refetchCurrentUser();
    if (result.error) throw result.error;
    return result.data ?? null;
  }, [refetchCurrentUser]);

  const login = async (email, password) => {
    const response = await loginUser(email, password);
    queryClient.setQueryData(queryKeys.currentUser, response.user);
    queryClient.removeQueries({ queryKey: ['favorites'] });
    return response.user;
  };

  const register = async (userData) => {
    const response = await registerUser(userData);
    queryClient.setQueryData(queryKeys.currentUser, response.user);
    queryClient.removeQueries({ queryKey: ['favorites'] });
    return response.user;
  };

  const completeProfile = async (profileData) => {
    const response = await completeProfileUser(profileData);
    queryClient.setQueryData(queryKeys.currentUser, response.user);
    return response.user;
  };

  const updateProfile = async (profileData) => {
    const response = await updateProfileUser(profileData);
    queryClient.setQueryData(queryKeys.currentUser, response.user);
    return response.user;
  };

  const logout = async () => {
    await logoutUser();
    queryClient.setQueryData(queryKeys.currentUser, null);
    queryClient.removeQueries({ queryKey: ['favorites'] });
  };

  return (
    <AuthContext.Provider
      value={{
        user: user ?? null,
        loading: isPending,
        error,
        login,
        register,
        completeProfile,
        updateProfile,
        logout,
        getCurrentUser,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
};

// Keep the hook alongside its provider; this file intentionally contains both.
// eslint-disable-next-line react-refresh/only-export-components
export const useAuth = () => {
  const context = useContext(AuthContext);

  if (context === undefined) {
    throw new Error('useAuth must be used within an AuthProvider');
  }

  return context;
};
