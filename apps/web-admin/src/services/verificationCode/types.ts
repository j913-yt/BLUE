export type VerificationCodePurpose = 'register' | 'reset_password' | 'activity_registration';

export interface SendVerificationCodeRequest {
  readonly phone: string;
  readonly purpose: VerificationCodePurpose;
}

export interface SendVerificationCodeResult {
  readonly requestId: string;
  readonly expiresInSeconds: number;
}

export interface VerifyVerificationCodeRequest extends SendVerificationCodeRequest {
  readonly code: string;
}

export interface VerificationCodeService {
  readonly sendCode: (request: SendVerificationCodeRequest) => Promise<SendVerificationCodeResult>;
  readonly verifyCode: (request: VerifyVerificationCodeRequest) => Promise<void>;
}
