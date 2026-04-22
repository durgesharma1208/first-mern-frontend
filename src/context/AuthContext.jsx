import { createContext, useEffect, useMemo, useState } from "react";

import { authService } from "../services/authService";

export const AuthContext = createContext(null);

const TOKEN_KEY = "todo_token";

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);
  const [token, setToken] = useState(localStorage.getItem(TOKEN_KEY));
  const [isAuthLoading, setIsAuthLoading] = useState(true);

  const saveAuthState = (nextToken, nextUser) => {
    localStorage.setItem(TOKEN_KEY, nextToken);
    setToken(nextToken);
    setUser(nextUser);
  };

  const clearAuthState = () => {
    localStorage.removeItem(TOKEN_KEY);
    setToken(null);
    setUser(null);
  };

  const register = async (payload) => {
    const data = await authService.register(payload);
    saveAuthState(data.token, data.user);
    return data;
  };

  const login = async (payload) => {
    const data = await authService.login(payload);
    saveAuthState(data.token, data.user);
    return data;
  };

  const logout = () => {
    clearAuthState();
  };

  const refreshUser = async () => {
    const data = await authService.getMe();
    setUser(data.user);
    return data.user;
  };

  const updateProfile = async (payload) => {
    const data = await authService.updateProfile(payload);
    setUser(data.user);
    return data;
  };

  const changePassword = async (payload) => {
    const data = await authService.changePassword(payload);
    return data;
  };

  useEffect(() => {
    const bootstrapAuth = async () => {
      if (!token) {
        setIsAuthLoading(false);
        return;
      }

      try {
        await refreshUser();
      } catch (error) {
        clearAuthState();
      } finally {
        setIsAuthLoading(false);
      }
    };

    bootstrapAuth();
  }, [token]);

  const value = useMemo(
    () => ({
      user,
      token,
      isAuthLoading,
      isLoggedIn: Boolean(user),
      register,
      login,
      logout,
      refreshUser,
      updateProfile,
      changePassword,
    }),
    [user, token, isAuthLoading],
  );

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}
