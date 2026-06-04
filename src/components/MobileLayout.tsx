import { Outlet } from 'react-router-dom';

export function MobileLayout() {
  return (
    <div className="min-h-screen bg-gray-50 flex justify-center">
      <div className="w-full max-w-md bg-white min-h-screen shadow-xl relative overflow-hidden">
        <Outlet />
      </div>
    </div>
  );
}
