import React, { createContext, useContext, useEffect, useState, ReactNode } from 'react';
import { api } from '../lib/api';

interface User {
  id: string;
  name: string;
  email: string;
  subscriptionType: 'free' | 'premium';
  monthlyUsage: number;
  usageResetDate: string;
}

interface AuthContextType {
  user: User | null;
  token: string | null;
  isLoading: boolean;
  login: (email: string, password: string) => Promise<{ success: boolean; error?: string }>;
  register: (name: string, email: string, password: string) => Promise<{ success: boolean; error?: string }>;
  logout: () => void;
  updateUser: (userData: Partial<User>) => Promise<void>;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<User | null>(null);
  const [token, setToken] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  // Initialize token from localStorage on client side only
  useEffect(() => {
    if (typeof window !== 'undefined') {
      const storedToken = localStorage.getItem('token');
      setToken(storedToken);
    } else {
      setIsLoading(false);
    }
  }, []);

  useEffect(() => {
    if (token) {
      loadUserProfile();
    } else {
      setIsLoading(false);
    }
  }, [token]);

  const loadUserProfile = async () => {
    try {
      const data = await api.getUserProfile();
      if (data.success) {
        setUser(data.user);
      } else {
        // Invalid token, clear it
        logout();
      }
    } catch (error) {
      console.error('Failed to load user profile:', error);
      // Don't logout on network errors, just set loading to false
      setIsLoading(false);
    } finally {
      setIsLoading(false);
    }
  };

  const login = async (email: string, password: string) => {
    try {
      const data = await api.login({ email, password });

      if (data.success) {
        setUser(data.user);
        setToken(data.tokens.accessToken);
        return { success: true };
      } else {
        return { success: false, error: data.error || 'Login failed' };
      }
    } catch (error) {
      console.error('Login error:', error);
      return { success: false, error: 'Network error' };
    }
  };

  const register = async (name: string, email: string, password: string) => {
    try {
      const data = await api.register({ name, email, password });

      if (data.success) {
        setUser(data.user);
        setToken(data.tokens.accessToken);
        return { success: true };
      } else {
        return { success: false, error: data.error || 'Registration failed' };
      }
    } catch (error) {
      console.error('Registration error:', error);
      return { success: false, error: 'Network error' };
    }
  };

  const logout = () => {
    api.logout();
    setUser(null);
    setToken(null);
    setIsLoading(false);
  };

  const updateUser = async (userData: Partial<User>) => {
    try {
      const data = await api.updateUserProfile(userData);
      if (data.success) {
        setUser(data.user);
      }
    } catch (error) {
      console.error('Failed to update user:', error);
    }
  };

  const value = {
    user,
    token,
    isLoading,
    login,
    register,
    logout,
    updateUser,
  };

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuth() {
  const context = useContext(AuthContext);
  if (context === undefined) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
}