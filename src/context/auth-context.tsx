
"use client";

import React, { createContext, useState, useEffect, useContext, ReactNode, useCallback } from 'react';

interface User {
  id: number;
  username: string;
  email: string;
  is_staff: boolean;
}

interface AuthContextType {
  user: User | null;
  token: string | null;
  login: (token: string) => void;
  logout: () => void;
  isLoading: boolean;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

const isBrowser = () => typeof window !== 'undefined';

function decodeJwt(token: string) {
  try {
    const base64Url = token.split('.')[1];
    const base64 = base64Url.replace(/-/g, '+').replace(/_/g, '/');
    const jsonPayload = decodeURIComponent(
      atob(base64)
        .split('')
        .map(function (c) {
          return '%' + ('00' + c.charCodeAt(0).toString(16)).slice(-2);
        })
        .join('')
    );
    return JSON.parse(jsonPayload);
  } catch (error) {
    console.error("Failed to decode JWT:", error);
    return null;
  }
}

export const AuthProvider = ({ children }: { children: ReactNode }) => {
  const [user, setUser] = useState<User | null>(null);
  const [token, setToken] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  const logout = useCallback(() => {
    if (isBrowser()) {
      localStorage.removeItem('token');
    }
    setToken(null);
    setUser(null);
  }, []);

  useEffect(() => {
    const storedToken = isBrowser() ? localStorage.getItem('token') : null;
    if (storedToken) {
      try {
        const decoded: { user_id: number; username: string; email: string; is_staff: boolean; exp: number } = decodeJwt(storedToken);
        if (decoded && decoded.exp * 1000 > Date.now()) {
            setUser({ id: decoded.user_id, username: decoded.username, email: decoded.email, is_staff: decoded.is_staff });
            setToken(storedToken);
        } else {
            logout();
        }
      } catch (error) {
        console.error("Invalid token on initial load:", error);
        logout();
      }
    }
    setIsLoading(false);
  }, [logout]);

  const login = (newToken: string) => {
    if (isBrowser()) {
      localStorage.setItem('token', newToken);
    }
    try {
        const decoded: { user_id: number; username: string; email: string; is_staff: boolean; exp: number } = decodeJwt(newToken);
        if (decoded) {
            setUser({ id: decoded.user_id, username: decoded.username, email: decoded.email, is_staff: decoded.is_staff });
            setToken(newToken);
        } else {
            logout();
        }
    } catch(e) {
        console.error("Failed to process new token:", e);
        logout();
    }
  };
  
  const value = { user, token, login, logout, isLoading };

  return (
    <AuthContext.Provider value={value}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (context === undefined) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};
