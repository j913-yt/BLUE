import { useState, type FormEvent } from 'react';
import { AlertCircle, X } from 'lucide-react';
import { useAppServices } from '../context/AppServicesContext';
import { useCountdown } from '../hooks/useCountdown';
import { getErrorMessage } from '../utils/error';
import { isMainlandMobilePhone } from '../utils/phone';
import { VerificationCodeInput } from './VerificationCodeInput';
import { PaymentChannelSelector } from './registration/PaymentChannelSelector';
import { RegistrationFields } from './registration/RegistrationFields';
import {
  CODE_RESEND_SECONDS,
  INITIAL_REGISTRATION_FORM,
  createRegistrationOrderId,
  validateRegistrationForm,
} from './registration/form';
import { saveMockRegistration } from './registration/storage';
import type { RegistrationFormData, RegistrationSuccessPayload } from './registration/types';

interface RegistrationModalProps {
  readonly isOpen: boolean;
  readonly price: number;
  readonly onClose: () => void;
  readonly onSuccess: (payload: RegistrationSuccessPayload) => void;
}

function Notice(props: {
  readonly verificationNotice: string;
  readonly paymentNotice: string;
}) {
  return (
    <div className="flex items-start gap-2 rounded-lg bg-blue-50 p-3 text-xs text-blue-600">
      <AlertCircle size={14} className="mt-0.5 shrink-0" />
      <div className="space-y-1">
        <p><strong>Demo 模式：</strong></p>
        <p>{props.verificationNotice}</p>
        <p>{props.paymentNotice}</p>
      </div>
    </div>
  );
}

function SubmitButton(props: {
  readonly isLoading: boolean;
  readonly price: number;
}) {
  return (
    <button type="submit" disabled={props.isLoading} className="mt-4 w-full rounded-xl bg-gradient-to-r from-orange-500 to-red-500 py-3 font-bold text-white shadow-md disabled:opacity-50">
      {props.isLoading ? '处理中...' : `确认报名并支付 ¥${props.price}`}
    </button>
  );
}

export default function RegistrationModal(props: RegistrationModalProps) {
  const { payment, runtime, verificationCode } = useAppServices();
  const { countdown, startCountdown } = useCountdown();
  const [form, setForm] = useState<RegistrationFormData>(INITIAL_REGISTRATION_FORM);
  const [error, setError] = useState('');
  const [feedback, setFeedback] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [isSendingCode, setIsSendingCode] = useState(false);

  if (!props.isOpen) return null;

  const updateForm = (patch: Partial<RegistrationFormData>) => {
    setForm(current => ({ ...current, ...patch }));
  };

  const resetState = () => {
    setForm(INITIAL_REGISTRATION_FORM);
    setError('');
    setFeedback('');
  };

  const closeModal = () => {
    resetState();
    props.onClose();
  };

  const sendCode = async () => {
    setError('');
    if (!isMainlandMobilePhone(form.phone)) return setError('请输入正确的 11 位手机号码');

    setIsSendingCode(true);
    try {
      await verificationCode.sendCode({ phone: form.phone, purpose: 'activity_registration' });
      startCountdown(CODE_RESEND_SECONDS);
      setFeedback(runtime.verificationCodeNotice);
    } catch (error) {
      setError(getErrorMessage(error, '验证码发送失败'));
    } finally {
      setIsSendingCode(false);
    }
  };

  const handleSubmit = async (event: FormEvent) => {
    event.preventDefault();
    setError('');
    const validationError = validateRegistrationForm(form);
    if (validationError !== null) return setError(validationError);

    setIsLoading(true);
    try {
      const orderId = createRegistrationOrderId();
      await verificationCode.verifyCode({ phone: form.phone, code: form.code, purpose: 'activity_registration' });
      const transaction = await payment.createPayment(buildPaymentRequest({ form, orderId, price: props.price }));
      const receipt = await payment.confirmPayment({ transactionId: transaction.id });
      saveMockRegistration({ form, orderId, transaction, receipt });
      resetState();
      props.onSuccess({ orderId, receipt });
    } catch (error) {
      setError(getErrorMessage(error, '报名支付失败'));
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-end justify-center bg-black/50 sm:items-center">
      <div className="relative max-h-[92vh] w-full max-w-md overflow-y-auto rounded-t-2xl bg-white p-6 duration-200 animate-in slide-in-from-bottom-full sm:rounded-2xl sm:slide-in-from-bottom-0 sm:zoom-in-95">
        <button onClick={closeModal} className="absolute right-4 top-4 text-gray-400 hover:text-gray-600">
          <X size={24} />
        </button>
        <h2 className="mb-6 text-center text-xl font-bold">完善报名信息</h2>
        <form onSubmit={handleSubmit} className="space-y-4">
          <RegistrationFields form={form} onChange={updateForm} />
          <VerificationCodeInput code={form.code} countdown={countdown} isBusy={isSendingCode} onChange={code => updateForm({ code })} onSend={sendCode} />
          <PaymentChannelSelector channel={form.paymentChannel} onChange={paymentChannel => updateForm({ paymentChannel })} />
          <Notice verificationNotice={runtime.verificationCodeNotice} paymentNotice={runtime.paymentNotice} />
          {feedback && <p className="text-sm text-emerald-600">{feedback}</p>}
          {error && <p className="text-sm text-red-500">{error}</p>}
          <SubmitButton isLoading={isLoading} price={props.price} />
        </form>
      </div>
    </div>
  );
}

function buildPaymentRequest(params: {
  readonly form: RegistrationFormData;
  readonly orderId: string;
  readonly price: number;
}) {
  return {
    orderId: params.orderId,
    amount: params.price,
    subject: params.form.course,
    channel: params.form.paymentChannel,
    customerName: params.form.name,
    customerPhone: params.form.phone,
  };
}
