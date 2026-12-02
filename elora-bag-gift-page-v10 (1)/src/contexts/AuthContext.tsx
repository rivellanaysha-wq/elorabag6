import React, { createContext, useContext, useMemo } from 'react';
import { useLocalStorage } from '../hooks/useLocalStorage';
import type { PublicUser, StoredUser } from '../types/user';
import { createSalt, hashPassword } from '../utils/crypto';

interface AuthResult {
  ok: boolean;
  message: string;
}

interface AuthContextValue {
  user: PublicUser | null;
  register: (data: {name: string;email: string;phone: string;password: string;}) => Promise<AuthResult>;
  login: (email: string, password: string) => Promise<AuthResult>;
  logout: () => void;
  updateProfile: (data: {name: string;phone: string;}) => void;
}

const AuthContext = createContext<AuthContextValue | null>(null);

export function AuthProvider({ children }: {children: React.ReactNode;}) {
  const [users, setUsers] = useLocalStorage<StoredUser[]>('elora-users', []);
  const [session, setSession] = useLocalStorage<string | null>('elora-session', null);

  const user = useMemo<PublicUser | null>(() => {
    const u = users.find((x) => x.email === session);
    return u ? { name: u.name, email: u.email, phone: u.phone, createdAt: u.createdAt } : null;
  }, [users, session]);

  const register: AuthContextValue['register'] = async ({ name, email, phone, password }) => {
    const normalized = email.trim().toLowerCase();
    if (users.some((u) => u.email === normalized)) return { ok: false, message: 'Email sudah terdaftar. Silakan masuk.' };
    const salt = createSalt();
    const passwordHash = await hashPassword(password, salt);
    setUsers((prev) => [
    ...prev,
    { name: name.trim(), email: normalized, phone: phone.trim(), salt, passwordHash, createdAt: new Date().toISOString() }]
    );
    setSession(normalized);
    return { ok: true, message: 'Akun demo berhasil dibuat.' };
  };

  const login: AuthContextValue['login'] = async (email, password) => {
    const normalized = email.trim().toLowerCase();
    const u = users.find((x) => x.email === normalized);
    if (!u) return { ok: false, message: 'Email belum terdaftar.' };
    const hash = await hashPassword(password, u.salt);
    if (hash !== u.passwordHash) return { ok: false, message: 'Kata sandi salah.' };
    setSession(normalized);
    return { ok: true, message: `Selamat datang kembali, ${u.name}!` };
  };

  const logout = () => setSession(null);

  const updateProfile = ({ name, phone }: {name: string;phone: string;}) =>
  setUsers((prev) => prev.map((u) => u.email === session ? { ...u, name, phone } : u));

  return (
    <AuthContext.Provider value={{ user, register, login, logout, updateProfile }}>{children}</AuthContext.Provider>);

}

export function useAuth() {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error('useAuth must be used within AuthProvider');
  return ctx;
}