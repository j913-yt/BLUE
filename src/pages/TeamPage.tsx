import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { ArrowLeft, CheckCircle2, Share2, UserPlus, Clock, XCircle, AlertCircle } from 'lucide-react';
import { mockTeam } from '../mock/teams';
import type { Team, TeamMember } from '../types';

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
      <section className="rounded-2xl border border-orange-100 bg-[#fffaf3] p-6 shadow-sm lg:p-8">
        <div className="max-w-xl">
          <CheckCircle2 size={48} className="mb-4 text-emerald-500" />
          <h1 className="text-3xl font-black text-emerald-600">拼团成功！</h1>
          <p className="mt-3 text-slate-500">恭喜您获得最高福利，课程顾问将尽快联系您。</p>
          {team.reviewTime && <p className="mt-2 text-sm text-slate-400">审核时间：{team.reviewTime}</p>}
        </div>
      </section>
    );
  }

  if (team.status === 'rejected') {
    return (
      <section className="rounded-2xl border border-red-100 bg-red-50 p-6 shadow-sm lg:p-8">
        <div className="max-w-xl">
          <XCircle size={48} className="mb-4 text-red-500" />
          <h1 className="text-3xl font-black text-red-600">审核未通过</h1>
          <p className="mt-3 text-red-700">{team.rejectReason || '非常抱歉，您的拼团未能通过审核。'}</p>
          {team.reviewTime && <p className="mt-2 text-sm text-red-400">审核时间：{team.reviewTime}</p>}
        </div>
      </section>
    );
  }

  if (team.status === 'pending_review') {
    return (
      <section className="rounded-2xl border border-orange-100 bg-[#16202a] p-6 text-white shadow-sm lg:p-8">
        <div className="max-w-xl">
          <Clock size={48} className="mb-4 text-orange-400" />
          <h1 className="text-3xl font-black text-orange-400">待管理员审核</h1>
          <p className="mt-3 text-white/70">所有成员均已完成付款，请耐心等待管理员审核。</p>
        </div>
      </section>
    );
  }

  if (team.status === 'pending_payment') {
    return (
      <section className="rounded-2xl border border-orange-100 bg-[#fffaf3] p-6 shadow-sm lg:p-8">
        <div className="max-w-xl">
          <AlertCircle size={48} className="mb-4 text-amber-500" />
          <h1 className="text-3xl font-black text-amber-600">待付款</h1>
          <p className="mt-3 text-slate-500">拼团人数已满，请提醒所有成员尽快完成付款以提交审核。</p>
        </div>
      </section>
    );
  }

  return (
    <section className="rounded-2xl border border-orange-100 bg-[#fffaf3] p-6 shadow-sm lg:p-8">
      <div className="max-w-xl">
        <p className="mb-3 inline-flex rounded-full bg-orange-100 px-3 py-1 text-sm font-bold text-orange-700">
          {team.current}/{team.target} 人已加入
        </p>
        <h1 className="text-3xl font-black leading-tight text-slate-950 sm:text-5xl">
          还差 <span className="text-orange-500">{remaining}</span> 人成团
        </h1>
        <p className="mt-4 text-slate-500">邀请好友一起学，解锁更多赠课福利。</p>
      </div>
    </section>
  );
}

function MemberAvatar({ member }: { readonly member: TeamMember }) {
  const isJoined = member.status === 'joined';

  return (
    <article className="flex min-w-0 flex-col items-center text-center">
      <div className={`flex h-20 w-20 items-center justify-center overflow-hidden rounded-full border-2 ${isJoined ? 'border-orange-400 bg-orange-50' : 'border-dashed border-slate-300 bg-slate-50'}`}>
        {isJoined ? (
          <img src={member.avatar} alt={member.name} className="h-full w-full object-cover" />
        ) : (
          <UserPlus size={28} className="text-slate-300" />
        )}
      </div>
      <div className="mt-3 min-h-10">
        <div className="flex items-center justify-center gap-1">
          {member.isLeader && <span className="rounded-full bg-orange-500 px-2 py-0.5 text-xs font-bold text-white">团长</span>}
          {isJoined && (
            <span className={`rounded-full px-2 py-0.5 text-xs font-bold ${member.hasPaid ? 'bg-emerald-100 text-emerald-700' : 'bg-amber-100 text-amber-700'}`}>
              {member.hasPaid ? '已付款' : '未付款'}
            </span>
          )}
        </div>
        <p className="mt-1 truncate text-sm font-medium text-slate-600">{member.name}</p>
      </div>
    </article>
  );
}

function MemberGrid({ members }: { readonly members: readonly TeamMember[] }) {
  return (
    <section className="rounded-2xl border border-orange-100 bg-[#fffaf3] p-6 shadow-sm">
      <h2 className="mb-5 text-xl font-black text-slate-950">拼团成员</h2>
      <div className="grid grid-cols-3 gap-5 sm:grid-cols-4 lg:grid-cols-3">
        {members.map(member => <MemberAvatar key={member.id} member={member} />)}
      </div>
    </section>
  );
}

function InvitePanel({ team, onUpdate }: InvitePanelProps) {
  const isForming = team.status === 'forming';
  const isPendingPayment = team.status === 'pending_payment';
  const isPendingReview = team.status === 'pending_review';

  return (
    <section className="rounded-2xl border border-orange-100 bg-[#16202a] p-6 text-white shadow-xl shadow-orange-900/10 lg:sticky lg:top-20">
      <h2 className="text-2xl font-black">测试控制面板</h2>
      <p className="mt-3 text-sm text-white/70">在这里模拟不同阶段的数据变化，预览 UI 效果。</p>
      
      <div className="mt-6 space-y-3">
        <button
          type="button"
          onClick={() => onUpdate({ type: 'invite' })}
          disabled={!isForming}
          className="flex min-h-11 w-full items-center justify-center gap-2 rounded-full bg-orange-500 px-5 font-bold text-white shadow-lg shadow-orange-950/20 disabled:cursor-not-allowed disabled:opacity-50"
        >
          <Share2 size={18} />
          模拟邀请成功 1 人
        </button>

        <button
          type="button"
          onClick={() => onUpdate({ type: 'pay' })}
          disabled={!isPendingPayment}
          className="flex min-h-11 w-full items-center justify-center gap-2 rounded-full border border-orange-500/50 bg-orange-500/10 px-5 font-bold text-orange-400 disabled:cursor-not-allowed disabled:opacity-50"
        >
          模拟全部成员付款
        </button>

        <div className="pt-3 border-t border-white/10 grid grid-cols-2 gap-3">
          <button
            type="button"
            onClick={() => onUpdate({ type: 'review', status: 'approved' })}
            disabled={!isPendingReview}
            className="flex min-h-11 w-full items-center justify-center gap-1 rounded-full bg-emerald-500/20 px-3 text-sm font-bold text-emerald-400 disabled:cursor-not-allowed disabled:opacity-50"
          >
            <CheckCircle2 size={16} />
            模拟通过
          </button>
          
          <button
            type="button"
            onClick={() => onUpdate({ type: 'review', status: 'rejected' })}
            disabled={!isPendingReview}
            className="flex min-h-11 w-full items-center justify-center gap-1 rounded-full bg-red-500/20 px-3 text-sm font-bold text-red-400 disabled:cursor-not-allowed disabled:opacity-50"
          >
            <XCircle size={16} />
            模拟驳回
          </button>
        </div>
      </div>
    </section>
  );
}

interface InvitePanelProps {
  readonly team: Team;
  readonly onUpdate: (action: { type: 'invite' } | { type: 'pay' } | { type: 'review', status: 'approved' | 'rejected' }) => void;
}

export default function TeamPage() {
  const navigate = useNavigate();
  const [team, setTeam] = useState<Team>(mockTeam);

  const handleUpdate = (action: { type: 'invite' } | { type: 'pay' } | { type: 'review', status: 'approved' | 'rejected' }) => {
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
    <div className="min-h-screen pb-10">
      <div className="mx-auto w-full max-w-6xl px-4 py-6 sm:px-6 lg:px-8">
        <button type="button" onClick={() => navigate(-1)} className="mb-5 flex min-h-11 items-center gap-2 rounded-full px-2 text-sm font-bold text-slate-600 hover:text-orange-600">
          <ArrowLeft size={18} />
          返回
        </button>

        <div className="grid gap-6 lg:grid-cols-[minmax(0,1fr)_22rem]">
          <div className="space-y-6">
            <TeamStatusDisplay team={team} />
            <MemberGrid members={team.members} />
          </div>
          <InvitePanel team={team} onUpdate={handleUpdate} />
        </div>
      </div>
    </div>
  );
}
