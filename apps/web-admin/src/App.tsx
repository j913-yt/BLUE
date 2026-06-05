import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { ConfigProvider } from 'antd';
import zhCN from 'antd/locale/zh_CN';

import { AdminLayout } from './components/AdminLayout';
import { MobileLayout } from './components/MobileLayout';

import ActivityPage from './pages/ActivityPage';
import TeamPage from './pages/TeamPage';
import HomePage from './pages/HomePage';
import ActivityPage from './pages/ActivityPage';
import TeamPage from './pages/TeamPage';

import { AuthProvider } from './context/AuthContext';
import { AppServicesProvider } from './context/AppServicesContext';
import LoginModal from './components/LoginModal';
import { mockAppServices } from './services/mockAppServices';

// New Admin Architecture
import { AdminLayout } from './admin/components/AdminLayout';
import AdminDashboard from './admin/pages/Dashboard';
import AdminContent from './admin/pages/ContentManagement';
import AdminLeads from './admin/pages/LeadManagement';
import AdminUsers from './admin/pages/UserManagement';
import AdminSettings from './admin/pages/SystemSettings';

function App() {
  return (
    <ConfigProvider locale={zhCN}>
      <AppServicesProvider services={mockAppServices}>
        <AuthProvider>
          <BrowserRouter>
            <Routes>
              {/* Official Homepage */}
              <Route path="/" element={<HomePage />} />

              {/* Mobile Marketing Routes */}
              <Route element={<MobileLayout />}>
                <Route path="/activity" element={<ActivityPage />} />
                <Route path="/team" element={<TeamPage />} />
              </Route>

              {/* New Admin Routes */}
              <Route path="/admin" element={<AdminLayout />}>
                <Route index element={<AdminDashboard />} />
                <Route path="content" element={<AdminContent />} />
                <Route path="leads" element={<AdminLeads />} />
                <Route path="users" element={<AdminUsers />} />
                <Route path="settings" element={<AdminSettings />} />
              </Route>
            </Routes>
            <LoginModal />
          </BrowserRouter>
        </AuthProvider>
      </AppServicesProvider>
    </ConfigProvider>
  );
}

export default App;
