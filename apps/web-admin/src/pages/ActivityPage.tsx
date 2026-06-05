import { useEffect, useState, type ReactNode } from 'react';
import { useNavigate } from 'react-router-dom';
import { Clock, Gift, Music2, Sparkles, Users } from 'lucide-react';
import { mockActivityConfig, mockParticipantsCount } from '../mock/activity';
import RegistrationModal from '../components/RegistrationModal';
import type { ActivityConfig, Course } from '../types';
import type { RegistrationSuccessPayload } from '../components/registration/types';

const SECOND_MS = 1000;
const MINUTE_MS = 60 * SECOND_MS;
const HOUR_MS = 60 * MINUTE_MS;
const DAY_MS = 24 * HOUR_MS;
const EMPTY_TIME_LEFT: TimeLeft = { days: 0, hours: 0, minutes: 0, seconds: 0 };
const COUNTDOWN_UNITS = [
  { key: 'days', label: '天' },
  { key: 'hours', label: '时' },
  { key: 'minutes', label: '分' },
] as const;

interface TimeLeft {
  readonly days: number;
  readonly hours: number;
  readonly minutes: number;
  readonly seconds: number;
}

function readActivityConfig(): ActivityConfig {
  const savedConfig = localStorage.getItem('activity_config');
  return savedConfig ? JSON.parse(savedConfig) : mockActivityConfig;
}

function getTimeLeft(endTime: string): TimeLeft {
  const distance = new Date(endTime).getTime() - Date.now();
  if (distance <= 0) return EMPTY_TIME_LEFT;

  return {
    days: Math.floor(distance / DAY_MS),
    hours: Math.floor((distance % DAY_MS) / HOUR_MS),
    minutes: Math.floor((distance % HOUR_MS) / MINUTE_MS),
    seconds: Math.floor((distance % MINUTE_MS) / SECOND_MS),
  };
}

function useActivityConfig() {
  const [config] = useState<ActivityConfig>(readActivityConfig);
  return config;
}

function useCountdown(endTime: string) {
  const [timeLeft, setTimeLeft] = useState<TimeLeft>(() => getTimeLeft(endTime));

  useEffect(() => {
    const timer = window.setInterval(() => setTimeLeft(getTimeLeft(endTime)), SECOND_MS);
    return () => window.clearInterval(timer);
  }, [endTime]);

  return timeLeft;
}

function ActivityHero({ config }: { readonly config: ActivityConfig }) {
  return (
    <section className="relative overflow-hidden rounded-b-[2rem] bg-[#16202a] px-5 py-8 text-white shadow-xl shadow-orange-900/10 sm:rounded-[2rem] sm:px-8 lg:px-10 lg:py-12">
      <div className="absolute right-[-5rem] top-[-6rem] h-56 w-56 rounded-full bg-orange-400/30 blur-3xl" />
      <div className="relative max-w-2xl">
        <div className="mb-6 inline-flex items-center gap-2 rounded-full bg-white/10 px-3 py-1 text-sm text-orange-100">
          <Sparkles size={16} />
          限时组队福利
        </div>
        <h1 className="text-3xl font-black leading-tight sm:text-5xl lg:text-6xl">{config.name}</h1>
        <div className="mt-8 flex flex-wrap items-end gap-x-4 gap-y-2">
          <span className="text-base text-orange-100">仅需</span>
          <span className="text-5xl font-black tracking-normal text-orange-300 sm:text-6xl">
            ¥{config.price}
          </span>
          <span className="pb-2 text-base text-white/70 line-through">原价 ¥{config.originalPrice}</span>
        </div>
      </div>
    </section>
  );
}

function CampaignStats({ timeLeft }: { readonly timeLeft: TimeLeft }) {
  return (
    <section className="grid gap-4 rounded-2xl border border-orange-100 bg-[#fffaf3] p-5 shadow-sm sm:grid-cols-2">
      <div>
        <p className="mb-3 flex items-center gap-2 text-sm font-medium text-slate-500">
          <Clock size={16} /> 距活动结束仅剩
        </p>
        <div className="flex flex-wrap gap-2">
          {COUNTDOWN_UNITS.map(({ key, label }) => (
            <span key={key} className="rounded-lg bg-red-50 px-3 py-2 text-lg font-black text-red-500">
              {timeLeft[key]}{label}
            </span>
          ))}
        </div>
      </div>
      <div className="sm:text-right">
        <p className="mb-3 flex items-center gap-2 text-sm font-medium text-slate-500 sm:justify-end">
          <Users size={16} /> 已参与人数
        </p>
        <p className="text-3xl font-black text-orange-500">{mockParticipantsCount} 人</p>
      </div>
    </section>
  );
}

function SectionTitle({ icon, title }: { readonly icon: ReactNode; readonly title: string }) {
  return (
    <h2 className="mb-4 flex items-center gap-2 text-xl font-black text-slate-950 sm:text-2xl">
      <span className="flex h-9 w-9 items-center justify-center rounded-full bg-orange-100 text-orange-600">
        {icon}
      </span>
      {title}
    </h2>
  );
}

function CourseCard({ course }: { readonly course: Course }) {
  return (
    <article className="rounded-2xl border border-orange-100 bg-[#fffaf3] p-5 shadow-sm">
      <h3 className="text-lg font-black text-slate-900">{course.name}</h3>
      <div className="mt-4 flex flex-wrap gap-2 text-sm font-semibold">
        <span className="rounded-full bg-orange-100 px-3 py-1 text-orange-700">{course.type}</span>
        <span className="rounded-full bg-sky-100 px-3 py-1 text-sky-700">{course.targetAge}</span>
        <span className="rounded-full bg-emerald-100 px-3 py-1 text-emerald-700">{course.duration}</span>
      </div>
    </article>
  );
}

function CourseSection({ courses }: { readonly courses: readonly Course[] }) {
  return (
    <section>
      <SectionTitle icon={<Music2 size={18} />} title="可选课程类型" />
      <div className="grid gap-4 md:grid-cols-2">
        {courses.map(course => <CourseCard key={course.id} course={course} />)}
      </div>
    </section>
  );
}

function RulesSection({ rules }: { readonly rules: readonly ActivityConfig['rules'][number][] }) {
  return (
    <section>
      <SectionTitle icon={<Gift size={18} />} title="拼团福利规则" />
      <div className="divide-y divide-orange-100 overflow-hidden rounded-2xl border border-orange-100 bg-[#fffaf3] shadow-sm">
        {rules.map(rule => (
          <div key={rule.target} className="grid gap-3 p-5 sm:grid-cols-[4rem_1fr] sm:items-center">
            <div className="text-3xl font-black text-orange-500">{rule.target}人</div>
            <div>
              <p className="font-black text-slate-900">{rule.target}人成团：{rule.rewards}</p>
              <p className="mt-1 flex items-center gap-2 text-sm text-slate-500">
                <Gift size={14} className="text-red-400" /> 附赠：{rule.extraRewards}
              </p>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

function ActionPanel({ price, onInvite, onRegister }: ActionPanelProps) {
  return (
    <aside className="rounded-2xl border border-orange-100 bg-[#fffaf3] p-5 shadow-sm lg:sticky lg:top-20">
      <p className="text-sm font-medium text-slate-500">组队购买后，可按成团人数解锁更多课时。</p>
      <div className="mt-5 grid gap-3 sm:grid-cols-2 lg:grid-cols-1">
        <button type="button" onClick={onInvite} className="min-h-12 rounded-full border border-orange-200 bg-orange-50 px-5 font-bold text-orange-600">
          邀请好友
        </button>
        <button type="button" onClick={onRegister} className="min-h-12 rounded-full bg-orange-500 px-5 font-bold text-white shadow-lg shadow-orange-200">
          立即报名 ¥{price}
        </button>
      </div>
    </aside>
  );
}

function MobileActionBar({ price, onInvite, onRegister }: ActionPanelProps) {
  return (
    <div className="fixed inset-x-0 bottom-0 z-50 border-t border-orange-100 bg-[#fffaf3]/95 p-3 pb-[calc(0.75rem+env(safe-area-inset-bottom))] backdrop-blur lg:hidden">
      <div className="mx-auto flex max-w-xl gap-3">
        <button type="button" onClick={onInvite} className="min-h-12 flex-1 rounded-full border border-orange-200 bg-orange-50 font-bold text-orange-600">
          邀请好友
        </button>
        <button type="button" onClick={onRegister} className="min-h-12 flex-[2] rounded-full bg-orange-500 font-bold text-white shadow-lg shadow-orange-200">
          立即报名 ¥{price}
        </button>
      </div>
    </div>
  );
}

interface ActionPanelProps {
  readonly price: number;
  readonly onInvite: () => void;
  readonly onRegister: () => void;
}

export default function ActivityPage() {
  const navigate = useNavigate();
  const config = useActivityConfig();
  const timeLeft = useCountdown(config.endTime);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const openRegister = () => setIsModalOpen(true);
  const inviteFriend = () => navigate('/team');
  const closeModal = () => setIsModalOpen(false);

  const handleRegisterSuccess = (payload: RegistrationSuccessPayload) => {
    closeModal();
    alert(`报名支付成功！订单号：${payload.orderId}`);
    navigate('/team');
  };

  return (
    <div className="min-h-screen pb-28 lg:pb-12">
      <div className="mx-auto grid w-full max-w-6xl gap-6 px-4 py-6 sm:px-6 lg:grid-cols-[minmax(0,1fr)_22rem] lg:px-8">
        <div className="space-y-8">
          <ActivityHero config={config} />
          <CampaignStats timeLeft={timeLeft} />
          <CourseSection courses={config.courses} />
          <RulesSection rules={config.rules} />
        </div>
        <div className="hidden lg:block">
          <ActionPanel price={config.price} onInvite={inviteFriend} onRegister={openRegister} />
        </div>
      </div>

      <MobileActionBar price={config.price} onInvite={inviteFriend} onRegister={openRegister} />
      <RegistrationModal isOpen={isModalOpen} price={config.price} onClose={closeModal} onSuccess={handleRegisterSuccess} />
    </div>
  );
}
