import type { PaymentChannel } from '../../services/payment/types';
import { isMainlandMobilePhone } from '../../utils/phone';
import type { RegistrationFormData } from './types';

export const DEFAULT_PAYMENT_CHANNEL: PaymentChannel = 'wechat';
export const CODE_RESEND_SECONDS = 60;

export const INITIAL_REGISTRATION_FORM: RegistrationFormData = {
  name: '',
  phone: '',
  code: '',
  age: '',
  course: '',
  campus: '南山店',
  isOldStudent: 'false',
  paymentChannel: DEFAULT_PAYMENT_CHANNEL,
};

export function validateRegistrationForm(form: RegistrationFormData): string | null {
  if (!form.name.trim()) return '请输入家长姓名';
  if (!isMainlandMobilePhone(form.phone)) return '请输入正确的 11 位手机号码';
  if (!form.code) return '请输入验证码';
  if (!form.course) return '请选择意向课程';
  return null;
}

export function createRegistrationOrderId(): string {
  return `REG${Date.now()}`;
}
