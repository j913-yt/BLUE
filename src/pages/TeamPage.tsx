import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { mockTeam } from '../mock/teams';
import { ArrowLeft, Share2, CheckCircle2 } from 'lucide-react';

export default function TeamPage() {
  const navigate = useNavigate();
  const [team, setTeam] = useState(mockTeam);

  const handleSimulateInvite = () => {
    setTeam(prev => {
      const newCurrent = prev.current + 1;
      const newStatus = newCurrent >= prev.target ? '已成团' : '待成团';
      const newMembers = [...prev.members];
      
      // 找到第一个空位
      const emptyIndex = newMembers.findIndex(m => m.status === '待加入');
      if (emptyIndex !== -1) {
        newMembers[emptyIndex] = {
          id: `m${Date.now()}`,
          name: `好友${newCurrent}`,
          avatar: `https://api.dicebear.com/7.x/avataaars/svg?seed=Friend${newCurrent}`,
          isLeader: false,
          status: '已报名',
        };
      }

      return {
        ...prev,
        current: newCurrent,
        status: newStatus,
        members: newMembers,
      };
    });
  };

  return (
    <div className="pb-24 bg-[#FFF8F3] min-h-screen">
      {/* Header */}
      <div className="bg-white p-4 flex items-center shadow-sm sticky top-0 z-10">
        <button onClick={() => navigate(-1)} className="p-2 -ml-2 text-gray-600">
          <ArrowLeft size={20} />
        </button>
        <h1 className="text-lg font-bold flex-1 text-center pr-6">我的拼团</h1>
      </div>

      <div className="p-4">
        {/* Status Card */}
        <div className="bg-white rounded-2xl p-6 text-center shadow-sm border border-orange-100 mb-4">
          {team.status === '已成团' ? (
            <>
              <CheckCircle2 size={48} className="text-green-500 mx-auto mb-3" />
              <h2 className="text-xl font-bold text-green-600 mb-1">拼团成功！</h2>
              <p className="text-gray-500 text-sm">恭喜您获得最高福利，课程顾问将尽快联系您</p>
            </>
          ) : (
            <>
              <div className="text-xl font-bold text-orange-600 mb-2">
                还差 <span className="text-3xl mx-1">{team.target - team.current}</span> 人成团
              </div>
              <p className="text-gray-500 text-sm">邀请好友一起学，享更多赠课福利</p>
            </>
          )}
        </div>

        {/* Team Members */}
        <div className="bg-white rounded-2xl p-6 shadow-sm border border-orange-100 mb-6">
          <div className="flex justify-center gap-4 flex-wrap">
            {team.members.map((member) => (
              <div key={member.id} className="flex flex-col items-center relative">
                <div className={`w-16 h-16 rounded-full overflow-hidden border-2 flex items-center justify-center
                  ${member.status === '已报名' ? 'border-orange-400 bg-orange-50' : 'border-dashed border-gray-300 bg-gray-50'}`}
                >
                  {member.status === '已报名' ? (
                    <img src={member.avatar} alt="avatar" className="w-full h-full object-cover" />
                  ) : (
                    <span className="text-gray-300 text-2xl font-light">?</span>
                  )}
                </div>
                {member.isLeader && (
                  <span className="absolute -bottom-2 bg-orange-500 text-white text-[10px] px-2 py-0.5 rounded-full border border-white">
                    团长
                  </span>
                )}
                <span className="text-xs text-gray-600 mt-3 truncate w-16 text-center">
                  {member.name}
                </span>
              </div>
            ))}
          </div>
        </div>

        {/* Invite Button */}
        {team.status !== '已成团' && (
          <button className="w-full py-4 rounded-full font-bold text-lg text-white bg-gradient-to-r from-orange-500 to-red-500 shadow-lg shadow-orange-200 flex items-center justify-center gap-2 mb-4 animate-pulse">
            <Share2 size={20} />
            邀请好友成团
          </button>
        )}

        {/* Simulator Tools */}
        <div className="mt-12 p-4 bg-gray-100 rounded-xl border border-dashed border-gray-300">
          <h3 className="text-xs font-bold text-gray-500 mb-3 uppercase tracking-wider">交互演示区</h3>
          <button 
            onClick={handleSimulateInvite}
            disabled={team.status === '已成团'}
            className="w-full py-2 bg-white text-gray-700 font-medium rounded shadow-sm disabled:opacity-50 border border-gray-200"
          >
            模拟：邀请成功 1 人
          </button>
        </div>
      </div>
    </div>
  );
}
