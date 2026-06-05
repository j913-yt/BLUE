import type { DashboardStats, Course, Lead, AdminUser, SiteSettings } from '../types';
import { mockDashboardData, mockCourses, mockLeads, mockAdminUsers, mockSettings } from '../mock';

// Simulate network delay
const delay = (ms: number) => new Promise(resolve => setTimeout(resolve, ms));

export const AdminAPI = {
  // Dashboard
  getDashboardStats: async (): Promise<DashboardStats> => {
    await delay(500);
    return { ...mockDashboardData };
  },

  // Courses (Content)
  getCourses: async (): Promise<Course[]> => {
    await delay(600);
    return [...mockCourses];
  },
  deleteCourse: async (id: string): Promise<void> => {
    await delay(400);
    console.log(`[Mock API] Deleted course ${id}`);
  },

  // Leads
  getLeads: async (): Promise<Lead[]> => {
    await delay(500);
    return [...mockLeads];
  },
  updateLeadStatus: async (id: string, status: Lead['status']): Promise<void> => {
    await delay(400);
    console.log(`[Mock API] Updated lead ${id} to status ${status}`);
  },
  deleteLead: async (id: string): Promise<void> => {
    await delay(400);
    console.log(`[Mock API] Deleted lead ${id}`);
  },

  // Users
  getAdminUsers: async (): Promise<AdminUser[]> => {
    await delay(400);
    return [...mockAdminUsers];
  },
  updateUserStatus: async (id: string, status: AdminUser['status']): Promise<void> => {
    await delay(300);
    console.log(`[Mock API] Updated user ${id} status to ${status}`);
  },

  // Settings
  getSiteSettings: async (): Promise<SiteSettings> => {
    await delay(500);
    return { ...mockSettings };
  },
  updateSiteSettings: async (settings: Partial<SiteSettings>): Promise<void> => {
    await delay(800);
    console.log('[Mock API] Updated settings:', settings);
  }
};
