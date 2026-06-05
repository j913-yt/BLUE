import { wait } from '../delay';
import type {
  ConfirmPaymentRequest,
  CreatePaymentRequest,
  PaymentReceipt,
  PaymentService,
  PaymentTransaction,
} from './types';

const MOCK_PAYMENT_DELAY_MS = 700;
const MOCK_PAYMENT_PROVIDER = 'mock-yipay';
const PAYMENT_ID_PREFIX = 'mock-pay';

function assertValidPayment(request: CreatePaymentRequest): void {
  if (request.amount <= 0) {
    throw new Error('支付金额必须大于 0');
  }
}

function createPaymentId(orderId: string): string {
  return `${PAYMENT_ID_PREFIX}-${orderId}-${Date.now()}`;
}

function createPaymentUrl(transactionId: string): string {
  return `mock://yipay/${transactionId}`;
}

export function createMockPaymentService(): PaymentService {
  return {
    async createPayment(request): Promise<PaymentTransaction> {
      assertValidPayment(request);
      await wait(MOCK_PAYMENT_DELAY_MS);

      const transactionId = createPaymentId(request.orderId);
      return {
        id: transactionId,
        provider: MOCK_PAYMENT_PROVIDER,
        orderId: request.orderId,
        amount: request.amount,
        subject: request.subject,
        channel: request.channel,
        status: 'created',
        paymentUrl: createPaymentUrl(transactionId),
        createdAt: new Date().toISOString(),
      };
    },

    async confirmPayment(request: ConfirmPaymentRequest): Promise<PaymentReceipt> {
      await wait(MOCK_PAYMENT_DELAY_MS);

      return {
        transactionId: request.transactionId,
        status: 'paid',
        paidAt: new Date().toISOString(),
      };
    },
  };
}
