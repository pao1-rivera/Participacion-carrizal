"use client";

import React, { createContext, useContext, useEffect, useState } from 'react';
import { DEMO_ACCOUNTS, DemoAccount } from '@/app/lib/demoAccounts';
import { demoClient } from '@/app/lib/demoClient';
import { Role } from '@/types';

export interface UserProfile {
  id: string;
  email: string;
  nombre: string;
  apellido: string;
  cedula: string;
  telefono: string;
  rolNombre: Role;
  createdAt: string;
  nombreSala?: string;
  nombreComuna?: string;
  nombreConsejo?: string;
  id_consejo?: number;
  activo: boolean;
}

export interface RegisterData {
  email: string;
  password: string;
  nombre: string;
  apellido: string;
  cedula: string;
  telefono: string;
  rolNombre: Role;
}

interface AuthContextType {
  user: UserProfile | null;
  login: (email: string, password: string) => Promise<void>;
  logout: () => Promise<void>;
  register: (data: RegisterData) => Promise<void>;
  isLoading: boolean;
  error: string | null;
}

const SESSION_KEY = 'participacion-carrizal-demo-user';
const AuthContext = createContext<AuthContextType | undefined>(undefined);

const toProfile = (account: DemoAccount): UserProfile => ({
  id: account.id,
  email: account.email,
  nombre: account.nombre,
  apellido: account.apellido,
  cedula: account.cedula,
  telefono: account.telefono,
  rolNombre: account.role,
  createdAt: '2026-01-01T00:00:00.000Z',
  nombreSala: account.nombreSala,
  nombreComuna: account.nombreComuna,
  nombreConsejo: account.nombreConsejo,
  id_consejo: account.id_consejo,
  activo: true,
});

export const AuthProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [user, setUser] = useState<UserProfile | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    try {
      const saved = window.localStorage.getItem(SESSION_KEY);
      if (saved) {
        const profile = JSON.parse(saved) as UserProfile;
        if (DEMO_ACCOUNTS.some((account) => account.id === profile.id)) {
          setUser(profile);
          demoClient.auth.setDemoUser(profile);
        } else {
          window.localStorage.removeItem(SESSION_KEY);
        }
      }
    } catch (loadError) {
      console.error('No se pudo cargar la sesión demo local:', loadError);
      window.localStorage.removeItem(SESSION_KEY);
    } finally {
      setIsLoading(false);
    }
  }, []);

  const login = async (email: string, password: string) => {
    setIsLoading(true);
    setError(null);
    try {
      const account = DEMO_ACCOUNTS.find(
        (candidate) =>
          candidate.email.toLowerCase() === email.trim().toLowerCase() &&
          candidate.password === password,
      );
      if (!account) throw new Error('Correo o contraseña demo incorrectos.');

      const profile = toProfile(account);
      window.localStorage.setItem(SESSION_KEY, JSON.stringify(profile));
      demoClient.auth.setDemoUser(profile);
      setUser(profile);
    } catch (loginError) {
      const message = loginError instanceof Error ? loginError.message : 'No se pudo iniciar la sesión demo.';
      setError(message);
      throw new Error(message);
    } finally {
      setIsLoading(false);
    }
  };

  const logout = async () => {
    window.localStorage.removeItem(SESSION_KEY);
    demoClient.auth.setDemoUser(null);
    setUser(null);
  };

  const register = async () => {
    throw new Error('El registro de cuentas no está disponible en el modo demo local.');
  };

  return (
    <AuthContext.Provider value={{ user, login, logout, register, isLoading, error }}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) throw new Error('useAuth must be used within AuthProvider');
  return context;
};
