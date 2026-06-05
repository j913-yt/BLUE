import React, { createContext, useContext, useState, useEffect } from 'react';
import { useAppServices } from './AppServicesContext';
import type { MockUser } from '../types';
import { wait } from '../services/delay';
import { isMainlandMobilePhone } from '../utils/phone';

export type AuthAction =
  | { action: 'login'; phone: string; password: string }
  | { action: 'register'; phone: string; code: string; name: string; gender: '男' | '女'; password: string }
  | { action: 'reset'; phone: string; code: string; password: string };

interface AuthContextType {
  user: MockUser | null;
  login: (payload: AuthAction) => Promise<boolean>;
  logout: () => void;
  isLoginModalOpen: boolean;
  setLoginModalOpen: (isOpen: boolean) => void;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);
const DEMO_LOGIN_PASSWORD = '123456';
const MOCK_LOGIN_DELAY_MS = 800;

function readSavedUser(): MockUser | null {
  const savedUser = localStorage.getItem('mock_user');
  if (savedUser === null) return null;

  return JSON.parse(savedUser) as MockUser;
}

function assertValidLogin(payload: Extract<AuthAction, { action: 'login' }>): void {
  if (payload.password !== DEMO_LOGIN_PASSWORD) {
    throw new Error(`密码错误，演示密码为 ${DEMO_LOGIN_PASSWORD}`);
  }
}

function createMockUser(payload: AuthAction): MockUser {
  return {
    id: `U${Date.now()}`,
    phone: payload.phone,
    nickname: payload.action === 'register' ? payload.name : `用户${payload.phone.slice(-4)}`,
    gender: payload.action === 'register' ? payload.gender : undefined,
    role: 'customer',
    createdAt: new Date().toISOString(),
  };
}

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const { verificationCode } = useAppServices();
  const [user, setUser] = useState<MockUser | null>(null);
  const [isLoginModalOpen, setLoginModalOpen] = useState(false);

  useEffect(() => {
    setUser(readSavedUser());
  }, []);

  const login = async (payload: AuthAction) => {
    if (!isMainlandMobilePhone(payload.phone)) throw new Error('手机号格式不正确');
    if (payload.action === 'login') assertValidLogin(payload);

    if (payload.action === 'register') {
      await verificationCode.verifyCode({ phone: payload.phone, code: payload.code, purpose: 'register' });
    }

    if (payload.action === 'reset') {
      await verificationCode.verifyCode({ phone: payload.phone, code: payload.code, purpose: 'reset_password' });
    }

    await wait(MOCK_LOGIN_DELAY_MS);
    const mockUser = createMockUser(payload);
    setUser(mockUser);
    localStorage.setItem('mock_user', JSON.stringify(mockUser));
    return true;
  };

  const logout = () => {
    setUser(null);
    localStorage.removeItem('mock_user');
  };

  return (
    <AuthContext.Provider value={{ user, login, logout, isLoginModalOpen, setLoginModalOpen }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const context = useContext(AuthContext);
  if (context === undefined) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
}
