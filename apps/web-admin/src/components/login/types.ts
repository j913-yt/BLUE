export type AuthMode = 'login' | 'register' | 'forgot_password';
export type Gender = '男' | '女';

export interface LoginFormState {
  readonly mode: AuthMode;
  readonly phone: string;
  readonly code: string;
  readonly name: string;
  readonly gender: Gender;
  readonly password: string;
}
