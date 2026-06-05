import type { AppServices } from './appServices';
import { createMockPaymentService } from './payment/mockPaymentService';
import {
  MOCK_VERIFICATION_CODE,
  createMockVerificationCodeService,
} from './verificationCode/mockVerificationCodeService';

export const mockAppServices: AppServices = {
  verificationCode: createMockVerificationCodeService(),
  payment: createMockPaymentService(),
  runtime: {
    mode: 'mock',
    verificationCodeNotice: `演示验证码固定为 ${MOCK_VERIFICATION_CODE}`,
    paymentNotice: '当前使用 mock 易支付流程，不会产生真实扣款。',
  },
};
