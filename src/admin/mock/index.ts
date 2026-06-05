import type { DashboardStats, Course, Lead, AdminUser, SiteSettings } from '../types';

export const mockDashboardData: DashboardStats = {
  visits: 12543,
  registrations: 382,
  payments: 215,
  revenue: 89500,
  funnel: [
    { name: '访问页面', value: 12543 },
    { name: '咨询客服', value: 1205 },
    { name: '提交报名', value: 382 },
    { name: '完成支付', value: 215 },
  ],
};

export const mockCourses: Course[] = [
  { id: 'c1', name: '少儿钢琴启蒙班', category: '钢琴', price: 2980, status: 'active', createdAt: '2023-01-15' },
  { id: 'c2', name: '成人吉他速成班', category: '吉他', price: 1580, status: 'active', createdAt: '2023-02-20' },
  { id: 'c3', name: '尤克里里基础班', category: '尤克里里', price: 980, status: 'inactive', createdAt: '2023-03-10' },
  { id: 'c4', name: '古筝考级特训班', category: '古筝', price: 3580, status: 'active', createdAt: '2023-04-05' },
  { id: 'c5', name: '声乐表演小班', category: '声乐', price: 4200, status: 'active', createdAt: '2023-05-12' },
];

export const mockLeads: Lead[] = [
  { id: 'L1001', name: '张先生', phone: '13800138001', source: '官网留言', status: 'new', createdAt: '2023-06-01', notes: '想咨询5岁小孩的钢琴课' },
  { id: 'L1002', name: '李女士', phone: '13900139002', source: '公众号推广', status: 'contacted', createdAt: '2023-06-02', notes: '周末可以来试听' },
  { id: 'L1003', name: '王同学', phone: '13700137003', source: '线下门店', status: 'converted', createdAt: '2023-06-03', notes: '已报名吉他班' },
  { id: 'L1004', name: '赵小姐', phone: '13600136004', source: '朋友推荐', status: 'closed', createdAt: '2023-06-04', notes: '觉得距离太远放弃' },
  { id: 'L1005', name: '陈先生', phone: '13500135005', source: '官网留言', status: 'new', createdAt: '2023-06-05' },
];

export const mockAdminUsers: AdminUser[] = [
  { id: 'u1', username: 'admin', role: 'superadmin', status: 'active', lastLogin: '2023-06-05 08:30:00' },
  { id: 'u2', username: 'teacher_zheng', role: 'editor', status: 'active', lastLogin: '2023-06-04 15:20:00' },
  { id: 'u3', username: 'guest_viewer', role: 'viewer', status: 'disabled', lastLogin: '2023-05-20 10:00:00' },
];

export const mockSettings: SiteSettings = {
  siteName: '布噜琴行 Blue Music',
  contactPhone: '186 5000 0107',
  address: '厦门市思明区鹭江道254号店面之一',
  seoDescription: '布噜琴行提供专业的钢琴、吉他、尤克里里、古筝等音乐培训服务。',
};
