export const VERIFICATION_CODE_LENGTH = 6;

const NON_DIGIT_PATTERN = /\D/g;

export function normalizeVerificationCodeInput(input: string): string {
  return input.replace(NON_DIGIT_PATTERN, '').slice(0, VERIFICATION_CODE_LENGTH);
}
