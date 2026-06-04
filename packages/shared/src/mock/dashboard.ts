import type { DashboardData } from '../types';

export const mockDashboardData: DashboardData = {
  visits: 12580,
  registrations: 450,
  payments: 320,
  teamsCompleted: 85,
  teamCompletionRate: '65.4%',
  storeCheckins: 150,
  funnel: [
    { name: '访问人数', value: 12580 },
    { name: '报名人数', value: 450 },
    { name: '支付人数', value: 320 },
    { name: '成团人数', value: 250 }, // 约85个团*3人
    { name: '到店核销', value: 150 },
  ],
};
