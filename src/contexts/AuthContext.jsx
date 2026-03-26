import { createContext, useContext, useState, useEffect, useCallback } from 'react';
import authApi from '../api/authApi';
import userApi from '../api/userApi';

const AuthContext = createContext(null);

export function AuthProvider({ children }) {
  const [user, setUser] = useState(() => {
    const saved = localStorage.getItem('user');
    return saved ? JSON.parse(saved) : null;
  });
  const [loading, setLoading] = useState(true);

  const isAuthenticated = !!user;

  const hasRole = useCallback(
    (...roles) => {
      if (!user?.roles) return false;
      return roles.some((role) => user.roles.has?.(role) || user.roles.includes?.(role));
    },
    [user]
  );

  const isAdmin = useCallback(() => hasRole('ADMIN'), [hasRole]);
  const isStaff = useCallback(() => hasRole('STAFF', 'ADMIN'), [hasRole]);

  const login = async (usernameOrEmail, password) => {
    const res = await authApi.login({ usernameOrEmail, password });
    const { accessToken, refreshToken, user: userInfo } = res.data;
    localStorage.setItem('accessToken', accessToken);
    localStorage.setItem('refreshToken', refreshToken);

    const userData = {
      ...userInfo,
      roles: Array.isArray(userInfo.roles) ? userInfo.roles : [...(userInfo.roles || [])],
    };
    localStorage.setItem('user', JSON.stringify(userData));
    setUser(userData);
    return userData;
  };

  const register = async (data) => {
    const res = await authApi.register(data);
    const { accessToken, refreshToken, user: userInfo } = res.data;
    localStorage.setItem('accessToken', accessToken);
    localStorage.setItem('refreshToken', refreshToken);

    const userData = {
      ...userInfo,
      roles: Array.isArray(userInfo.roles) ? userInfo.roles : [...(userInfo.roles || [])],
    };
    localStorage.setItem('user', JSON.stringify(userData));
    setUser(userData);
    return userData;
  };

  const logout = async () => {
    try {
      const refreshToken = localStorage.getItem('refreshToken');
      if (refreshToken) {
        await authApi.logout({ refreshToken });
      }
    } catch (e) {
      // ignore
    } finally {
      localStorage.removeItem('accessToken');
      localStorage.removeItem('refreshToken');
      localStorage.removeItem('user');
      setUser(null);
    }
  };

  const refreshProfile = async () => {
    try {
      const res = await userApi.getMyProfile();
      const userData = {
        ...res.data,
        roles: Array.isArray(res.data.roles) ? res.data.roles : [...(res.data.roles || [])],
      };
      localStorage.setItem('user', JSON.stringify(userData));
      setUser(userData);
    } catch (e) {
      // ignore
    }
  };

  useEffect(() => {
    const token = localStorage.getItem('accessToken');
    if (token && user) {
      refreshProfile().finally(() => setLoading(false));
    } else {
      setLoading(false);
    }
  }, []);

  const value = {
    user,
    loading,
    isAuthenticated,
    hasRole,
    isAdmin,
    isStaff,
    login,
    register,
    logout,
    refreshProfile,
  };

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuth() {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
}

export default AuthContext;
