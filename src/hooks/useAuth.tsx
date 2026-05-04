import React, { useEffect, useState, createContext, useContext } from 'react';
import { User, mockUsers } from '../data/mockUsers';
import { useTermsAcceptance } from './useTermsAcceptance';
interface AuthContextType {
  user: User | null;
  login: (email: string, type: 'artist' | 'promoter') => Promise<void>;
  signup: (userData: Omit<User, 'id'>) => Promise<void>;
  logout: () => void;
  updateUser: (updates: Partial<User>) => void;
  isLoading: boolean;
}
const AuthContext = createContext<AuthContextType | undefined>(undefined);
export function AuthProvider({
  children
}: {
  children: ReactNode;
}) {
  const [user, setUser] = useState<User | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  useEffect(() => {
    // Check localStorage on mount
    const storedUser = localStorage.getItem('opener_user');
    if (storedUser) {
      try {
        setUser(JSON.parse(storedUser));
      } catch (e) {
        console.error('Failed to parse user from local storage');
        localStorage.removeItem('opener_user');
      }
    }
    setIsLoading(false);
  }, []);
  const login = async (email: string, type: 'artist' | 'promoter') => {
    setIsLoading(true);
    // Simulate API call
    await new Promise(resolve => setTimeout(resolve, 800));
    // Find mock user or create a temporary one for demo purposes
    const foundUser = mockUsers.find(u => u.email === email && u.type === type);
    const userToLogin = foundUser || {
      id: Math.random().toString(36).substr(2, 9),
      email,
      name: email.split('@')[0],
      type,
      bandName: type === 'artist' ? 'My Awesome Band' : undefined,
      subscriptionTier: 'free',
      subscriptionStatus: 'active',
      subscriptionStartDate: new Date().toISOString()
    };
    setUser(userToLogin);
    localStorage.setItem('opener_user', JSON.stringify(userToLogin));
    setIsLoading(false);
  };
  const signup = async (userData: Omit<User, 'id'>) => {
    setIsLoading(true);
    // Simulate API call
    await new Promise(resolve => setTimeout(resolve, 800));
    const newUser: User = {
      ...userData,
      id: Math.random().toString(36).substr(2, 9),
      subscriptionTier: 'free',
      subscriptionStatus: 'active',
      subscriptionStartDate: new Date().toISOString()
    };
    setUser(newUser);
    localStorage.setItem('opener_user', JSON.stringify(newUser));
    setIsLoading(false);
  };
  const logout = () => {
    setUser(null);
    localStorage.removeItem('opener_user');
  };
  const updateUser = (updates: Partial<User>) => {
    if (!user) return;
    const updatedUser = {
      ...user,
      ...updates
    };
    setUser(updatedUser);
    localStorage.setItem('opener_user', JSON.stringify(updatedUser));
  };
  return <AuthContext.Provider value={{
    user,
    login,
    signup,
    logout,
    updateUser,
    isLoading
  }}>
      {children}
    </AuthContext.Provider>;
}
export function useAuth() {
  const [user, setUser] = useState<User | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const {
    needsAcceptance,
    acceptTerms,
    loading: termsLoading
  } = useTermsAcceptance(user?.id || null);
  useEffect(() => {
    // Check if user is logged in
    const storedUser = localStorage.getItem('user');
    if (storedUser) {
      setUser(JSON.parse(storedUser));
    }
    setIsLoading(false);
  }, []);
  const login = async (email: string, type: 'artist' | 'promoter') => {
    setIsLoading(true);
    // Simulate API call
    await new Promise(resolve => setTimeout(resolve, 800));
    // Find mock user or create a temporary one for demo purposes
    const foundUser = mockUsers.find(u => u.email === email && u.type === type);
    const userToLogin = foundUser || {
      id: Math.random().toString(36).substr(2, 9),
      email,
      name: email.split('@')[0],
      type,
      bandName: type === 'artist' ? 'My Awesome Band' : undefined,
      subscriptionTier: 'free',
      subscriptionStatus: 'active',
      subscriptionStartDate: new Date().toISOString()
    };
    setUser(userToLogin);
    localStorage.setItem('opener_user', JSON.stringify(userToLogin));
    setIsLoading(false);
  };
  const signup = async (userData: Omit<User, 'id'>) => {
    setIsLoading(true);
    // Simulate API call
    await new Promise(resolve => setTimeout(resolve, 800));
    const newUser: User = {
      ...userData,
      id: Math.random().toString(36).substr(2, 9),
      subscriptionTier: 'free',
      subscriptionStatus: 'active',
      subscriptionStartDate: new Date().toISOString()
    };
    setUser(newUser);
    localStorage.setItem('opener_user', JSON.stringify(newUser));
    setIsLoading(false);
  };
  const logout = () => {
    setUser(null);
    localStorage.removeItem('opener_user');
  };
  const updateUser = (updates: Partial<User>) => {
    if (!user) return;
    const updatedUser = {
      ...user,
      ...updates
    };
    setUser(updatedUser);
    localStorage.setItem('opener_user', JSON.stringify(updatedUser));
  };
  return {
    user,
    isLoading: isLoading || termsLoading,
    needsTermsAcceptance: needsAcceptance,
    acceptTerms,
    login,
    signup,
    logout,
    updateUser
  };
}