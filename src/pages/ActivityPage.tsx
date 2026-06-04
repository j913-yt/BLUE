import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { mockActivityConfig, mockParticipantsCount } from '../mock/activity';
import RegistrationModal from '../components/RegistrationModal';
import { Users, Clock, Gift } from 'lucide-react';
import type { ActivityConfig } from '../types';

export default function ActivityPage() {
  const navigate = useNavigate();
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [timeLeft, setTimeLeft] = useState({ days: 0, hours: 0, minutes: 0, seconds: 0 });
  const [config, setConfig] = useState<ActivityConfig>(mockActivityConfig);

  useEffect(() => {
    // 模拟从 localStorage 加载最新配置，体现后台修改后的联动
    const savedConfig = localStorage.getItem('activity_config');
    if (savedConfig) {
      try {
        setConfig(JSON.parse(savedConfig));
      } catch (e) {
        console.error(e);
      }
    }
  }, []);

  useEffect(() => {
    const timer = setInterval(() => {
      const end = new Date(config.endTime).getTime();
      const now = new Date().getTime();
      const distance = end - now;

      if (distance < 0) {
        clearInterval(timer);
        return;
      }

      setTimeLeft({
        days: Math.floor(distance / (1000 * 60 * 60 * 24)),
        hours: Math.floor((distance % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60)),
        minutes: Math.floor((distance % (1000 * 60 * 60)) / (1000 * 60)),
        seconds: Math.floor((distance % (1000 * 60)) / 1000),
      });
    }, 1000);

    return () => clearInterval(timer);
  }, [config.endTime]);

  const handleRegisterSuccess = () => {
    setIsModalOpen(false);
    alert('报名成功！');
    navigate('/team');
  };

  return (
    <div className="pb-24 bg-[#FFF8F3]">
      {/* Header Banner */}
      <div className="bg-gradient-to-r from-orange-400 to-red-500 p-6 text-white text-center rounded-b-3xl shadow-md">
        <h1 className="text-2xl font-bold mb-2 leading-tight">{config.name}</h1>
        <div className="flex justify-center items-end gap-2 mt-4">
          <span className="text-sm">仅需</span>
          <span className="text-4xl font-extrabold">¥{config.price}</span>
          <span className="text-sm line-through opacity-80">原价 ¥{config.originalPrice}</span>
        </div>
      </div>

      {/* Countdown & Stats */}
      <div className="px-4 -mt-4 relative z-10">
        <div className="bg-white rounded-2xl p-4 shadow-lg flex justify-between items-center border border-orange-100">
          <div>
            <p className="text-xs text-gray-500 mb-1 flex items-center gap-1">
              <Clock size={12} /> 距活动结束仅剩
            </p>
            <div className="flex gap-1 text-red-500 font-bold">
              <div className="bg-red-50 px-2 py-1 rounded">{timeLeft.days}天</div>
              <div className="bg-red-50 px-2 py-1 rounded">{timeLeft.hours}时</div>
              <div className="bg-red-50 px-2 py-1 rounded">{timeLeft.minutes}分</div>
            </div>
          </div>
          <div className="text-right">
            <p className="text-xs text-gray-500 mb-1 flex items-center justify-end gap-1">
              <Users size={12} /> 已参与人数
            </p>
            <p className="text-lg font-bold text-orange-500">{mockParticipantsCount} 人</p>
          </div>
        </div>
      </div>

      {/* Course Info */}
      <div className="px-4 mt-6">
        <h2 className="text-lg font-bold mb-3 flex items-center gap-2">
          <span className="w-1 h-4 bg-orange-500 rounded-full"></span>
          可选课程类型
        </h2>
        <div className="space-y-3">
          {config.courses.map(course => (
            <div key={course.id} className="bg-white p-4 rounded-xl shadow-sm border border-gray-100">
              <h3 className="font-bold text-gray-800">{course.name}</h3>
              <div className="flex flex-wrap gap-2 mt-2">
                <span className="text-xs bg-orange-50 text-orange-600 px-2 py-1 rounded">{course.type}</span>
                <span className="text-xs bg-blue-50 text-blue-600 px-2 py-1 rounded">{course.targetAge}</span>
                <span className="text-xs bg-green-50 text-green-600 px-2 py-1 rounded">{course.duration}</span>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Rules */}
      <div className="px-4 mt-6">
        <h2 className="text-lg font-bold mb-3 flex items-center gap-2">
          <span className="w-1 h-4 bg-orange-500 rounded-full"></span>
          拼团福利规则
        </h2>
        <div className="bg-white rounded-xl shadow-sm p-1 border border-gray-100">
          {config.rules.map((rule, index) => (
            <div key={index} className="flex p-3 border-b border-gray-50 last:border-0 items-start gap-3">
              <div className="bg-orange-100 text-orange-600 font-bold w-8 h-8 rounded-full flex items-center justify-center shrink-0">
                {rule.target}人
              </div>
              <div>
                <p className="font-bold text-sm mb-1">{rule.target}人成团：{rule.rewards}</p>
                <p className="text-xs text-gray-500 flex items-center gap-1">
                  <Gift size={12} className="text-red-400" />
                  附赠：{rule.extraRewards}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Bottom Action Bar */}
      <div className="fixed bottom-0 left-0 right-0 max-w-md mx-auto bg-white border-t border-gray-100 p-3 pb-6 flex gap-3 z-50">
        <button 
          onClick={() => navigate('/team')}
          className="flex-1 py-3 rounded-full font-bold text-orange-500 bg-orange-50 border border-orange-200"
        >
          邀请好友
        </button>
        <button 
          onClick={() => setIsModalOpen(true)}
          className="flex-[2] py-3 rounded-full font-bold text-white bg-gradient-to-r from-orange-500 to-red-500 shadow-lg shadow-orange-200"
        >
          立即报名 ¥{config.price}
        </button>
      </div>

      <RegistrationModal 
        isOpen={isModalOpen} 
        onClose={() => setIsModalOpen(false)}
        onSuccess={handleRegisterSuccess}
      />
    </div>
  );
}
