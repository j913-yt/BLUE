import type { CreatePaymentRequest } from '../../services/payment/types';
import type { RegistrationFormData } from './types';

export function buildPaymentRequest(params: {
  readonly form: RegistrationFormData;
  readonly orderId: string;
  readonly price: number;
}): CreatePaymentRequest {
  return {
    orderId: params.orderId,
    amount: params.price,
    subject: params.form.course,
    channel: params.form.paymentChannel,
    customerName: params.form.name,
    customerPhone: params.form.phone,
  };
}
