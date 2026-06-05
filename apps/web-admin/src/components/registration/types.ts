import type { PaymentChannel, PaymentReceipt } from '../../services/payment/types';

export interface RegistrationFormData {
  readonly name: string;
  readonly phone: string;
  readonly code: string;
  readonly age: string;
  readonly course: string;
  readonly campus: string;
  readonly isOldStudent: 'false' | 'true';
  readonly paymentChannel: PaymentChannel;
}

export interface RegistrationSuccessPayload {
  readonly orderId: string;
  readonly receipt: PaymentReceipt;
}
