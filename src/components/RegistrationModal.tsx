import { useState } from 'react';
import { X } from 'lucide-react';

interface Props {
  isOpen: boolean;
  onClose: () => void;
  onSuccess: () => void;
}

export default function RegistrationModal({ isOpen, onClose, onSuccess }: Props) {
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    age: '',
    course: '',
    campus: '',
    isOldStudent: 'false',
  });

  if (!isOpen) return null;

  const handleSubmit = (e: any) => {
    e.preventDefault();
    if (!formData.name || !formData.phone || !formData.course) {
      alert('请填写必要信息');
      return;
    }
    // 模拟保存数据到 localStorage
    localStorage.setItem('demo_registration_status', 'registered');
    onSuccess();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-end sm:items-center justify-center bg-black/50">
      <div className="bg-white w-full max-w-md rounded-t-2xl sm:rounded-2xl p-6 relative animate-in slide-in-from-bottom-full sm:slide-in-from-bottom-0 sm:zoom-in-95 duration-200">
        <button 
          onClick={onClose}
          className="absolute right-4 top-4 text-gray-400 hover:text-gray-600"
        >
          <X size={24} />
        </button>
        
        <h2 className="text-xl font-bold mb-6 text-center">完善报名信息</h2>
        
        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">家长姓名 *</label>
            <input 
              type="text" 
              className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-orange-500"
              placeholder="请输入姓名"
              value={formData.name}
              onChange={e => setFormData({...formData, name: e.target.value})}
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">手机号 *</label>
            <input 
              type="tel" 
              className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-orange-500"
              placeholder="请输入手机号"
              value={formData.phone}
              onChange={e => setFormData({...formData, phone: e.target.value})}
            />
          </div>
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">孩子年龄</label>
              <input 
                type="text" 
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-orange-500"
                placeholder="例如: 5岁"
                value={formData.age}
                onChange={e => setFormData({...formData, age: e.target.value})}
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">是否老学员</label>
              <select 
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-orange-500"
                value={formData.isOldStudent}
                onChange={e => setFormData({...formData, isOldStudent: e.target.value})}
              >
                <option value="false">否，新生</option>
                <option value="true">是，老生</option>
              </select>
            </div>
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">意向课程 *</label>
            <select 
              className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-orange-500"
              value={formData.course}
              onChange={e => setFormData({...formData, course: e.target.value})}
            >
              <option value="">请选择课程</option>
              <option value="钢琴/古筝 1对1">钢琴/古筝 1对1</option>
              <option value="少儿音乐启蒙">少儿音乐启蒙</option>
              <option value="儿童音乐剧">儿童音乐剧</option>
              <option value="儿童合唱">儿童合唱</option>
            </select>
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">所在校区</label>
            <select 
              className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-orange-500"
              value={formData.campus}
              onChange={e => setFormData({...formData, campus: e.target.value})}
            >
              <option value="南山店">南山店</option>
              <option value="福田店">福田店</option>
              <option value="宝安店">宝安店</option>
            </select>
          </div>
          
          <button 
            type="submit"
            className="w-full py-3 mt-4 rounded-xl font-bold text-white bg-gradient-to-r from-orange-500 to-red-500 shadow-md"
          >
            确认报名
          </button>
        </form>
      </div>
    </div>
  );
}
