export type PaymentChannel = 'wechat' | 'alipay';
export type PaymentStatus = 'created' | 'paid';

export const PAYMENT_CHANNEL_LABELS: Readonly<Record<PaymentChannel, string>> = {
  wechat: '微信支付',
  alipay: '支付宝',
};

export interface CreatePaymentRequest {
  readonly orderId: string;
  readonly amount: number;
  readonly subject: string;
  readonly channel: PaymentChannel;
  readonly customerName: string;
  readonly customerPhone: string;
}

export interface PaymentTransaction {
  readonly id: string;
  readonly provider: string;
  readonly orderId: string;
  readonly amount: number;
  readonly subject: string;
  readonly channel: PaymentChannel;
  readonly status: PaymentStatus;
  readonly paymentUrl: string;
  readonly createdAt: string;
}

export interface ConfirmPaymentRequest {
  readonly transactionId: string;
}

export interface PaymentReceipt {
  readonly transactionId: string;
  readonly status: 'paid';
  readonly paidAt: string;
}

export interface PaymentService {
  readonly createPayment: (request: CreatePaymentRequest) => Promise<PaymentTransaction>;
  readonly confirmPayment: (request: ConfirmPaymentRequest) => Promise<PaymentReceipt>;
}
