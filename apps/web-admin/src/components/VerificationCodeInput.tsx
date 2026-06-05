import {
  VERIFICATION_CODE_LENGTH,
  normalizeVerificationCodeInput,
} from '../utils/verificationCode';

interface VerificationCodeInputProps {
  readonly code: string;
  readonly countdown: number;
  readonly isBusy: boolean;
  readonly onChange: (code: string) => void;
  readonly onSend: () => void;
}

export function VerificationCodeInput(props: VerificationCodeInputProps) {
  const isDisabled = props.countdown > 0 || props.isBusy;
  const label = props.countdown > 0 ? `${props.countdown}s 后重试` : '获取验证码';

  return (
    <div className="flex gap-3">
      <input
        type="text"
        maxLength={VERIFICATION_CODE_LENGTH}
        className="min-w-0 flex-1 rounded-xl border border-gray-200 bg-gray-50 px-4 py-3 transition-colors focus:bg-white focus:outline-none focus:ring-2 focus:ring-orange-500"
        placeholder="请输入验证码"
        value={props.code}
        onChange={event => props.onChange(normalizeVerificationCodeInput(event.target.value))}
      />
      <button
        type="button"
        disabled={isDisabled}
        onClick={props.onSend}
        className="whitespace-nowrap rounded-xl border border-orange-100 bg-orange-50 px-4 py-3 text-sm font-medium text-orange-500 disabled:border-gray-200 disabled:bg-gray-100 disabled:text-gray-400"
      >
        {props.isBusy ? '发送中...' : label}
      </button>
    </div>
  );
}
