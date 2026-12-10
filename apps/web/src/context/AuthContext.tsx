"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from "react";
import api, { setAuthToken } from "@/services/api";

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
    const payload = token.split(".")[1];
    if (!payload) {
      return null;
    }

    const normalized = payload.replace(/-/g, "+").replace(/_/g, "/");
    const decoded = JSON.parse(atob(normalized)) as {
      sub?: string;
      name?: string;
      email?: string;
      exp?: number;
    };

    if (!decoded.sub || !decoded.name || !decoded.email) {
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

const authReducer = (state: AuthState, action: {
  type: "SET_USER" | "SET_TOKEN" | "SET_INITIALIZED" | "LOGIN_SUCCESS" | "LOGOUT";
  payload?: any;
}): AuthState => {
  switch (action.type) {
    case "SET_USER":
      return { ...state, user: action.payload?.user ?? null };
    case "SET_TOKEN":
      return { ...state, token: action.payload?.token ?? null };
    case "SET_INITIALIZED":
      return { ...state, initialized: true };
    case "LOGIN_SUCCESS":
      const user = decodeToken(action.payload?.token ?? "");
      return {
        user,
        token: action.payload?.token ?? null,
        initialized: state.initialized,
      };
    case "LOGOUT":
      return { user: null, token: null, initialized: state.initialized };
    default:
      return state;
  }
};

const AuthProvider = ({ children }: { children: ReactNode }) => {
  const [authState, dispatch] = useReducer(authReducer, {
    user: null,
    token: null,
    initialized: false,
  });

  const login = async (email: string, password: string, name: string) => {
    try {
      const response = await api.post("/api/auth/login", { email, password, name });
      const token = response.data.token;
      const user = decodeToken(token);
      if (user && token) {
        localStorage.setItem("token", token);
        dispatch({ type: "LOGIN_SUCCESS", payload: { token } });
      }
    } catch (error) {
      console.error("Login failed:", error);
      throw error;
    }
  };

  const signup = async (email: string, password: string, name: string) => {
    try {
      const response = await api.post("/api/auth/register", { email, password, name });
      const token = response.data.token;
      const user = decodeToken(token);
      if (user && token) {
        localStorage.setItem("token", token);
        dispatch({ type: "LOGIN_SUCCESS", payload: { token } });
      }
    } catch (error) {
      console.error("Signup failed:", error);
      throw error;
    }
  };

  const logout = () => {
    localStorage.removeItem("token");
    dispatch({ type: "LOGOUT" });
  };

  // Initialize auth state on mount
  useEffect(() => {
    const token = localStorage.getItem("token");
    if (token) {
      const user = decodeToken(token);
      if (user) {
        dispatch({ type: "SET_USER", payload: { user } });
        dispatch({ type: "SET_TOKEN", payload: { token } });
      }
    }
    dispatch({ type: "SET_INITIALIZED" });
  }, []);

  return (
    <AuthContext.Provider value={authState}>
      {children}
    </AuthContext.Provider>
  );
};

export useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error("useAuth must be used within an AuthProvider");
  }
  return context;
};

export const AuthContextProvider = AuthProvider;

export default AuthContext;