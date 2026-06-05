import type { AuthAction } from '../../context/AuthContext';
import type { VerificationCodePurpose } from '../../services/verificationCode/types';
import { isMainlandMobilePhone } from '../../utils/phone';
import type { AuthMode, LoginFormState } from './types';

export const LOGIN_CODE_RESEND_SECONDS = 60;

const MIN_PASSWORD_LENGTH = 6;

export const INITIAL_LOGIN_FORM: LoginFormState = {
  mode: 'login',
  phone: '',
  code: '',
  name: '',
  gender: '男',
  password: '',
};

export function requiresCode(mode: AuthMode): boolean {
  return mode === 'register' || mode === 'forgot_password';
}

export function getVerificationPurpose(mode: AuthMode): VerificationCodePurpose {
  if (mode === 'register') return 'register';
  if (mode === 'forgot_password') return 'reset_password';
  throw new Error('当前模式不需要验证码');
}

export function validateLoginForm(form: LoginFormState): string | null {
  if (!isMainlandMobilePhone(form.phone)) return '请输入正确的 11 位手机号码';
  if (!form.password) return form.mode === 'forgot_password' ? '请输入新密码' : '请输入密码';
  if (form.mode === 'login') return null;
  if (form.password.length < MIN_PASSWORD_LENGTH) return '密码不能少于 6 位';
  if (!form.code) return '请输入验证码';
  if (form.mode === 'register' && !form.name.trim()) return '请输入姓名';
  return null;
}

export function buildAuthAction(form: LoginFormState): AuthAction {
  if (form.mode === 'login') {
    return { action: 'login', phone: form.phone, password: form.password };
  }
  if (form.mode === 'register') {
    return {
      action: 'register',
      phone: form.phone,
      code: form.code,
      name: form.name,
      gender: form.gender,
      password: form.password,
    };
  }
  return { action: 'reset', phone: form.phone, code: form.code, password: form.password };
}
