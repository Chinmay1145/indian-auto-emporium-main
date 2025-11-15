import React, { createContext, useContext, useEffect, useMemo, useState } from "react";

type AuthUser = {
  id: string;
  name: string;
  email: string;
};

type StoredUser = AuthUser & {
  passwordHash: string;
};

type AuthContextProps = {
  currentUser: AuthUser | null;
  isAuthenticated: boolean;
  register: (name: string, email: string, password: string) => Promise<{ success: boolean; message?: string }>;
  login: (email: string, password: string) => Promise<{ success: boolean; message?: string }>;
  logout: () => void;
  deleteAccount: () => void;
};

const AuthContext = createContext<AuthContextProps>({
  currentUser: null,
  isAuthenticated: false,
  register: async () => ({ success: false }),
  login: async () => ({ success: false }),
  logout: () => {},
  deleteAccount: () => {},
});

const USERS_KEY = "users";
const CURRENT_USER_KEY = "currentUser";

const toHex = (buffer: ArrayBuffer) => {
  const bytes = new Uint8Array(buffer);
  const hex: string[] = [];
  for (let i = 0; i < bytes.length; i++) {
    hex.push(bytes[i].toString(16).padStart(2, "0"));
  }
  return hex.join("");
};

const hashPassword = async (password: string) => {
  const enc = new TextEncoder();
  const data = enc.encode(password);
  const digest = await crypto.subtle.digest("SHA-256", data);
  return toHex(digest);
};

const readUsers = (): StoredUser[] => {
  try {
    const raw = localStorage.getItem(USERS_KEY);
    return raw ? JSON.parse(raw) : [];
  } catch {
    return [];
  }
};

const writeUsers = (users: StoredUser[]) => {
  localStorage.setItem(USERS_KEY, JSON.stringify(users));
};

export const useAuth = () => useContext(AuthContext);

export const AuthProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [currentUser, setCurrentUser] = useState<AuthUser | null>(null);

  useEffect(() => {
    try {
      const raw = localStorage.getItem(CURRENT_USER_KEY);
      if (raw) setCurrentUser(JSON.parse(raw));
    } catch {}
  }, []);

  useEffect(() => {
    if (currentUser) {
      localStorage.setItem(CURRENT_USER_KEY, JSON.stringify(currentUser));
    } else {
      localStorage.removeItem(CURRENT_USER_KEY);
    }
  }, [currentUser]);

  const register = async (name: string, email: string, password: string) => {
    const users = readUsers();
    const exists = users.some(u => u.email.toLowerCase() === email.toLowerCase());
    if (exists) return { success: false, message: "Email already registered" };
    const passwordHash = await hashPassword(password);
    const newUser: StoredUser = { id: crypto.randomUUID(), name, email, passwordHash };
    writeUsers([...users, newUser]);
    setCurrentUser({ id: newUser.id, name, email });
    return { success: true };
  };

  const login = async (email: string, password: string) => {
    const users = readUsers();
    const user = users.find(u => u.email.toLowerCase() === email.toLowerCase());
    if (!user) return { success: false, message: "Account not found" };
    const passwordHash = await hashPassword(password);
    if (passwordHash !== user.passwordHash) return { success: false, message: "Invalid credentials" };
    setCurrentUser({ id: user.id, name: user.name, email: user.email });
    return { success: true };
  };

  const logout = () => {
    setCurrentUser(null);
  };

  const deleteAccount = () => {
    if (!currentUser) return;
    const users = readUsers();
    const filtered = users.filter(u => u.id !== currentUser.id);
    writeUsers(filtered);
    setCurrentUser(null);
  };

  const value = useMemo(
    () => ({
      currentUser,
      isAuthenticated: !!currentUser,
      register,
      login,
      logout,
      deleteAccount,
    }),
    [currentUser]
  );

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
};