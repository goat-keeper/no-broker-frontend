import { createContext, useCallback, useContext, useEffect, useState } from 'react';
import {
  completeProfile as completeProfileUser,
  getCurrentUser as fetchCurrentUser,
  login as loginUser,
  logout as logoutUser,
  register as registerUser,
  updateProfile as updateProfileUser,
} from '../api/auth';

const AuthContext = createContext(undefined);

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const getCurrentUser = useCallback(async () => {
    setLoading(true);
    try {
      const currentUser = await fetchCurrentUser();
      setUser(currentUser);
      setError(null);
      return currentUser;
    } catch (requestError) {
      if (requestError.response?.status === 401) {
        setUser(null);
        setError(null);
        return null;
      }

      setError(requestError);
      throw requestError;
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    let active = true;

    fetchCurrentUser()
      .then((currentUser) => {
        if (active) {
          setUser(currentUser);
          setError(null);
        }
      })
      .catch((requestError) => {
        if (!active) return;
        if (requestError.response?.status !== 401) {
          setError(requestError);
        }
      })
      .finally(() => {
        if (active) {
          setLoading(false);
        }
      });

    return () => {
      active = false;
    };
  }, []);

  const login = async (email, password) => {
    const response = await loginUser(email, password);
    setUser(response.user);
    setError(null);
    return response.user;
  };

  const register = async (userData) => {
    const response = await registerUser(userData);
    setUser(response.user);
    setError(null);
    return response.user;
  };

  const completeProfile = async (profileData) => {
    const response = await completeProfileUser(profileData);
    setUser(response.user);
    setError(null);
    return response.user;
  };

  const updateProfile = async (profileData) => {
    const response = await updateProfileUser(profileData);
    setUser(response.user);
    setError(null);
    return response.user;
  };

  const logout = async () => {
    await logoutUser();
    setUser(null);
    setError(null);
  };

  return (
    <AuthContext.Provider
      value={{
        user,
        loading,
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
