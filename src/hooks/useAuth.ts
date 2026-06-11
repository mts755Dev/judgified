"use client";

import { useCallback, useEffect, useState } from "react";
import { clearSession, getCurrentUser, getSession } from "@/lib/auth";
import type { Session, User } from "@/lib/types";

export function useAuth() {
  const [user, setUser] = useState<User | null>(null);
  const [session, setSessionState] = useState<Session | null>(null);
  const [loaded, setLoaded] = useState(false);

  useEffect(() => {
    setSessionState(getSession());
    setUser(getCurrentUser());
    setLoaded(true);
  }, []);

  const logout = useCallback(() => {
    clearSession();
    setUser(null);
    setSessionState(null);
  }, []);

  const refresh = useCallback(() => {
    setSessionState(getSession());
    setUser(getCurrentUser());
  }, []);

  return { user, session, loaded, logout, refresh };
}
