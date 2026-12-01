'use client';

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from 'react';
import api, { setAuthToken } from '@/services/api';

type User = {
  id: string;
  name: string;
  email: string;
};

type AuthContextType = {
  user: User | null;
  token: string | null;
  isLoading: boolean;
  login: (email: string, password: string) => Promise<void>;
  signup: (email: string, password: string, name: string) => Promise<void>;
  logout: () => void;
};

type AuthState = {
  user: User | null;
  token: string | null;
  initialized: boolean;
};

const AuthContext = createContext<AuthContextType | undefined>(undefined);

const decodeToken = (token: string): User | null => {
  try {
    const payload = token.split('.')[1];
    if (!payload) {
      return null;
    }

    const normalized = payload.replace(/-/g, '+').replace(/_/g, '/');
    const decoded = JSON.parse(atob(normalized)) as {
      sub?: string;
      name?: string;
      email?: string;
      exp?: number;
    };

    if (!decoded.sub || !decoded.name || !decoded.email) {
      return null;
    }

    if (decoded.exp && decoded.exp * 1000 < Date.now()) {
      return null;
    }

    return {
      id: decoded.sub,
      name: decoded.name,
      email: decoded.email,
    };
  } catch {
    return null;
  }
};

export const useAuth = (): AuthContextType => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};

export function AuthProvider({ children }: { children: ReactNode }) {
  const [authState, setAuthState] = useState<AuthState>({
    user: null,
    token: null,
    initialized: false,
  });

  useEffect(() => {
    const storedToken = localStorage.getItem('token');
    const storedUser = storedToken ? decodeToken(storedToken) : null;

    if (storedToken && !storedUser) {
      localStorage.removeItem('token');
    }

    setAuthToken(storedUser ? storedToken : null);

    // Hydrating auth from localStorage must happen after mount to stay SSR-safe.
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setAuthState({
      user: storedUser,
      token: storedUser ? storedToken : null,
      initialized: true,
    });
  }, []);

  const persistSession = useCallback((nextToken: string) => {
    const nextUser = decodeToken(nextToken);
    if (!nextUser) {
      throw new Error('Invalid token received from server');
    }

    localStorage.setItem('token', nextToken);
    setAuthToken(nextToken);
    setAuthState({ user: nextUser, token: nextToken, initialized: true });
  }, []);

  const login = useCallback(
    async (email: string, password: string) => {
      const { data } = await api.post<{ token: string }>('/auth/login', {
        email,
        password,
      });
      persistSession(data.token);
    },
    [persistSession]
  );

  const signup = useCallback(
    async (email: string, password: string, name: string) => {
      await api.post('/auth/signup', { email, password, name });
      const { data } = await api.post<{ token: string }>('/auth/login', {
        email,
        password,
      });
      persistSession(data.token);
    },
    [persistSession]
  );

  const logout = useCallback(() => {
    localStorage.removeItem('token');
    setAuthToken(null);
    setAuthState({ user: null, token: null, initialized: true });
  }, []);

  const value = useMemo<AuthContextType>(
    () => ({
      user: authState.user,
      token: authState.token,
      isLoading: !authState.initialized,
      login,
      signup,
      logout,
    }),
    [authState, login, signup, logout]
  );

  if (!authState.initialized) {
    return <div>Loading...</div>;
  }

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export default AuthContext;
