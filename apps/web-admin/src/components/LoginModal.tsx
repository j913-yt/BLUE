import { X } from 'lucide-react';
import { VerificationCodeInput } from './VerificationCodeInput';
import {
  AuthHeader,
  DemoNotice,
  PhoneField,
  RegisterFields,
  SubmitButton,
} from './login/LoginFields';
import { requiresCode } from './login/form';
import { useLoginModalController } from './login/useLoginModalController';

export default function LoginModal() {
  const controller = useLoginModalController();
  if (!controller.isLoginModalOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 px-4">
      <div className="relative w-full max-w-sm rounded-2xl bg-white p-6 duration-200 animate-in zoom-in-95">
        <button onClick={controller.resetAndClose} className="absolute right-4 top-4 text-gray-400 hover:text-gray-600">
          <X size={20} />
        </button>
        <AuthHeader mode={controller.form.mode} onModeChange={controller.changeMode} />
        <form onSubmit={controller.submit} className="space-y-4">
          <PhoneField phone={controller.form.phone} onChange={phone => controller.updateForm({ phone })} />
          {requiresCode(controller.form.mode) && (
            <VerificationCodeInput code={controller.form.code} countdown={controller.countdown} isBusy={controller.isSendingCode} onChange={code => controller.updateForm({ code })} onSend={controller.sendCode} />
          )}
          {controller.form.mode === 'register' && (
            <RegisterFields name={controller.form.name} gender={controller.form.gender} onNameChange={name => controller.updateForm({ name })} onGenderChange={gender => controller.updateForm({ gender })} />
          )}
          <input type="password" className="w-full rounded-xl border border-gray-200 bg-gray-50 px-4 py-3 transition-colors focus:bg-white focus:outline-none focus:ring-2 focus:ring-orange-500" placeholder={controller.form.mode === 'forgot_password' ? '请输入新密码 (至少6位)' : '请输入密码'} value={controller.form.password} onChange={event => controller.updateForm({ password: event.target.value })} />
          {controller.form.mode === 'login' && <button type="button" className="block w-full text-right text-sm text-orange-500 hover:text-orange-600" onClick={() => controller.changeMode('forgot_password')}>忘记密码？</button>}
          <DemoNotice mode={controller.form.mode} verificationNotice={controller.verificationNotice} />
          {controller.feedback && <p className="text-sm text-emerald-600">{controller.feedback}</p>}
          {controller.error && <p className="text-sm text-red-500">{controller.error}</p>}
          <SubmitButton mode={controller.form.mode} isDisabled={controller.isSubmitDisabled} isLoading={controller.isLoading} />
        </form>
      </div>
    </div>
  );
}
