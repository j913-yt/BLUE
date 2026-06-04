import { Outlet } from 'react-router-dom';
import { LogOut, UserCircle } from 'lucide-react';
import { useAuth } from '../context/AuthContext';

export function MobileLayout() {
  const { user, setLoginModalOpen, logout } = useAuth();

  return (
    <div className="min-h-screen bg-[#f6f1ea] text-slate-950">
      <header className="sticky top-0 z-40 border-b border-orange-100/80 bg-[#fffaf3]/95 backdrop-blur">
        <nav className="mx-auto flex h-14 w-full max-w-6xl items-center justify-between px-4 sm:px-6 lg:px-8">
          <button
            type="button"
            className="flex min-h-11 items-center gap-2 text-sm font-medium text-slate-700"
            onClick={user ? undefined : () => setLoginModalOpen(true)}
          >
            <UserCircle size={20} className="text-orange-500" />
            <span>{user ? user.nickname : '未登录'}</span>
          </button>

          {user ? (
            <button
              type="button"
              onClick={logout}
              className="flex min-h-11 items-center gap-1 rounded-full px-3 text-sm font-semibold text-slate-600 hover:bg-orange-50 hover:text-orange-600"
            >
              <LogOut size={16} />
              退出
            </button>
          ) : (
            <button
              type="button"
              onClick={() => setLoginModalOpen(true)}
              className="min-h-11 rounded-full bg-orange-500 px-4 text-sm font-bold text-white shadow-sm shadow-orange-200 hover:bg-orange-600"
            >
              登录/注册
            </button>
          )}
        </nav>
      </header>

      <main>
        <Outlet />
      </main>
    </div>
  );
}
