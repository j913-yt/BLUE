import { useState, useEffect } from 'react';
import { X, AlertCircle } from 'lucide-react';
import { useAuth } from '../context/AuthContext';

export default function LoginModal() {
  const { isLoginModalOpen, setLoginModalOpen, login } = useAuth();
  const [phone, setPhone] = useState('');
  const [code, setCode] = useState('');
  const [countdown, setCountdown] = useState(0);
  const [error, setError] = useState('');
  const [isLoading, setIsLoading] = useState(false);

  useEffect(() => {
    let timer: NodeJS.Timeout;
    if (countdown > 0) {
      timer = setTimeout(() => setCountdown(countdown - 1), 1000);
    }
    return () => clearTimeout(timer);
  }, [countdown]);

  if (!isLoginModalOpen) return null;

  const handleGetCode = () => {
    if (!/^1\d{10}$/.test(phone)) {
      setError('请输入正确的 11 位手机号码');
      return;
    }
    setError('');
    setCountdown(60);
  };

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setIsLoading(true);
    try {
      await login(phone, code);
      setLoginModalOpen(false);
      setPhone('');
      setCode('');
    } catch (err: any) {
      setError(err.message || '登录失败');
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 px-4">
      <div className="bg-white w-full max-w-sm rounded-2xl p-6 relative animate-in zoom-in-95 duration-200">
        <button 
          onClick={() => setLoginModalOpen(false)}
          className="absolute right-4 top-4 text-gray-400 hover:text-gray-600"
        >
          <X size={20} />
        </button>
        
        <h2 className="text-xl font-bold mb-2 text-center text-gray-800">快捷登录/注册</h2>
        <p className="text-sm text-center text-gray-500 mb-6">登录后获取更多购课福利</p>
        
        <form onSubmit={handleLogin} className="space-y-4">
          <div>
            <input 
              type="tel" 
              maxLength={11}
              className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-orange-500 focus:bg-white transition-colors"
              placeholder="请输入手机号"
              value={phone}
              onChange={e => setPhone(e.target.value.replace(/\D/g, ''))}
            />
          </div>
          <div className="flex gap-3">
            <input 
              type="text" 
              maxLength={6}
              className="flex-1 px-4 py-3 bg-gray-50 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-orange-500 focus:bg-white transition-colors"
              placeholder="请输入验证码"
              value={code}
              onChange={e => setCode(e.target.value.replace(/\D/g, ''))}
            />
            <button
              type="button"
              disabled={countdown > 0}
              onClick={handleGetCode}
              className="px-4 py-3 text-sm font-medium text-orange-500 bg-orange-50 border border-orange-100 rounded-xl whitespace-nowrap disabled:text-gray-400 disabled:bg-gray-100 disabled:border-gray-200"
            >
              {countdown > 0 ? `${countdown}s 后重试` : '获取验证码'}
            </button>
          </div>

          <div className="bg-blue-50 text-blue-600 text-xs p-3 rounded-lg flex items-start gap-2">
            <AlertCircle size={14} className="shrink-0 mt-0.5" />
            <p><strong>Demo 模式：</strong>输入任意格式正确的手机号，验证码固定为 <strong>123456</strong></p>
          </div>

          {error && (
            <p className="text-sm text-red-500">{error}</p>
          )}
          
          <button 
            type="submit"
            disabled={isLoading || !phone || !code}
            className="w-full py-3 mt-2 rounded-xl font-bold text-white bg-gradient-to-r from-orange-500 to-red-500 shadow-md shadow-orange-200 disabled:opacity-50 transition-opacity"
          >
            {isLoading ? '登录中...' : '登录'}
          </button>
        </form>
      </div>
    </div>
  );
}
