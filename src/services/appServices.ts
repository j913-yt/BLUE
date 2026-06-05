import type { PaymentService } from './payment/types';
import type { VerificationCodeService } from './verificationCode/types';

export type ServiceRuntimeMode = 'mock';

export interface ServiceRuntimeConfig {
  readonly mode: ServiceRuntimeMode;
  readonly verificationCodeNotice: string;
  readonly paymentNotice: string;
}

export interface AppServices {
  readonly verificationCode: VerificationCodeService;
  readonly payment: PaymentService;
  readonly runtime: ServiceRuntimeConfig;
}
