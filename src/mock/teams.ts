import type { Team } from '../types';

export const mockTeam: Team = {
  id: 'T1001',
  status: '待成团',
  target: 3,
  current: 1,
  members: [
    {
      id: 'm1',
      name: '张女士',
      avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Felix',
      isLeader: true,
      status: '已报名',
    },
    {
      id: 'm2',
      name: '待邀请好友',
      avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Empty',
      isLeader: false,
      status: '待加入',
    },
    {
      id: 'm3',
      name: '待邀请好友',
      avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Empty2',
      isLeader: false,
      status: '待加入',
    },
  ],
};
