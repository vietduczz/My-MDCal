import { type ReactNode, useMemo, useState } from 'react';
import {
  Activity,
  ChevronRight,
  Droplets,
  FlaskConical,
  HeartPulse,
  Menu,
  Pill,
  PlusCircle,
  Ribbon,
  Search,
  Stethoscope,
  X,
  Zap,
} from 'lucide-react';
import { PLANNED_TOPICS_PREVIEW } from '../data/topics';
import type { ClinicalTopic, TopicIconName } from '../types/topic';
import { normalizeSearchText } from '../utils/format';
import { ThemeToggle } from './ThemeToggle';

interface AppShellProps {
  topics: ClinicalTopic[];
  activeTopicId: string;
  onSelectTopic: (topicId: string) => void;
  isDark: boolean;
  onToggleTheme: () => void;
  children: ReactNode;
}

function TopicIcon({
  name,
  className,
}: {
  name: TopicIconName;
  className?: string;
}) {
  switch (name) {
    case 'droplets':
      return <Droplets className={className} />;
    case 'zap':
      return <Zap className={className} />;
    case 'activity':
      return <Activity className={className} />;
    case 'heart-pulse':
      return <HeartPulse className={className} />;
    case 'flask':
      return <FlaskConical className={className} />;
    case 'ribbon':
      return <Ribbon className={className} />;
    case 'pill':
      return <Pill className={className} />;
    case 'stethoscope':
    default:
      return <Stethoscope className={className} />;
  }
}

function getTopicIconBadgeClasses(
  iconName: TopicIconName,
  isActive: boolean
): string {
  if (isActive) {
    switch (iconName) {
      case 'heart-pulse':
        return 'bg-rose-600 text-white shadow-xs dark:bg-rose-500 dark:text-white';
      case 'zap':
        return 'bg-indigo-600 text-white shadow-xs dark:bg-indigo-400 dark:text-slate-950';
      case 'flask':
        return 'bg-amber-600 text-white shadow-xs dark:bg-amber-400 dark:text-slate-950';
      case 'activity':
        return 'bg-emerald-600 text-white shadow-xs dark:bg-emerald-400 dark:text-slate-950';
      case 'stethoscope':
        return 'bg-purple-600 text-white shadow-xs dark:bg-purple-400 dark:text-slate-950';
      case 'ribbon':
        return 'bg-teal-600 text-white shadow-xs dark:bg-teal-400 dark:text-slate-950';
      case 'pill':
        return 'bg-orange-600 text-white shadow-xs dark:bg-orange-400 dark:text-slate-950';
      case 'droplets':
      default:
        return 'bg-sky-600 text-white shadow-xs dark:bg-sky-400 dark:text-slate-950';
    }
  }

  switch (iconName) {
    case 'heart-pulse':
      return 'bg-rose-100 text-rose-700 ring-1 ring-rose-200/80 group-hover:bg-rose-200/80 dark:bg-rose-400/20 dark:text-rose-200 dark:ring-rose-300/25';
    case 'zap':
      return 'bg-indigo-100 text-indigo-700 ring-1 ring-indigo-200/80 group-hover:bg-indigo-200/80 dark:bg-indigo-400/20 dark:text-indigo-200 dark:ring-indigo-300/25';
    case 'flask':
      return 'bg-amber-100 text-amber-700 ring-1 ring-amber-200/80 group-hover:bg-amber-200/80 dark:bg-amber-400/20 dark:text-amber-200 dark:ring-amber-300/25';
    case 'activity':
      return 'bg-emerald-100 text-emerald-700 ring-1 ring-emerald-200/80 group-hover:bg-emerald-200/80 dark:bg-emerald-400/20 dark:text-emerald-200 dark:ring-emerald-300/25';
    case 'stethoscope':
      return 'bg-purple-100 text-purple-700 ring-1 ring-purple-200/80 group-hover:bg-purple-200/80 dark:bg-purple-400/20 dark:text-purple-200 dark:ring-purple-300/25';
    case 'ribbon':
      return 'bg-teal-100 text-teal-700 ring-1 ring-teal-200/80 group-hover:bg-teal-200/80 dark:bg-teal-400/20 dark:text-teal-200 dark:ring-teal-300/25';
    case 'pill':
      return 'bg-orange-100 text-orange-700 ring-1 ring-orange-200/80 group-hover:bg-orange-200/80 dark:bg-orange-400/20 dark:text-orange-200 dark:ring-orange-300/25';
    case 'droplets':
    default:
      return 'bg-sky-100 text-sky-700 ring-1 ring-sky-200/80 group-hover:bg-sky-200/80 dark:bg-sky-400/20 dark:text-sky-200 dark:ring-sky-300/25';
  }
}

export function AppShell({
  topics,
  activeTopicId,
  onSelectTopic,
  isDark,
  onToggleTheme,
  children,
}: AppShellProps) {
  const [searchQuery, setSearchQuery] = useState('');
  const [mobileDrawerOpen, setMobileDrawerOpen] = useState(false);

  const filteredTopics = useMemo(() => {
    const q = normalizeSearchText(searchQuery);
    if (!q) return topics;
    return topics.filter((topic) => {
      const haystack = normalizeSearchText(
        [
          topic.title,
          topic.englishTitle,
          topic.specialty,
          topic.summary,
          ...topic.keywords,
        ].join(' ')
      );
      return haystack.includes(q);
    });
  }, [topics, searchQuery]);

  const activeTopic = topics.find((t) => t.id === activeTopicId) ?? topics[0];

  const handleSelect = (id: string) => {
    onSelectTopic(id);
    setMobileDrawerOpen(false);
  };

  // Soft Clinical Ice Blue in Light Mode; distinct Deep Twilight Blue in Dark Mode
  const sidebarSurfaceClasses =
    'bg-gradient-to-b from-[#dcecfc] via-[#e6f2fd] to-[#d6e8fb] text-slate-900 dark:from-[#0f1f38] dark:via-[#112542] dark:to-[#0c1a30] dark:text-white';

  const SidebarContent = (
    <div className="flex h-full flex-col">
      {/* Brand Header */}
      <div className="flex items-center justify-between gap-2 border-b border-sky-200/90 px-4 py-4 dark:border-sky-400/15">
        <div className="flex items-center gap-2.5">
          <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-sky-600 text-white shadow-sm shadow-sky-600/25 dark:bg-sky-500/25 dark:text-sky-200 dark:ring-1 dark:ring-sky-400/40">
            <Stethoscope className="h-5 w-5" />
          </div>
          <div className="min-w-0">
            <span className="block truncate text-sm font-extrabold tracking-tight text-slate-900 dark:text-white">
              MyMDCal
            </span>
            <span className="block truncate text-[11px] font-semibold text-sky-800/80 dark:text-sky-200/80">
              Sổ tay Nội khoa lâm sàng
            </span>
          </div>
        </div>
        <button
          type="button"
          onClick={() => setMobileDrawerOpen(false)}
          aria-label="Đóng danh mục"
          className="rounded-lg p-1.5 text-sky-900/70 hover:bg-sky-200/60 hover:text-slate-900 lg:hidden dark:text-sky-200/80 dark:hover:bg-white/10 dark:hover:text-white"
        >
          <X className="h-5 w-5" />
        </button>
      </div>

      {/* Quick Topic Search */}
      <div className="px-3.5 pt-3.5 pb-2.5">
        <div className="relative">
          <Search className="pointer-events-none absolute top-1/2 left-3 h-4 w-4 -translate-y-1/2 text-sky-700/60 dark:text-sky-300/70" />
          <input
            type="search"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Tìm chủ đề, SIADH, KCl, TLS..."
            aria-label="Tìm nhanh chủ đề Nội khoa"
            className="w-full rounded-xl border border-sky-200/90 bg-white/90 py-2 pr-3 pl-9 text-xs text-slate-900 placeholder:text-slate-400 shadow-2xs focus:border-sky-500 focus:bg-white focus:ring-2 focus:ring-sky-500/20 focus:outline-none dark:border-sky-400/20 dark:bg-white/10 dark:text-white dark:placeholder:text-sky-200/55 dark:focus:border-sky-400/60 dark:focus:bg-white/15"
          />
        </div>
      </div>

      {/* Topic List */}
      <div className="flex-1 overflow-y-auto px-3 py-2">
        <div className="mb-2.5 flex items-center justify-between px-1.5">
          <span className="text-[10px] font-extrabold tracking-widest text-sky-900/70 uppercase dark:text-sky-200/75">
            Chủ đề đang kích hoạt
          </span>
          <span className="num-tabular rounded-full bg-sky-600/15 px-2 py-0.5 text-[10px] font-extrabold text-sky-800 ring-1 ring-sky-500/25 dark:bg-sky-400/20 dark:text-sky-200 dark:ring-sky-300/30">
            {filteredTopics.length}
          </span>
        </div>

        <nav className="space-y-2" aria-label="Danh mục chủ đề Nội khoa">
          {filteredTopics.length > 0 ? (
            filteredTopics.map((topic) => {
              const isActive = topic.id === activeTopicId;
              return (
                <button
                  key={topic.id}
                  type="button"
                  onClick={() => handleSelect(topic.id)}
                  className={`group relative flex w-full items-start gap-2.5 overflow-hidden rounded-xl border p-2.5 text-left transition-all ${
                    isActive
                      ? 'border-sky-400 bg-white text-slate-950 shadow-md shadow-sky-900/10 ring-2 ring-sky-400/40 dark:border-sky-400/75 dark:bg-sky-500/20 dark:text-white dark:shadow-sky-950/60 dark:ring-sky-400/35'
                      : 'border-sky-200/75 bg-white/65 text-slate-800 shadow-2xs hover:border-sky-300 hover:bg-white hover:text-slate-950 dark:border-white/10 dark:bg-white/[0.05] dark:text-sky-50/90 dark:hover:border-sky-300/30 dark:hover:bg-white/[0.11] dark:hover:text-white'
                  }`}
                >
                  {/* Active Left Indicator Accent Bar */}
                  {isActive && (
                    <span
                      aria-hidden="true"
                      className="absolute inset-y-2 left-0 w-1 rounded-r-full bg-sky-600 dark:bg-sky-400"
                    />
                  )}

                  <div
                    className={`mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-lg transition ${getTopicIconBadgeClasses(
                      topic.iconName,
                      isActive
                    )}`}
                  >
                    <TopicIcon name={topic.iconName} className="h-4 w-4" />
                  </div>
                  <div className="min-w-0 flex-1">
                    <div className="flex items-center justify-between gap-1">
                      <span
                        className={`truncate text-xs font-extrabold ${
                          isActive
                            ? 'text-slate-950 dark:text-white'
                            : 'text-slate-800 dark:text-white'
                        }`}
                      >
                        {topic.title}
                      </span>
                      <ChevronRight
                        className={`h-3.5 w-3.5 shrink-0 transition-transform ${
                          isActive
                            ? 'translate-x-0.5 text-sky-700 dark:text-sky-300'
                            : 'text-sky-700/40 group-hover:translate-x-0.5 group-hover:text-sky-700 dark:text-sky-200/45 dark:group-hover:text-sky-200'
                        }`}
                      />
                    </div>
                    <span
                      className={`block truncate text-[11px] font-medium ${
                        isActive
                          ? 'text-slate-500 dark:text-sky-100/80'
                          : 'text-slate-500 dark:text-sky-100/65'
                      }`}
                    >
                      {topic.englishTitle} · {topic.specialty}
                    </span>
                  </div>
                </button>
              );
            })
          ) : (
            <div className="rounded-xl border border-dashed border-sky-300 bg-white/60 p-3 text-center text-xs text-slate-600 dark:border-white/20 dark:bg-white/5 dark:text-sky-100/80">
              Không tìm thấy chủ đề phù hợp với &ldquo;{searchQuery}&rdquo;.
            </div>
          )}
        </nav>

        {/* Extensible Future Topics Muted Placeholder */}
        <div className="mt-5">
          <span className="mb-2 block px-1.5 text-[10px] font-extrabold tracking-widest text-sky-900/60 uppercase dark:text-sky-200/60">
            Cấu trúc mở rộng
          </span>
          <button
            type="button"
            disabled
            aria-disabled="true"
            className="w-full cursor-not-allowed rounded-xl border border-dashed border-sky-300/90 bg-sky-100/50 p-3 text-left dark:border-sky-400/20 dark:bg-white/[0.04]"
          >
            <div className="flex items-center gap-2 text-xs font-semibold text-sky-950/75 dark:text-sky-100/80">
              <PlusCircle className="h-4 w-4 shrink-0 text-sky-700/70 dark:text-sky-300/70" />
              <span>Sẽ bổ sung thêm các chủ đề Nội khoa khác</span>
            </div>
            <div className="mt-2 flex flex-wrap gap-1">
              {PLANNED_TOPICS_PREVIEW.map((name) => (
                <span
                  key={name}
                  className="rounded-md bg-white/80 px-1.5 py-0.5 text-[10px] font-semibold text-slate-600 ring-1 ring-sky-200/70 dark:bg-white/10 dark:text-sky-100/75 dark:ring-0"
                >
                  {name}
                </span>
              ))}
            </div>
          </button>
        </div>
      </div>

      {/* Footer Disclaimer + Desktop Theme Toggle */}
      <div className="space-y-2.5 border-t border-sky-200/90 bg-sky-100/60 p-3.5 dark:border-sky-400/15 dark:bg-black/20">
        <div className="hidden lg:flex lg:items-center lg:justify-between">
          <span className="text-[11px] font-bold text-sky-950/75 dark:text-sky-100/80">
            Giao diện
          </span>
          <ThemeToggle
            isDark={isDark}
            onToggle={onToggleTheme}
            variant="sidebar"
          />
        </div>
        <p className="text-[10px] leading-relaxed text-sky-950/60 dark:text-sky-100/60">
          Công cụ hỗ trợ quyết định lâm sàng cá nhân. Luôn đối chiếu diễn tiến lâm sàng và xét nghiệm thực tế của người bệnh.
        </p>
      </div>
    </div>
  );

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900 dark:bg-[#0b1120] dark:text-slate-100">
      {/* MOBILE / TABLET TOP BAR (< lg) */}
      <header className="sticky top-0 z-30 flex items-center justify-between gap-2 border-b border-sky-200 bg-gradient-to-r from-[#dcecfc] to-[#eaf4fe] px-3 py-2.5 text-slate-900 shadow-2xs lg:hidden dark:border-sky-400/20 dark:from-[#0f1f38] dark:to-[#112542] dark:text-white">
        <div className="flex min-w-0 items-center gap-2">
          <button
            type="button"
            onClick={() => setMobileDrawerOpen(true)}
            aria-label="Mở menu chủ đề Nội khoa"
            className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-xl border border-sky-300/80 bg-white/90 text-sky-900 hover:bg-white dark:border-sky-400/25 dark:bg-white/10 dark:text-white dark:hover:bg-white/15"
          >
            <Menu className="h-5 w-5" />
          </button>
          <div className="min-w-0">
            <span className="block truncate text-[11px] font-extrabold text-sky-700 dark:text-sky-300">
              MyMDCal
            </span>
            <span className="block truncate text-xs font-bold text-slate-900 dark:text-white">
              {activeTopic?.title ?? 'Nội khoa'}
            </span>
          </div>
        </div>

        <div className="flex shrink-0 items-center gap-1.5">
          <div
            aria-label="Chính chủ ứng dụng: BSNT. Hồ Đức Việt"
            className="inline-flex items-center gap-1.5 rounded-lg border border-slate-700/80 bg-slate-900 px-2 py-1 text-[10.5px] leading-none whitespace-nowrap text-slate-50 shadow-xs dark:border-teal-400/35 dark:bg-slate-800/95"
          >
            <Stethoscope className="h-3 w-3 shrink-0 text-teal-400" />
            <span>
              <span className="font-bold text-teal-300">BSNT.</span>{' '}
              <span className="font-semibold tracking-tight text-white">
                Hồ Đức Việt
              </span>
            </span>
          </div>
          <ThemeToggle
            isDark={isDark}
            onToggle={onToggleTheme}
            compact
            variant="sidebar"
          />
        </div>
      </header>

      {/* MOBILE DRAWER OVERLAY */}
      {mobileDrawerOpen && (
        <div className="fixed inset-0 z-50 lg:hidden" role="dialog" aria-modal="true">
          <div
            className="fixed inset-0 bg-slate-950/55 backdrop-blur-xs"
            onClick={() => setMobileDrawerOpen(false)}
          />
          <aside
            className={`fixed inset-y-0 left-0 w-80 max-w-[85vw] shadow-2xl ${sidebarSurfaceClasses}`}
          >
            {SidebarContent}
          </aside>
        </div>
      )}

      {/* MAIN DESKTOP SHELL */}
      <div className="flex min-h-screen w-full">
        {/* Persistent Desktop Sidebar — Soft Clinical Ice Blue */}
        <aside
          className={`hidden lg:sticky lg:top-0 lg:block lg:h-screen lg:w-72 lg:shrink-0 lg:border-r lg:border-sky-200/90 lg:shadow-md lg:shadow-sky-900/5 dark:lg:border-sky-400/20 dark:lg:shadow-black/30 ${sidebarSurfaceClasses}`}
        >
          {SidebarContent}
        </aside>

        {/* Main Content Canvas */}
        <main className="min-w-0 flex-1 px-3 py-4 sm:px-5 sm:py-5 lg:px-8 lg:py-5">
          <div className="mx-auto max-w-6xl">
            {/* Refined Doctor Nameplate Badge — Top-Right Corner (Desktop) */}
            <div className="mb-2.5 hidden lg:flex lg:items-center lg:justify-end">
              <div
                aria-label="Chính chủ ứng dụng: BSNT. Hồ Đức Việt"
                className="inline-flex items-center gap-2 rounded-lg border border-slate-700/80 bg-slate-900 px-3 py-1.5 text-xs text-slate-50 shadow-xs dark:border-teal-400/35 dark:bg-slate-800/95"
              >
                <span className="flex h-5 w-5 shrink-0 items-center justify-center rounded-md bg-teal-500/15 text-teal-400 ring-1 ring-teal-400/30">
                  <Stethoscope className="h-3.5 w-3.5" />
                </span>
                <span className="tracking-wide">
                  <span className="font-bold text-teal-300">BSNT.</span>{' '}
                  <span className="font-semibold text-white">Hồ Đức Việt</span>
                </span>
              </div>
            </div>
            {children}
          </div>
        </main>
      </div>
    </div>
  );
}
