import { AlertCircle } from 'lucide-react';
import {
  MAINLAND_PHONE_LENGTH,
  normalizePhoneInput,
} from '../../utils/phone';
import type { AuthMode, Gender } from './types';

interface AuthHeaderProps {
  readonly mode: AuthMode;
  readonly onModeChange: (mode: AuthMode) => void;
}

export function AuthHeader(props: AuthHeaderProps) {
  if (props.mode === 'forgot_password') {
    return (
      <div className="relative mb-6">
        <button type="button" className="absolute left-0 top-1 text-sm text-gray-500 hover:text-gray-800" onClick={() => props.onModeChange('login')}>
          返回
        </button>
        <h2 className="text-center text-xl font-bold text-gray-800">重置密码</h2>
      </div>
    );
  }

  return (
    <div className="mb-6 flex justify-center gap-6 border-b border-gray-100">
      {(['login', 'register'] as const).map(mode => (
        <button key={mode} type="button" className={`pb-2 text-lg font-bold ${props.mode === mode ? 'border-b-2 border-orange-500 text-gray-800' : 'text-gray-400'}`} onClick={() => props.onModeChange(mode)}>
          {mode === 'login' ? '登录' : '注册'}
        </button>
      ))}
    </div>
  );
}

export function PhoneField(props: {
  readonly phone: string;
  readonly onChange: (phone: string) => void;
}) {
  return (
    <input
      type="tel"
      maxLength={MAINLAND_PHONE_LENGTH}
      className="w-full rounded-xl border border-gray-200 bg-gray-50 px-4 py-3 transition-colors focus:bg-white focus:outline-none focus:ring-2 focus:ring-orange-500"
      placeholder="请输入手机号"
      value={props.phone}
      onChange={event => props.onChange(normalizePhoneInput(event.target.value))}
    />
  );
}

export function RegisterFields(props: {
  readonly name: string;
  readonly gender: Gender;
  readonly onNameChange: (name: string) => void;
  readonly onGenderChange: (gender: Gender) => void;
}) {
  return (
    <div className="flex gap-3">
      <input type="text" className="min-w-0 flex-[2] rounded-xl border border-gray-200 bg-gray-50 px-4 py-3 transition-colors focus:bg-white focus:outline-none focus:ring-2 focus:ring-orange-500" placeholder="真实姓名" value={props.name} onChange={event => props.onNameChange(event.target.value)} />
      <select className="min-w-0 flex-1 rounded-xl border border-gray-200 bg-gray-50 px-4 py-3 transition-colors focus:bg-white focus:outline-none focus:ring-2 focus:ring-orange-500" value={props.gender} onChange={event => props.onGenderChange(event.target.value as Gender)}>
        <option value="男">男</option>
        <option value="女">女</option>
      </select>
    </div>
  );
}

export function DemoNotice(props: {
  readonly mode: AuthMode;
  readonly verificationNotice: string;
}) {
  const message = props.mode === 'login'
    ? '任意手机号均可，密码固定为 123456'
    : props.verificationNotice;

  return (
    <div className="flex items-start gap-2 rounded-lg bg-blue-50 p-3 text-xs text-blue-600">
      <AlertCircle size={14} className="mt-0.5 shrink-0" />
      <div className="space-y-1">
        <p><strong>Demo 模式：</strong></p>
        <p>{message}</p>
      </div>
    </div>
  );
}

export function SubmitButton(props: {
  readonly mode: AuthMode;
  readonly isDisabled: boolean;
  readonly isLoading: boolean;
}) {
  const label = props.mode === 'login' ? '登录' : props.mode === 'register' ? '注册并登录' : '重置密码并登录';

  return (
    <button type="submit" disabled={props.isDisabled} className="mt-2 w-full rounded-xl bg-gradient-to-r from-orange-500 to-red-500 py-3 font-bold text-white shadow-md shadow-orange-200 transition-opacity disabled:opacity-50">
      {props.isLoading ? '请稍候...' : label}
    </button>
  );
}
