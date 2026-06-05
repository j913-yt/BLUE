import { X } from 'lucide-react';
import { VerificationCodeInput } from './VerificationCodeInput';
import { PaymentChannelSelector } from './registration/PaymentChannelSelector';
import { RegistrationFields } from './registration/RegistrationFields';
import { RegistrationNotice } from './registration/RegistrationNotice';
import { RegistrationSubmitButton } from './registration/RegistrationSubmitButton';
import { useRegistrationModalController } from './registration/useRegistrationModalController';
import type { RegistrationSuccessPayload } from './registration/types';

interface RegistrationModalProps {
  readonly isOpen: boolean;
  readonly price: number;
  readonly onClose: () => void;
  readonly onSuccess: (payload: RegistrationSuccessPayload) => void;
}

export default function RegistrationModal(props: RegistrationModalProps) {
  const controller = useRegistrationModalController(props);
  if (!props.isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-end justify-center bg-black/50 sm:items-center">
      <div className="relative max-h-[92vh] w-full max-w-md overflow-y-auto rounded-t-2xl bg-white p-6 duration-200 animate-in slide-in-from-bottom-full sm:rounded-2xl sm:slide-in-from-bottom-0 sm:zoom-in-95">
        <button onClick={controller.closeModal} className="absolute right-4 top-4 text-gray-400 hover:text-gray-600">
          <X size={24} />
        </button>
        <h2 className="mb-6 text-center text-xl font-bold">完善报名信息</h2>
        <form onSubmit={controller.submit} className="space-y-4">
          <RegistrationFields form={controller.form} onChange={controller.updateForm} />
          <VerificationCodeInput code={controller.form.code} countdown={controller.countdown} isBusy={controller.isSendingCode} onChange={code => controller.updateForm({ code })} onSend={controller.sendCode} />
          <PaymentChannelSelector channel={controller.form.paymentChannel} onChange={paymentChannel => controller.updateForm({ paymentChannel })} />
          <RegistrationNotice verificationNotice={controller.verificationNotice} paymentNotice={controller.paymentNotice} />
          {controller.feedback && <p className="text-sm text-emerald-600">{controller.feedback}</p>}
          {controller.error && <p className="text-sm text-red-500">{controller.error}</p>}
          <RegistrationSubmitButton isLoading={controller.isLoading} price={props.price} />
        </form>
      </div>
    </div>
  );
}
