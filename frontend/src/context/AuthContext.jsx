import React, { createContext, useCallback, useContext, useEffect, useRef, useState } from "react";
import { apiFetch } from "../services/api";

const AuthContext = createContext(undefined);

export function AuthProvider({ children }) {
  const [admin, setAdmin] = useState(null);
  const [isLoading, setIsLoading] = useState(false);
  const [hasChecked, setHasChecked] = useState(false);
  const inflightRef = useRef(null);

  const refreshSession = useCallback(async () => {
    if (inflightRef.current) return inflightRef.current;

    setIsLoading(true);
    const task = (async () => {
      try {
        const res = await apiFetch("/auth/me");
        setAdmin(res.data.admin);
      } catch {
        localStorage.removeItem("gw_admin_token");
        setAdmin(null);
      } finally {
        setHasChecked(true);
        setIsLoading(false);
        inflightRef.current = null;
      }
    })();

    inflightRef.current = task;
    return task;
  }, []);

  useEffect(() => {
    const hasToken = Boolean(localStorage.getItem("gw_admin_token"));
    const onAdminRoute =
      typeof window !== "undefined" && window.location.pathname.startsWith("/admin");

    if (hasToken || onAdminRoute) {
      refreshSession();
    } else {
      setHasChecked(false);
      setIsLoading(false);
    }
  }, [refreshSession]);

  const login = async (email, password) => {
    const res = await apiFetch("/auth/login", {
      method: "POST",
      body: JSON.stringify({ email, password }),
    });
    localStorage.setItem("gw_admin_token", res.data.token);
    setAdmin(res.data.admin);
    setHasChecked(true);
  };

  const logout = async () => {
    try {
      await apiFetch("/auth/logout", { method: "POST" });
    } finally {
      localStorage.removeItem("gw_admin_token");
      setAdmin(null);
      setHasChecked(true);
    }
  };

  return (
    <AuthContext.Provider value={{ admin, isLoading, hasChecked, login, logout, refreshSession }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error("useAuth must be used within AuthProvider");
  return ctx;
}
