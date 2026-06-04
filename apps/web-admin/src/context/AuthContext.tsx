import React, { createContext, useContext, useState, useEffect } from 'react';
import type { MockUser } from '@blue/shared';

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

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [user, setUser] = useState<MockUser | null>(null);
  const [isLoginModalOpen, setLoginModalOpen] = useState(false);

  useEffect(() => {
    // 模拟从 localStorage 恢复登录状态
    const savedUser = localStorage.getItem('mock_user');
    if (savedUser) {
      try {
        setUser(JSON.parse(savedUser));
      } catch (e) {
        console.error(e);
      }
    }
  }, []);

  const login = async (payload: AuthAction) => {
    return new Promise<boolean>((resolve, reject) => {
      // 模拟网络请求延迟
      setTimeout(() => {
        if (!/^1\d{10}$/.test(payload.phone)) {
          reject(new Error('手机号格式不正确'));
          return;
        }

        if (payload.action === 'login') {
          if (payload.password !== '123456') {
            reject(new Error('密码错误，演示密码为 123456'));
            return;
          }
        } else {
          // register 或 reset 模式下需要校验验证码
          if (payload.code !== '123456') {
            reject(new Error('验证码错误，请输入演示验证码 123456'));
            return;
          }
        }

        const mockUser: MockUser = {
          id: `U${Date.now()}`,
          phone: payload.phone,
          nickname: payload.action === 'register' ? payload.name : `用户${payload.phone.slice(-4)}`,
          gender: payload.action === 'register' ? payload.gender : undefined,
          role: 'customer',
          createdAt: new Date().toISOString(),
        };

        setUser(mockUser);
        localStorage.setItem('mock_user', JSON.stringify(mockUser));
        resolve(true);
      }, 800);
    });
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
