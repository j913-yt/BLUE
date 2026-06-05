interface RegistrationSubmitButtonProps {
  readonly isLoading: boolean;
  readonly price: number;
}

export function RegistrationSubmitButton(props: RegistrationSubmitButtonProps) {
  return (
    <button type="submit" disabled={props.isLoading} className="mt-4 w-full rounded-xl bg-gradient-to-r from-orange-500 to-red-500 py-3 font-bold text-white shadow-md disabled:opacity-50">
      {props.isLoading ? '处理中...' : `确认报名并支付 ¥${props.price}`}
    </button>
  );
}
