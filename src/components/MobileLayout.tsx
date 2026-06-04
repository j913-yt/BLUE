import { Outlet } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { UserCircle } from 'lucide-react';

export function MobileLayout() {
  const { user, setLoginModalOpen, logout } = useAuth();

  return (
    <div className="min-h-screen bg-gray-50 flex justify-center">
      <div className="w-full max-w-md bg-white min-h-screen shadow-xl relative overflow-hidden flex flex-col">
        {/* User Status Bar */}
        <div className="h-12 bg-white flex items-center justify-between px-4 border-b border-gray-100 shrink-0 sticky top-0 z-40">
          <div className="flex items-center gap-2 text-sm">
            <UserCircle size={18} className="text-gray-400" />
            {user ? (
              <span className="font-medium text-gray-700">{user.nickname}</span>
            ) : (
              <span className="text-gray-400">未登录</span>
            )}
          </div>
          {user ? (
            <button onClick={logout} className="text-xs text-gray-500 hover:text-gray-700">退出</button>
          ) : (
            <button onClick={() => setLoginModalOpen(true)} className="text-xs text-orange-500 font-medium">登录/注册</button>
          )}
        </div>

        {/* Main Content */}
        <div className="flex-1 overflow-y-auto">
          <Outlet />
        </div>
      </div>
    </div>
  );
}
