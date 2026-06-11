import { AUTH_KEY } from "./constants";
import type { Session, User } from "./types";
import { getStore } from "./store";

export function getSession(): Session | null {
  if (typeof window === "undefined") return null;
  const stored = localStorage.getItem(AUTH_KEY);
  if (!stored) return null;
  return JSON.parse(stored) as Session;
}

export function setSession(session: Session) {
  if (typeof window === "undefined") return;
  localStorage.setItem(AUTH_KEY, JSON.stringify(session));
}

export function clearSession() {
  if (typeof window === "undefined") return;
  localStorage.removeItem(AUTH_KEY);
}

export function login(email: string, password: string): User | null {
  const data = getStore();
  const user = data.users.find(
    (u) => u.email.toLowerCase() === email.toLowerCase() && u.password === password
  );
  if (!user) return null;
  setSession({ userId: user.id, role: user.role });
  return user;
}

export function getCurrentUser(): User | null {
  const session = getSession();
  if (!session) return null;
  const data = getStore();
  return data.users.find((u) => u.id === session.userId) ?? null;
}
