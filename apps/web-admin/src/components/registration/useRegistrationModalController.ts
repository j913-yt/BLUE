import { useState, type FormEvent } from 'react';
import { useAppServices } from '../../context/useAppServices';
import { useCountdown } from '../../hooks/useCountdown';
import { getErrorMessage } from '../../utils/error';
import { isMainlandMobilePhone } from '../../utils/phone';
import {
  CODE_RESEND_SECONDS,
  INITIAL_REGISTRATION_FORM,
  createRegistrationOrderId,
  validateRegistrationForm,
} from './form';
import { buildPaymentRequest } from './paymentRequest';
import { saveMockRegistration } from './storage';
import type { RegistrationFormData, RegistrationSuccessPayload } from './types';

interface ControllerParams {
  readonly price: number;
  readonly onClose: () => void;
  readonly onSuccess: (payload: RegistrationSuccessPayload) => void;
}

export function useRegistrationModalController(params: ControllerParams) {
  const { payment, runtime, verificationCode } = useAppServices();
  const { countdown, startCountdown } = useCountdown();
  const [form, setForm] = useState<RegistrationFormData>(INITIAL_REGISTRATION_FORM);
  const [error, setError] = useState('');
  const [feedback, setFeedback] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [isSendingCode, setIsSendingCode] = useState(false);
  const updateForm = (patch: Partial<RegistrationFormData>) => setForm(current => ({ ...current, ...patch }));
  const resetState = () => resetRegistrationState({ setForm, setError, setFeedback });
  const closeModal = () => {
    resetState();
    params.onClose();
  };
  const sendCode = () => sendRegistrationCode({ form, verificationCode, runtime, startCountdown, setError, setFeedback, setIsSendingCode });
  const submit = (event: FormEvent) => submitRegistration({ event, form, price: params.price, payment, verificationCode, resetState, onSuccess: params.onSuccess, setError, setIsLoading });

  return {
    form,
    countdown,
    closeModal,
    error,
    feedback,
    isLoading,
    isSendingCode,
    paymentNotice: runtime.paymentNotice,
    sendCode,
    submit,
    updateForm,
    verificationNotice: runtime.verificationCodeNotice,
  };
}

function resetRegistrationState(params: {
  readonly setForm: (form: RegistrationFormData) => void;
  readonly setError: (error: string) => void;
  readonly setFeedback: (feedback: string) => void;
}) {
  params.setForm(INITIAL_REGISTRATION_FORM);
  params.setError('');
  params.setFeedback('');
}

async function sendRegistrationCode(params: {
  readonly form: RegistrationFormData;
  readonly verificationCode: ReturnType<typeof useAppServices>['verificationCode'];
  readonly runtime: ReturnType<typeof useAppServices>['runtime'];
  readonly startCountdown: (seconds: number) => void;
  readonly setError: (error: string) => void;
  readonly setFeedback: (feedback: string) => void;
  readonly setIsSendingCode: (isSendingCode: boolean) => void;
}) {
  params.setError('');
  if (!isMainlandMobilePhone(params.form.phone)) return params.setError('请输入正确的 11 位手机号码');

  params.setIsSendingCode(true);
  try {
    await params.verificationCode.sendCode({ phone: params.form.phone, purpose: 'activity_registration' });
    params.startCountdown(CODE_RESEND_SECONDS);
    params.setFeedback(params.runtime.verificationCodeNotice);
  } catch (error) {
    params.setError(getErrorMessage(error, '验证码发送失败'));
  } finally {
    params.setIsSendingCode(false);
  }
}

async function submitRegistration(params: {
  readonly event: FormEvent;
  readonly form: RegistrationFormData;
  readonly price: number;
  readonly payment: ReturnType<typeof useAppServices>['payment'];
  readonly verificationCode: ReturnType<typeof useAppServices>['verificationCode'];
  readonly resetState: () => void;
  readonly onSuccess: (payload: RegistrationSuccessPayload) => void;
  readonly setError: (error: string) => void;
  readonly setIsLoading: (isLoading: boolean) => void;
}) {
  params.event.preventDefault();
  params.setError('');
  const validationError = validateRegistrationForm(params.form);
  if (validationError !== null) return params.setError(validationError);

  params.setIsLoading(true);
  try {
    const payload = await completeRegistrationPayment(params);
    params.resetState();
    params.onSuccess(payload);
  } catch (error) {
    params.setError(getErrorMessage(error, '报名支付失败'));
  } finally {
    params.setIsLoading(false);
  }
}

async function completeRegistrationPayment(params: {
  readonly form: RegistrationFormData;
  readonly price: number;
  readonly payment: ReturnType<typeof useAppServices>['payment'];
  readonly verificationCode: ReturnType<typeof useAppServices>['verificationCode'];
}): Promise<RegistrationSuccessPayload> {
  const orderId = createRegistrationOrderId();
  await params.verificationCode.verifyCode({ phone: params.form.phone, code: params.form.code, purpose: 'activity_registration' });
  const transaction = await params.payment.createPayment(buildPaymentRequest({ form: params.form, orderId, price: params.price }));
  const receipt = await params.payment.confirmPayment({ transactionId: transaction.id });
  saveMockRegistration({ form: params.form, orderId, transaction, receipt });
  return { orderId, receipt };
}
