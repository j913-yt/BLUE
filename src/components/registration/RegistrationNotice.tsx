import { AlertCircle } from 'lucide-react';

interface RegistrationNoticeProps {
  readonly verificationNotice: string;
  readonly paymentNotice: string;
}

export function RegistrationNotice(props: RegistrationNoticeProps) {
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
