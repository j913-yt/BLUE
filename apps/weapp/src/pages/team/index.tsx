import { useState } from 'react';
import { View, Text, Image, Button } from '@tarojs/components';
import Taro from '@tarojs/taro';
import { mockTeam } from '@blue/shared';
import type { Team, TeamMember, TeamStatus } from '@blue/shared';

function createInvitedMember(current: number): TeamMember {
  return {
    id: `m${Date.now()}`,
    name: `好友${current}`,
    avatar: `https://api.dicebear.com/7.x/avataaars/svg?seed=Friend${current}`,
    isLeader: false,
    status: 'joined',
    hasPaid: false,
  };
}

function getNextTeam(team: Team): Team {
  const nextCurrent = team.current + 1;
  const pendingIndex = team.members.findIndex(member => member.status === 'pending');
  if (pendingIndex === -1) throw new Error('没有可加入的拼团名额');

  const isFull = nextCurrent >= team.target;

  return {
    ...team,
    current: nextCurrent,
    status: isFull ? 'pending_payment' : 'forming',
    members: team.members.map((member, index) => (
      index === pendingIndex ? createInvitedMember(nextCurrent) : member
    )),
  };
}

function TeamStatusDisplay({ team }: { readonly team: Team }) {
  const remaining = team.target - team.current;

  if (team.status === 'approved') {
    return (
      <View className="rounded-2xl border border-orange-100 bg-[#fffaf3] p-6 shadow-sm">
        <View className="max-w-xl">
          <Text className="text-3xl font-black text-emerald-600 block">✅ 拼团成功！</Text>
          <Text className="mt-3 text-slate-500 block">恭喜您获得最高福利，课程顾问将尽快联系您。</Text>
          {team.reviewTime && <Text className="mt-2 text-sm text-slate-400 block">审核时间：{team.reviewTime}</Text>}
        </View>
      </View>
    );
  }

  if (team.status === 'rejected') {
    return (
      <View className="rounded-2xl border border-red-100 bg-red-50 p-6 shadow-sm">
        <View className="max-w-xl">
          <Text className="text-3xl font-black text-red-600 block">❌ 审核未通过</Text>
          <Text className="mt-3 text-red-700 block">{team.rejectReason || '非常抱歉，您的拼团未能通过审核。'}</Text>
          {team.reviewTime && <Text className="mt-2 text-sm text-red-400 block">审核时间：{team.reviewTime}</Text>}
        </View>
      </View>
    );
  }

  if (team.status === 'pending_review') {
    return (
      <View className="rounded-2xl border border-orange-100 bg-[#16202a] p-6 shadow-sm">
        <View className="max-w-xl">
          <Text className="text-3xl font-black text-orange-400 block">⏳ 待管理员审核</Text>
          <Text className="mt-3 text-white/70 block">所有成员均已完成付款，请耐心等待管理员审核。</Text>
        </View>
      </View>
    );
  }

  if (team.status === 'pending_payment') {
    return (
      <View className="rounded-2xl border border-orange-100 bg-[#fffaf3] p-6 shadow-sm">
        <View className="max-w-xl">
          <Text className="text-3xl font-black text-amber-600 block">⚠️ 待付款</Text>
          <Text className="mt-3 text-slate-500 block">拼团人数已满，请提醒所有成员尽快完成付款以提交审核。</Text>
        </View>
      </View>
    );
  }

  return (
    <View className="rounded-2xl border border-orange-100 bg-[#fffaf3] p-6 shadow-sm">
      <View className="max-w-xl">
        <View className="mb-3 inline-flex rounded-full bg-orange-100 px-3 py-1">
          <Text className="text-sm font-bold text-orange-700">{team.current}/{team.target} 人已加入</Text>
        </View>
        <View className="text-3xl font-black leading-tight text-slate-950">
          <Text>还差 </Text><Text className="text-orange-500">{remaining}</Text><Text> 人成团</Text>
        </View>
        <Text className="mt-4 text-slate-500 block">邀请好友一起学，解锁更多赠课福利。</Text>
      </View>
    </View>
  );
}

function MemberAvatar({ member }: { readonly member: TeamMember }) {
  const isJoined = member.status === 'joined';

  return (
    <View className="flex flex-col items-center text-center">
      <View className={`flex h-16 w-16 items-center justify-center overflow-hidden rounded-full border-2 ${isJoined ? 'border-orange-400 bg-orange-50' : 'border-dashed border-slate-300 bg-slate-50'}`}>
        {isJoined ? (
          <Image src={member.avatar} className="h-full w-full" mode="aspectFill" />
        ) : (
          <Text className="text-slate-300 text-2xl">+</Text>
        )}
      </View>
      <View className="mt-3 min-h-10">
        <View className="flex flex-col items-center justify-center gap-1">
          {member.isLeader && <Text className="rounded-full bg-orange-500 px-2 py-0.5 text-xs font-bold text-white">团长</Text>}
          {isJoined && (
            <Text className={`rounded-full px-2 py-0.5 text-xs font-bold ${member.hasPaid ? 'bg-emerald-100 text-emerald-700' : 'bg-amber-100 text-amber-700'}`}>
              {member.hasPaid ? '已付款' : '未付款'}
            </Text>
          )}
        </View>
        <Text className="mt-1 block truncate text-sm font-medium text-slate-600 w-20">{member.name}</Text>
      </View>
    </View>
  );
}

function InvitePanel({ team, onUpdate }: { team: Team, onUpdate: any }) {
  const isForming = team.status === 'forming';
  const isPendingPayment = team.status === 'pending_payment';
  const isPendingReview = team.status === 'pending_review';

  return (
    <View className="mt-6 rounded-2xl border border-orange-100 bg-[#16202a] p-6 shadow-xl">
      <Text className="text-2xl font-black text-white block">测试控制面板</Text>
      <Text className="mt-3 text-sm text-white/70 block">在这里模拟不同阶段的数据变化，预览 UI 效果。</Text>
      
      <View className="mt-6 space-y-3">
        <Button
          onClick={() => isForming && onUpdate({ type: 'invite' })}
          className={`flex min-h-11 w-full items-center justify-center gap-2 rounded-full px-5 font-bold shadow-lg text-white ${isForming ? 'bg-orange-500' : 'bg-orange-500/50'}`}
        >
          模拟邀请成功 1 人
        </Button>

        <Button
          onClick={() => isPendingPayment && onUpdate({ type: 'pay' })}
          className={`flex mt-3 min-h-11 w-full items-center justify-center gap-2 rounded-full border border-orange-500/50 px-5 font-bold ${isPendingPayment ? 'bg-orange-500/10 text-orange-400' : 'bg-transparent text-orange-400/50'}`}
        >
          模拟全部成员付款
        </Button>

        <View className="pt-3 mt-3 border-t border-white/10 flex flex-row gap-3">
          <Button
            onClick={() => isPendingReview && onUpdate({ type: 'review', status: 'approved' })}
            className={`flex flex-1 min-h-11 items-center justify-center gap-1 rounded-full px-3 text-sm font-bold m-0 ${isPendingReview ? 'bg-emerald-500/20 text-emerald-400' : 'bg-emerald-500/10 text-emerald-400/50'}`}
          >
            模拟通过
          </Button>
          
          <Button
            onClick={() => isPendingReview && onUpdate({ type: 'review', status: 'rejected' })}
            className={`flex flex-1 min-h-11 items-center justify-center gap-1 rounded-full px-3 text-sm font-bold m-0 ${isPendingReview ? 'bg-red-500/20 text-red-400' : 'bg-red-500/10 text-red-400/50'}`}
          >
            模拟驳回
          </Button>
        </View>
      </View>
    </View>
  );
}

export default function TeamPage() {
  const [team, setTeam] = useState<Team>(mockTeam);

  const handleUpdate = (action: any) => {
    if (action.type === 'invite') {
      setTeam(previous => getNextTeam(previous));
    } else if (action.type === 'pay') {
      setTeam(previous => ({
        ...previous,
        status: 'pending_review',
        members: previous.members.map(m => m.status === 'joined' ? { ...m, hasPaid: true } : m),
      }));
    } else if (action.type === 'review') {
      setTeam(previous => ({
        ...previous,
        status: action.status,
        reviewer: '系统测试',
        reviewTime: new Date().toLocaleString(),
        rejectReason: action.status === 'rejected' ? '模拟拒绝原因：不符合拼团要求' : undefined,
      }));
    }
  };

  return (
    <View className="min-h-screen pb-10 bg-[#fdfaf6]">
      <View className="mx-auto w-full max-w-6xl px-4 py-6">
        <Button onClick={() => Taro.navigateBack()} className="mb-5 inline-block bg-transparent p-0 text-sm font-bold text-slate-600 text-left border-none">
          {'< 返回'}
        </Button>

        <View className="space-y-6 flex flex-col gap-6">
          <TeamStatusDisplay team={team} />
          
          <View className="rounded-2xl border border-orange-100 bg-[#fffaf3] p-6 shadow-sm">
            <Text className="mb-5 text-xl font-black text-slate-950 block">拼团成员</Text>
            <View className="flex flex-row justify-between px-4">
              {team.members.map(member => <MemberAvatar key={member.id} member={member} />)}
            </View>
          </View>
          
          <InvitePanel team={team} onUpdate={handleUpdate} />
        </View>
      </View>
    </View>
  );
}
