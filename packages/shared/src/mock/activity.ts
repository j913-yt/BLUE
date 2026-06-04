import type { ActivityConfig } from '../types';

export const mockActivityConfig: ActivityConfig = {
  name: '298 元组队抢购，最高 10 节课',
  price: 298,
  originalPrice: 2680,
  startTime: '2026-06-01T00:00:00Z',
  endTime: '2026-06-30T23:59:59Z',
  courses: [
    {
      id: 'c1',
      name: '钢琴/古筝 1对1',
      type: '1对1',
      targetAge: '4.5 岁以上',
      duration: '45 分钟'
    },
    {
      id: 'c2',
      name: '少儿音乐启蒙/儿童音乐剧/儿童合唱',
      type: '1对3',
      targetAge: '4-12 岁',
      duration: '60 分钟'
    }
  ],
  rules: [
    { target: 1, rewards: '2节课程', extraRewards: '2节启蒙/音乐剧/合唱课程' },
    { target: 2, rewards: '4节课程 (新老生各得，抢2+赠2)', extraRewards: '3节额外课程' },
    { target: 3, rewards: '6节课程 (新老生各得，抢3+赠3)', extraRewards: '4节额外课程' },
  ],
  isPublished: true,
};

// 当前参与人数
export const mockParticipantsCount = 450;
