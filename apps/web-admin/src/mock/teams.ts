import type { Team } from '../types';

export const mockTeam: Team = {
  id: 'T1001',
  status: 'forming',
  target: 3,
  current: 1,
  members: [
    {
      id: 'm1',
      name: '张女士',
      avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Felix',
      isLeader: true,
      status: 'joined',
      hasPaid: true,
    },
    {
      id: 'm2',
      name: '待邀请好友',
      avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Empty',
      isLeader: false,
      status: 'pending',
      hasPaid: false,
    },
    {
      id: 'm3',
      name: '待邀请好友',
      avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Empty2',
      isLeader: false,
      status: 'pending',
      hasPaid: false,
    },
  ],
};

export const mockAdminTeams: Team[] = [
  {
    id: 'T1002',
    status: 'pending_review',
    target: 3,
    current: 3,
    members: [
      { id: 'm4', name: '李先生', avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=A', isLeader: true, status: 'joined', hasPaid: true },
      { id: 'm5', name: '王女士', avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=B', isLeader: false, status: 'joined', hasPaid: true },
      { id: 'm6', name: '赵先生', avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=C', isLeader: false, status: 'joined', hasPaid: true },
    ]
  },
  {
    id: 'T1003',
    status: 'forming',
    target: 3,
    current: 2,
    members: [
      { id: 'm7', name: '陈女士', avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=D', isLeader: true, status: 'joined', hasPaid: true },
      { id: 'm8', name: '林先生', avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=E', isLeader: false, status: 'joined', hasPaid: true },
      { id: 'm9', name: '待邀请好友', avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Empty', isLeader: false, status: 'pending', hasPaid: false },
    ]
  },
  {
    id: 'T1004',
    status: 'approved',
    target: 3,
    current: 3,
    reviewer: '管理员张',
    reviewTime: '2026-06-04 10:30',
    members: [
      { id: 'm10', name: '黄女士', avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=F', isLeader: true, status: 'joined', hasPaid: true },
      { id: 'm11', name: '吴先生', avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=G', isLeader: false, status: 'joined', hasPaid: true },
      { id: 'm12', name: '周女士', avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=H', isLeader: false, status: 'joined', hasPaid: true },
    ]
  },
  {
    id: 'T1005',
    status: 'rejected',
    target: 3,
    current: 3,
    reviewer: '管理员李',
    reviewTime: '2026-06-04 11:20',
    rejectReason: '其中一名成员账号涉嫌违规操作。',
    members: [
      { id: 'm13', name: '钱先生', avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=I', isLeader: true, status: 'joined', hasPaid: true },
      { id: 'm14', name: '孙女士', avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=J', isLeader: false, status: 'joined', hasPaid: true },
      { id: 'm15', name: '徐先生', avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=K', isLeader: false, status: 'joined', hasPaid: true },
    ]
  }
];
