import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { ConfigProvider } from 'antd';
import zhCN from 'antd/locale/zh_CN';

import { MobileLayout } from './components/MobileLayout';
import { AdminLayout } from './components/AdminLayout';

import ActivityPage from './pages/ActivityPage';
import TeamPage from './pages/TeamPage';
import AdminDashboard from './pages/AdminDashboard';
import AdminCustomers from './pages/AdminCustomers';
import AdminOrders from './pages/AdminOrders';
import AdminActivityConfig from './pages/AdminActivityConfig';
import AdminReviews from './pages/AdminReviews';

import { AuthProvider } from './context/AuthContext';
import LoginModal from './components/LoginModal';

function App() {
  return (
    <ConfigProvider locale={zhCN}>
      <AuthProvider>
        <BrowserRouter>
          <Routes>
            {/* Default redirect to activity */}
            <Route path="/" element={<Navigate to="/activity" replace />} />
            
            {/* Mobile Marketing Routes */}
            <Route element={<MobileLayout />}>
              <Route path="/activity" element={<ActivityPage />} />
              <Route path="/team" element={<TeamPage />} />
            </Route>

            {/* Admin Routes */}
            <Route path="/admin" element={<AdminLayout />}>
              <Route index element={<AdminDashboard />} />
              <Route path="customers" element={<AdminCustomers />} />
              <Route path="orders" element={<AdminOrders />} />
              <Route path="activity" element={<AdminActivityConfig />} />
              <Route path="reviews" element={<AdminReviews />} />
            </Route>
          </Routes>
          <LoginModal />
        </BrowserRouter>
      </AuthProvider>
    </ConfigProvider>
  );
}

export default App;
