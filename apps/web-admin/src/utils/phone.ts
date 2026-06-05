export const MAINLAND_PHONE_LENGTH = 11;

const MAINLAND_MOBILE_PHONE_PATTERN = /^1\d{10}$/;
const NON_DIGIT_PATTERN = /\D/g;

export function normalizePhoneInput(input: string): string {
  return input.replace(NON_DIGIT_PATTERN, '').slice(0, MAINLAND_PHONE_LENGTH);
}

export function isMainlandMobilePhone(phone: string): boolean {
  return MAINLAND_MOBILE_PHONE_PATTERN.test(phone);
}
