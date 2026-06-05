import { ArrowLeft, CheckCircle2, Clock, Share2, UserPlus, Users } from 'lucide-react';
import type { LucideIcon } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { mockTeam } from '../mock/teams';
import type { Team, TeamMember, TeamStatus } from '../types';

const PERCENT_MULTIPLIER = 100;
const SHARE_MESSAGE = '拼团邀请已复制，请发送给好友一起组队。';

interface StatusMeta {
  readonly label: string;
  readonly description: string;
  readonly className: string;
  readonly Icon: LucideIcon;
}

const TEAM_STATUS_META = {
  forming: {
    label: '组队中',
    description: '继续邀请好友，达到目标人数后进入支付确认。',
    className: 'bg-orange-100 text-orange-700',
    Icon: Users,
  },
  pending_payment: {
    label: '待支付',
    description: '人数已达标，等待成员完成支付。',
    className: 'bg-amber-100 text-amber-700',
    Icon: Clock,
  },
  pending_review: {
    label: '待审核',
    description: '成员已支付完成，等待后台审核。',
    className: 'bg-sky-100 text-sky-700',
    Icon: Clock,
  },
  approved: {
    label: '已成团',
    description: '后台审核通过，拼团成功。',
    className: 'bg-emerald-100 text-emerald-700',
    Icon: CheckCircle2,
  },
  rejected: {
    label: '未通过',
    description: '后台审核未通过，请查看拒绝原因。',
    className: 'bg-red-100 text-red-700',
    Icon: Clock,
  },
} satisfies Readonly<Record<TeamStatus, StatusMeta>>;

function getProgressPercent(team: Team): number {
  if (team.target <= 0) {
    throw new Error('Team target must be greater than 0.');
  }

  return Math.min((team.current / team.target) * PERCENT_MULTIPLIER, PERCENT_MULTIPLIER);
}

function StatusBadge({ status }: { readonly status: TeamStatus }) {
  const meta = TEAM_STATUS_META[status];
  const Icon = meta.Icon;

  return (
    <span className={`inline-flex items-center gap-1 rounded-full px-3 py-1 text-sm font-bold ${meta.className}`}>
      <Icon size={16} />
      {meta.label}
    </span>
  );
}

function MemberCard({ member }: { readonly member: TeamMember }) {
  return (
    <article className="flex items-center gap-3 rounded-xl border border-orange-100 bg-[#fffaf3] p-4">
      <img className="h-12 w-12 rounded-full bg-orange-50" src={member.avatar} alt={member.name} />
      <div className="min-w-0 flex-1">
        <p className="truncate font-bold text-slate-900">{member.name}</p>
        <p className="mt-1 text-sm text-slate-500">
          {member.isLeader ? '队长' : '成员'} · {member.hasPaid ? '已支付' : '待加入'}
        </p>
      </div>
      {member.status === 'pending' && <UserPlus size={18} className="text-orange-500" />}
    </article>
  );
}

function TeamProgress({ team }: { readonly team: Team }) {
  const progressPercent = getProgressPercent(team);
  const meta = TEAM_STATUS_META[team.status];

  return (
    <section className="rounded-2xl border border-orange-100 bg-white p-5 shadow-sm">
      <div className="flex items-center justify-between gap-4">
        <div>
          <p className="text-sm text-slate-500">当前进度</p>
          <p className="mt-1 text-2xl font-black text-slate-950">
            {team.current}/{team.target} 人
          </p>
        </div>
        <StatusBadge status={team.status} />
      </div>
      <div className="mt-5 h-3 overflow-hidden rounded-full bg-orange-100">
        <div className="h-full rounded-full bg-orange-500" style={{ width: `${progressPercent}%` }} />
      </div>
      <p className="mt-4 text-sm text-slate-600">{meta.description}</p>
      {team.rejectReason && <p className="mt-3 text-sm font-medium text-red-600">{team.rejectReason}</p>}
    </section>
  );
}

function InvitePanel({ onShare }: { readonly onShare: () => void }) {
  return (
    <section className="rounded-2xl bg-[#16202a] p-5 text-white shadow-xl shadow-orange-900/10">
      <p className="text-sm text-orange-100">邀请好友参团</p>
      <h1 className="mt-2 text-2xl font-black leading-tight">还差好友加入，即可解锁组队福利</h1>
      <button
        type="button"
        onClick={onShare}
        className="mt-5 inline-flex min-h-12 w-full items-center justify-center gap-2 rounded-full bg-orange-500 px-5 font-bold text-white shadow-lg shadow-orange-950/20"
      >
        <Share2 size={18} />
        邀请好友
      </button>
    </section>
  );
}

export default function TeamPage() {
  const navigate = useNavigate();
  const shareTeam = () => window.alert(SHARE_MESSAGE);

  return (
    <div className="min-h-screen pb-10">
      <div className="mx-auto w-full max-w-xl space-y-5 px-4 py-5">
        <button
          type="button"
          onClick={() => navigate('/activity')}
          className="inline-flex min-h-11 items-center gap-2 rounded-full px-1 text-sm font-bold text-slate-600"
        >
          <ArrowLeft size={18} />
          返回活动
        </button>
        <InvitePanel onShare={shareTeam} />
        <TeamProgress team={mockTeam} />
        <section className="space-y-3">
          {mockTeam.members.map(member => <MemberCard key={member.id} member={member} />)}
        </section>
      </div>
    </div>
  );
}
