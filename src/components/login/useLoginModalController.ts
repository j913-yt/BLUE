import { useState, type FormEvent } from 'react';
import { useAppServices } from '../../context/AppServicesContext';
import { useAuth } from '../../context/AuthContext';
import { useCountdown } from '../../hooks/useCountdown';
import { getErrorMessage } from '../../utils/error';
import { isMainlandMobilePhone } from '../../utils/phone';
import {
  INITIAL_LOGIN_FORM,
  LOGIN_CODE_RESEND_SECONDS,
  buildAuthAction,
  getVerificationPurpose,
  requiresCode,
  validateLoginForm,
} from './form';
import type { AuthMode, LoginFormState } from './types';

function shouldDisableSubmit(params: {
  readonly form: LoginFormState;
  readonly isLoading: boolean;
}) {
  const { form, isLoading } = params;
  return isLoading || !form.phone || !form.password || (requiresCode(form.mode) && !form.code);
}

export function useLoginModalController() {
  const { isLoginModalOpen, setLoginModalOpen, login } = useAuth();
  const { verificationCode, runtime } = useAppServices();
  const { countdown, startCountdown } = useCountdown();
  const [form, setForm] = useState<LoginFormState>(INITIAL_LOGIN_FORM);
  const [error, setError] = useState('');
  const [feedback, setFeedback] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [isSendingCode, setIsSendingCode] = useState(false);
  const updateForm = (patch: Partial<LoginFormState>) => setForm(current => ({ ...current, ...patch }));
  const resetAndClose = () => resetLoginModal({ setLoginModalOpen, setForm, setError, setFeedback });
  const changeMode = (mode: AuthMode) => {
    updateForm({ mode, code: '' });
    setError('');
    setFeedback('');
  };
  const sendCode = () => sendLoginCode({ form, verificationCode, runtime, startCountdown, setError, setFeedback, setIsSendingCode });
  const submit = (event: FormEvent) => submitLoginForm({ event, form, login, resetAndClose, setError, setIsLoading });

  return {
    form,
    countdown,
    error,
    feedback,
    isLoginModalOpen,
    isLoading,
    isSendingCode,
    isSubmitDisabled: shouldDisableSubmit({ form, isLoading }),
    changeMode,
    resetAndClose,
    sendCode,
    submit,
    updateForm,
    verificationNotice: runtime.verificationCodeNotice,
  };
}

function resetLoginModal(params: {
  readonly setLoginModalOpen: (isOpen: boolean) => void;
  readonly setForm: (form: LoginFormState) => void;
  readonly setError: (error: string) => void;
  readonly setFeedback: (feedback: string) => void;
}) {
  params.setLoginModalOpen(false);
  params.setForm(INITIAL_LOGIN_FORM);
  params.setError('');
  params.setFeedback('');
}

async function sendLoginCode(params: {
  readonly form: LoginFormState;
  readonly verificationCode: ReturnType<typeof useAppServices>['verificationCode'];
  readonly runtime: ReturnType<typeof useAppServices>['runtime'];
  readonly startCountdown: (seconds: number) => void;
  readonly setError: (error: string) => void;
  readonly setFeedback: (feedback: string) => void;
  readonly setIsSendingCode: (isSendingCode: boolean) => void;
}) {
  params.setError('');
  params.setFeedback('');
  if (!isMainlandMobilePhone(params.form.phone)) return params.setError('请输入正确的 11 位手机号码');

  params.setIsSendingCode(true);
  try {
    await params.verificationCode.sendCode({ phone: params.form.phone, purpose: getVerificationPurpose(params.form.mode) });
    params.startCountdown(LOGIN_CODE_RESEND_SECONDS);
    params.setFeedback(params.runtime.verificationCodeNotice);
  } catch (error) {
    params.setError(getErrorMessage(error, '验证码发送失败'));
  } finally {
    params.setIsSendingCode(false);
  }
}

async function submitLoginForm(params: {
  readonly event: FormEvent;
  readonly form: LoginFormState;
  readonly login: ReturnType<typeof useAuth>['login'];
  readonly resetAndClose: () => void;
  readonly setError: (error: string) => void;
  readonly setIsLoading: (isLoading: boolean) => void;
}) {
  params.event.preventDefault();
  params.setError('');
  const validationError = validateLoginForm(params.form);
  if (validationError !== null) return params.setError(validationError);

  params.setIsLoading(true);
  try {
    await params.login(buildAuthAction(params.form));
    params.resetAndClose();
  } catch (error) {
    params.setError(getErrorMessage(error, '操作失败'));
  } finally {
    params.setIsLoading(false);
  }
}
