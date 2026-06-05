// Dashboard Types
export interface DashboardStats {
  visits: number;
  registrations: number;
  payments: number;
  revenue: number;
  funnel: { name: string; value: number }[];
}

// Content Types (Courses)
export interface Course {
  id: string;
  name: string;
  category: string;
  price: number;
  status: 'active' | 'inactive';
  createdAt: string;
}

// Lead Types (Customers / Orders)
export interface Lead {
  id: string;
  name: string;
  phone: string;
  source: string;
  status: 'new' | 'contacted' | 'converted' | 'closed';
  createdAt: string;
  notes?: string;
}

// User Types (Admin)
export interface AdminUser {
  id: string;
  username: string;
  role: 'superadmin' | 'editor' | 'viewer';
  status: 'active' | 'disabled';
  lastLogin: string;
}

// System Settings
export interface SiteSettings {
  siteName: string;
  contactPhone: string;
  address: string;
  seoDescription: string;
}
