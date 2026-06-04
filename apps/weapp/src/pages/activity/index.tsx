import { useState } from 'react';
import { View, Text, Image, Button } from '@tarojs/components';
import Taro from '@tarojs/taro';
import { mockActivityConfig } from '@blue/shared';

export default function ActivityPage() {
  const [config] = useState(mockActivityConfig);

  const handleJoin = () => {
    Taro.navigateTo({ url: '/pages/team/index' });
  };

  return (
    <View className="min-h-screen pb-24 bg-[#fdfaf6]">
      <Image 
        src="https://images.unsplash.com/photo-1511192336575-5a79af67a629?auto=format&fit=crop&q=80&w=2000" 
        className="w-full h-64 object-cover"
        mode="aspectFill"
      />
      
      <View className="relative -mt-6 rounded-t-3xl bg-[#fdfaf6] px-5 pt-8 sm:px-8">
        <View className="mb-4 inline-flex items-center gap-1.5 rounded-full bg-orange-100 px-3 py-1">
          <Text className="text-sm font-bold text-orange-700">限时拼团特惠</Text>
        </View>
        
        <View className="text-3xl font-black leading-tight text-slate-900 sm:text-4xl">
          <Text>{config.name}</Text>
        </View>
        
        <View className="mt-4 flex items-end gap-3">
          <Text className="text-4xl font-black text-orange-600">¥{config.price}</Text>
          <Text className="mb-1 text-lg font-medium text-slate-400 line-through">¥{config.originalPrice}</Text>
        </View>
      </View>

      <View className="fixed bottom-0 left-0 right-0 border-t border-slate-200 bg-white p-4 pb-safe-area-inset-bottom">
        <Button 
          className="w-full rounded-full bg-orange-500 py-3.5 text-center font-bold text-white shadow-lg shadow-orange-500/30"
          onClick={handleJoin}
        >
          立即开团 (¥{config.price})
        </Button>
      </View>
    </View>
  );
}
