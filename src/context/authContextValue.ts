import { createContext } from 'react';
import type { MockUser } from '../types';
import type { AuthAction } from './AuthContext';

export interface AuthContextType {
  readonly user: MockUser | null;
  readonly login: (payload: AuthAction) => Promise<boolean>;
  readonly logout: () => void;
  readonly isLoginModalOpen: boolean;
  readonly setLoginModalOpen: (isOpen: boolean) => void;
}

export const AuthContext = createContext<AuthContextType | undefined>(undefined);
