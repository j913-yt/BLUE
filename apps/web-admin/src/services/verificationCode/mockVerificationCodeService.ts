import { wait } from '../delay';
import { isMainlandMobilePhone } from '../../utils/phone';
import type {
  SendVerificationCodeRequest,
  SendVerificationCodeResult,
  VerificationCodeService,
  VerifyVerificationCodeRequest,
} from './types';

export const MOCK_VERIFICATION_CODE = '123456';

const MOCK_SMS_DELAY_MS = 500;
const MOCK_CODE_EXPIRES_SECONDS = 300;
const REQUEST_ID_PREFIX = 'mock-sms';

function assertValidPhone(phone: string): void {
  if (!isMainlandMobilePhone(phone)) {
    throw new Error('手机号格式不正确');
  }
}

function assertValidCode(code: string): void {
  if (code !== MOCK_VERIFICATION_CODE) {
    throw new Error(`验证码错误，请输入演示验证码 ${MOCK_VERIFICATION_CODE}`);
  }
}

function createRequestId(request: SendVerificationCodeRequest): string {
  return `${REQUEST_ID_PREFIX}-${request.purpose}-${Date.now()}`;
}

export function createMockVerificationCodeService(): VerificationCodeService {
  return {
    async sendCode(request): Promise<SendVerificationCodeResult> {
      assertValidPhone(request.phone);
      await wait(MOCK_SMS_DELAY_MS);

      return {
        requestId: createRequestId(request),
        expiresInSeconds: MOCK_CODE_EXPIRES_SECONDS,
      };
    },

    async verifyCode(request: VerifyVerificationCodeRequest): Promise<void> {
      assertValidPhone(request.phone);
      await wait(MOCK_SMS_DELAY_MS);
      assertValidCode(request.code);
    },
  };
}
