import React, { createContext, useContext, useState, useEffect } from 'react';
import type { MockUser } from '../types';

interface AuthContextType {
  user: MockUser | null;
  login: (phone: string, code: string) => Promise<boolean>;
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

  const login = async (phone: string, code: string) => {
    return new Promise<boolean>((resolve, reject) => {
      // 模拟网络请求延迟
      setTimeout(() => {
        if (!/^1\d{10}$/.test(phone)) {
          reject(new Error('手机号格式不正确'));
          return;
        }
        if (code !== '123456') {
          reject(new Error('验证码错误，请输入演示验证码 123456'));
          return;
        }

        const mockUser: MockUser = {
          id: `U${Date.now()}`,
          phone,
          nickname: `用户${phone.slice(-4)}`,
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
