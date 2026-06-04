export interface ActivityConfig {
  name: string;
  price: number;
  originalPrice: number;
  startTime: string;
  endTime: string;
  rules: {
    target: number;
    rewards: string;
    extraRewards: string;
  }[];
  courses: Course[];
  isPublished: boolean;
}

export interface Course {
  id: string;
  name: string;
  type: string;
  targetAge: string;
  duration: string;
}

export interface Customer {
  id: string;
  name: string;
  phone: string;
  childAge: string;
  intendedCourse: string;
  isNew: boolean;
  channel: string;
  status: '未跟进' | '跟进中' | '已到店' | '已成交';
  consultant: string;
  createdAt: string;
}

export interface Order {
  id: string;
  customerId: string;
  customerName: string;
  packageName: string;
  amount: number;
  paymentStatus: '待支付' | '已支付';
  teamStatus: '未拼团' | '待成团' | '已成团';
  rights: string;
  createdAt: string;
}

export interface TeamMember {
  id: string;
  name: string;
  avatar: string;
  isLeader: boolean;
  status: '已报名' | '待加入';
}

export interface Team {
  id: string;
  status: '待成团' | '已成团';
  target: number;
  current: number;
  members: TeamMember[];
}

export interface DashboardData {
  visits: number;
  registrations: number;
  payments: number;
  teamsCompleted: number;
  teamCompletionRate: string;
  storeCheckins: number;
  funnel: {
    name: string;
    value: number;
  }[];
}

export interface MockUser {
  id: string;
  phone: string;
  nickname: string;
  gender?: '男' | '女';
  role: 'customer' | 'admin';
  createdAt: string;
}
