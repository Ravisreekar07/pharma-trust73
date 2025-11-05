'use client';

import type { ReactNode } from 'react';
import React, { createContext, useState, useEffect, useCallback } from 'react';
import type { User, Role } from '@/lib/types';
import { users as mockUsers } from '@/lib/data';

interface AuthContextType {
  user: User | null;
  loading: boolean;
  login: (email: string, role: Role) => void;
  logout: () => void;
  register: (newUser: Omit<User, 'id' | 'avatar'>) => void;
  updateUser: (updatedData: Partial<Omit<User, 'id' | 'role'>>) => void;
}

export const AuthContext = createContext<AuthContextType | undefined>(undefined);

// In a real app, this would be persisted on a server.
let users = [...mockUsers];

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<User | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    try {
      const storedUser = localStorage.getItem('pharma-user');
      if (storedUser) {
        setUser(JSON.parse(storedUser));
      }
    } catch (error) {
      console.error('Failed to parse user from localStorage', error);
      localStorage.removeItem('pharma-user');
    } finally {
      setLoading(false);
    }
  }, []);

  const login = useCallback((email: string, role: Role) => {
    setLoading(true);
    const userToLogin = users.find(
      (u) => u.email.toLowerCase() === email.toLowerCase() && u.role === role
    );

    if (userToLogin) {
      setUser(userToLogin);
      localStorage.setItem('pharma-user', JSON.stringify(userToLogin));
      setLoading(false);
    } else {
      setLoading(false);
      throw new Error('Invalid credentials or role. Please try again.');
    }
  }, []);

  const logout = useCallback(() => {
    setUser(null);
    localStorage.removeItem('pharma-user');
  }, []);

  const register = useCallback((newUser: Omit<User, 'id' | 'avatar'>) => {
    const existingUser = users.find(u => u.email.toLowerCase() === newUser.email.toLowerCase());
    if (existingUser) {
      throw new Error('A user with this email already exists.');
    }

    const userWithId: User = {
      ...newUser,
      id: (users.length + 1).toString(),
      avatar: `/avatars/0${(users.length % 5) + 1}.png`,
    };

    users.push(userWithId);
    // In a real app, you would also save this to your backend.
  }, []);
  
  const updateUser = useCallback((updatedData: Partial<Omit<User, 'id' | 'role'>>) => {
    if (!user) return;

    const updatedUser = { ...user, ...updatedData };
    setUser(updatedUser);
    localStorage.setItem('pharma-user', JSON.stringify(updatedUser));

    // Also update the mock users array
    const userIndex = users.findIndex(u => u.id === user.id);
    if (userIndex !== -1) {
      users[userIndex] = updatedUser;
    }
  }, [user]);

  return (
    <AuthContext.Provider value={{ user, loading, login, logout, register, updateUser }}>
      {children}
    </AuthContext.Provider>
  );
}
