import type { PaymentReceipt, PaymentTransaction } from '../../services/payment/types';
import type { RegistrationFormData } from './types';

const REGISTRATION_STATUS_KEY = 'demo_registration_status';
const REGISTRATION_ORDER_KEY = 'demo_registration_order';

interface SaveRegistrationParams {
  readonly form: RegistrationFormData;
  readonly orderId: string;
  readonly transaction: PaymentTransaction;
  readonly receipt: PaymentReceipt;
}

export function saveMockRegistration(params: SaveRegistrationParams): void {
  localStorage.setItem(REGISTRATION_STATUS_KEY, 'registered');
  localStorage.setItem(REGISTRATION_ORDER_KEY, JSON.stringify({
    orderId: params.orderId,
    transactionId: params.transaction.id,
    paymentChannel: params.form.paymentChannel,
    customerName: params.form.name,
    customerPhone: params.form.phone,
    paidAt: params.receipt.paidAt,
  }));
}
