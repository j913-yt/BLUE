import {
  PAYMENT_CHANNEL_LABELS,
  type PaymentChannel,
} from '../../services/payment/types';
import { PAYMENT_CHANNEL_OPTIONS } from './options';

interface PaymentChannelSelectorProps {
  readonly channel: PaymentChannel;
  readonly onChange: (channel: PaymentChannel) => void;
}

export function PaymentChannelSelector(props: PaymentChannelSelectorProps) {
  return (
    <div>
      <p className="mb-2 block text-sm font-medium text-gray-700">支付方式</p>
      <div className="grid grid-cols-2 gap-3">
        {PAYMENT_CHANNEL_OPTIONS.map(channel => (
          <button
            key={channel}
            type="button"
            onClick={() => props.onChange(channel)}
            className={`min-h-11 rounded-xl border px-3 text-sm font-bold ${props.channel === channel ? 'border-orange-500 bg-orange-50 text-orange-600' : 'border-gray-200 bg-white text-gray-600'}`}
          >
            {PAYMENT_CHANNEL_LABELS[channel]}
          </button>
        ))}
      </div>
    </div>
  );
}
