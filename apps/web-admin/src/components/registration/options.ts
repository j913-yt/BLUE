import type { PaymentChannel } from '../../services/payment/types';

export const COURSE_OPTIONS = [
  '钢琴/古筝 1对1',
  '少儿音乐启蒙',
  '儿童音乐剧',
  '儿童合唱',
] as const;

export const CAMPUS_OPTIONS = [
  '南山店',
  '福田店',
  '宝安店',
] as const;

export const PAYMENT_CHANNEL_OPTIONS: readonly PaymentChannel[] = [
  'wechat',
  'alipay',
] as const;
