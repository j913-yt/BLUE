import { useState, useEffect } from 'react';
import { X, AlertCircle } from 'lucide-react';
import { useAuth } from '../context/AuthContext';

export default function LoginModal() {
  const { isLoginModalOpen, setLoginModalOpen, login } = useAuth();

  const [mode, setMode] = useState<'login' | 'register' | 'forgot_password'>('login');

  const [phone, setPhone] = useState('');
  const [code, setCode] = useState('');
  const [name, setName] = useState('');
  const [gender, setGender] = useState<'男' | '女'>('男');
  const [password, setPassword] = useState('');

  const [countdown, setCountdown] = useState(0);
  const [error, setError] = useState('');
  const [isLoading, setIsLoading] = useState(false);

  useEffect(() => {
    let timer: ReturnType<typeof setTimeout>;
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

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');

    if (mode === 'login') {
      if (!password) return setError('请输入密码');
    } else if (mode === 'register') {
      if (!name.trim()) return setError('请输入姓名');
      if (!password) return setError('请输入密码');
      if (password.length < 6) return setError('密码不能少于 6 位');
      if (!code) return setError('请输入验证码');
    } else if (mode === 'forgot_password') {
      if (!password) return setError('请输入新密码');
      if (password.length < 6) return setError('新密码不能少于 6 位');
      if (!code) return setError('请输入验证码');
    }

    setIsLoading(true);
    try {
      if (mode === 'login') {
        await login({ action: 'login', phone, password });
      } else if (mode === 'register') {
        await login({ action: 'register', phone, code, name, gender, password });
      } else if (mode === 'forgot_password') {
        await login({ action: 'reset', phone, code, password });
      }

      setLoginModalOpen(false);
      setPhone('');
      setCode('');
      setName('');
      setPassword('');
      setMode('login');
    } catch (err: any) {
      setError(err.message || '操作失败');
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

        {mode !== 'forgot_password' ? (
          <div className="flex justify-center gap-6 mb-6 border-b border-gray-100">
            <button
              className={`pb-2 text-lg font-bold ${mode === 'login' ? 'text-gray-800 border-b-2 border-orange-500' : 'text-gray-400'}`}
              onClick={() => { setMode('login'); setError(''); }}
            >
              登录
            </button>
            <button
              className={`pb-2 text-lg font-bold ${mode === 'register' ? 'text-gray-800 border-b-2 border-orange-500' : 'text-gray-400'}`}
              onClick={() => { setMode('register'); setError(''); }}
            >
              注册
            </button>
          </div>
        ) : (
          <div className="mb-6 relative">
            <button
              type="button"
              className="text-sm text-gray-500 absolute left-0 top-1 hover:text-gray-800"
              onClick={() => { setMode('login'); setError(''); }}
            >
              返回
            </button>
            <h2 className="text-xl font-bold text-center text-gray-800">重置密码</h2>
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-4">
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

          {(mode === 'register' || mode === 'forgot_password') && (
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
          )}

          {mode === 'register' && (
            <div className="flex gap-3">
              <input
                type="text"
                className="flex-[2] px-4 py-3 bg-gray-50 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-orange-500 focus:bg-white transition-colors"
                placeholder="真实姓名"
                value={name}
                onChange={e => setName(e.target.value)}
              />
              <select
                className="flex-1 px-4 py-3 bg-gray-50 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-orange-500 focus:bg-white transition-colors"
                value={gender}
                onChange={e => setGender(e.target.value as '男' | '女')}
              >
                <option value="男">男</option>
                <option value="女">女</option>
              </select>
            </div>
          )}

          <div>
            <input
              type="password"
              className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-orange-500 focus:bg-white transition-colors"
              placeholder={mode === 'forgot_password' ? '请输入新密码 (至少6位)' : '请输入密码'}
              value={password}
              onChange={e => setPassword(e.target.value)}
            />
          </div>

          {mode === 'login' && (
            <div className="flex justify-end">
              <button
                type="button"
                className="text-sm text-orange-500 hover:text-orange-600"
                onClick={() => { setMode('forgot_password'); setError(''); }}
              >
                忘记密码？
              </button>
            </div>
          )}

          <div className="bg-blue-50 text-blue-600 text-xs p-3 rounded-lg flex items-start gap-2">
            <AlertCircle size={14} className="shrink-0 mt-0.5" />
            <div className="space-y-1">
              <p><strong>Demo 模式：</strong></p>
              {mode === 'login' ? (
                <p>任意手机号均可，密码固定为 <strong>123456</strong></p>
              ) : (
                <p>任意手机号均可，验证码固定为 <strong>123456</strong></p>
              )}
            </div>
          </div>

          {error && (
            <p className="text-sm text-red-500">{error}</p>
          )}

          <button
            type="submit"
            disabled={isLoading || !phone || (mode !== 'login' && !code) || !password}
            className="w-full py-3 mt-2 rounded-xl font-bold text-white bg-gradient-to-r from-orange-500 to-red-500 shadow-md shadow-orange-200 disabled:opacity-50 transition-opacity"
          >
            {isLoading ? '请稍候...' : (mode === 'login' ? '登录' : (mode === 'register' ? '注册并登录' : '重置密码并登录'))}
          </button>
        </form>
      </div>
    </div>
  );
}
