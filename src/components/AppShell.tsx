import { type ReactNode, useMemo, useState } from 'react';
import {
  Activity,
  ChevronRight,
  Droplets,
  FlaskConical,
  HeartPulse,
  Menu,
  PlusCircle,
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
      case 'droplets':
      default:
        return 'bg-teal-700 text-white shadow-xs dark:bg-teal-400 dark:text-slate-950';
    }
  }

  switch (iconName) {
    case 'heart-pulse':
      return 'bg-rose-400/20 text-rose-200 ring-1 ring-rose-300/25 group-hover:bg-rose-400/30';
    case 'zap':
      return 'bg-indigo-400/20 text-indigo-200 ring-1 ring-indigo-300/25 group-hover:bg-indigo-400/30';
    case 'flask':
      return 'bg-amber-400/20 text-amber-200 ring-1 ring-amber-300/25 group-hover:bg-amber-400/30';
    case 'droplets':
    default:
      return 'bg-sky-400/20 text-sky-200 ring-1 ring-sky-300/25 group-hover:bg-sky-400/30';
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

  const sidebarSurfaceClasses =
    'bg-gradient-to-b from-[#0b3b3e] via-[#0b2f38] to-[#09202b] text-white dark:from-[#0f2b36] dark:via-[#0b212c] dark:to-[#081720]';

  const SidebarContent = (
    <div className="flex h-full flex-col">
      {/* Brand Header */}
      <div className="flex items-center justify-between gap-2 border-b border-white/10 px-4 py-4">
        <div className="flex items-center gap-2.5">
          <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-teal-400/20 text-teal-200 shadow-inner ring-1 ring-teal-300/35">
            <Stethoscope className="h-5 w-5" />
          </div>
          <div className="min-w-0">
            <span className="block truncate text-sm font-extrabold tracking-tight text-white">
              MyMDCal
            </span>
            <span className="block truncate text-[11px] font-medium text-teal-200/80">
              Sổ tay Nội khoa lâm sàng
            </span>
          </div>
        </div>
        <button
          type="button"
          onClick={() => setMobileDrawerOpen(false)}
          aria-label="Đóng danh mục"
          className="rounded-lg p-1.5 text-teal-100/80 hover:bg-white/10 hover:text-white lg:hidden"
        >
          <X className="h-5 w-5" />
        </button>
      </div>

      {/* Quick Topic Search */}
      <div className="px-3.5 pt-3.5 pb-2.5">
        <div className="relative">
          <Search className="pointer-events-none absolute top-1/2 left-3 h-4 w-4 -translate-y-1/2 text-teal-200/70" />
          <input
            type="search"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Tìm chủ đề, SIADH, KCl, TLS..."
            aria-label="Tìm nhanh chủ đề Nội khoa"
            className="w-full rounded-xl border border-white/15 bg-white/10 py-2 pr-3 pl-9 text-xs text-white placeholder:text-teal-100/55 focus:border-teal-300/70 focus:bg-white/15 focus:ring-2 focus:ring-teal-300/25 focus:outline-none"
          />
        </div>
      </div>

      {/* Topic List */}
      <div className="flex-1 overflow-y-auto px-3 py-2">
        <div className="mb-2.5 flex items-center justify-between px-1.5">
          <span className="text-[10px] font-bold tracking-widest text-teal-200/75 uppercase">
            Chủ đề đang kích hoạt
          </span>
          <span className="num-tabular rounded-full bg-teal-400/20 px-2 py-0.5 text-[10px] font-extrabold text-teal-200 ring-1 ring-teal-300/30">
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
                      ? 'border-white bg-white text-slate-900 shadow-lg shadow-black/25 ring-2 ring-teal-300/60 dark:border-teal-400/70 dark:bg-teal-500/20 dark:text-white dark:shadow-teal-950/70 dark:ring-teal-400/35'
                      : 'border-white/8 bg-white/[0.04] text-teal-50/90 hover:border-white/20 hover:bg-white/[0.11] hover:text-white'
                  }`}
                >
                  {/* Active Left Indicator Accent Bar */}
                  {isActive && (
                    <span
                      aria-hidden="true"
                      className="absolute inset-y-2 left-0 w-1 rounded-r-full bg-teal-600 dark:bg-teal-300"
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
                            ? 'text-slate-900 dark:text-white'
                            : 'text-white'
                        }`}
                      >
                        {topic.title}
                      </span>
                      <ChevronRight
                        className={`h-3.5 w-3.5 shrink-0 transition-transform ${
                          isActive
                            ? 'translate-x-0.5 text-teal-700 dark:text-teal-300'
                            : 'text-teal-200/45 group-hover:translate-x-0.5 group-hover:text-teal-200'
                        }`}
                      />
                    </div>
                    <span
                      className={`block truncate text-[11px] font-medium ${
                        isActive
                          ? 'text-slate-500 dark:text-teal-100/80'
                          : 'text-teal-100/65'
                      }`}
                    >
                      {topic.englishTitle} · {topic.specialty}
                    </span>
                  </div>
                </button>
              );
            })
          ) : (
            <div className="rounded-xl border border-dashed border-white/20 bg-white/5 p-3 text-center text-xs text-teal-100/80">
              Không tìm thấy chủ đề phù hợp với &ldquo;{searchQuery}&rdquo;.
            </div>
          )}
        </nav>

        {/* Extensible Future Topics Muted Placeholder */}
        <div className="mt-5">
          <span className="mb-2 block px-1.5 text-[10px] font-bold tracking-widest text-teal-200/60 uppercase">
            Cấu trúc mở rộng
          </span>
          <button
            type="button"
            disabled
            aria-disabled="true"
            className="w-full cursor-not-allowed rounded-xl border border-dashed border-white/15 bg-white/[0.04] p-3 text-left"
          >
            <div className="flex items-center gap-2 text-xs font-semibold text-teal-100/80">
              <PlusCircle className="h-4 w-4 shrink-0 text-teal-300/70" />
              <span>Sẽ bổ sung thêm các chủ đề Nội khoa khác</span>
            </div>
            <div className="mt-2 flex flex-wrap gap-1">
              {PLANNED_TOPICS_PREVIEW.map((name) => (
                <span
                  key={name}
                  className="rounded-md bg-white/10 px-1.5 py-0.5 text-[10px] font-medium text-teal-100/75"
                >
                  {name}
                </span>
              ))}
            </div>
          </button>
        </div>
      </div>

      {/* Footer Disclaimer + Desktop Theme Toggle */}
      <div className="space-y-2.5 border-t border-white/10 bg-black/15 p-3.5">
        <div className="hidden lg:flex lg:items-center lg:justify-between">
          <span className="text-[11px] font-semibold text-teal-100/80">
            Giao diện
          </span>
          <ThemeToggle
            isDark={isDark}
            onToggle={onToggleTheme}
            variant="sidebar"
          />
        </div>
        <p className="text-[10px] leading-relaxed text-teal-100/60">
          Công cụ hỗ trợ quyết định lâm sàng cá nhân. Luôn đối chiếu diễn tiến lâm sàng và xét nghiệm thực tế của người bệnh.
        </p>
      </div>
    </div>
  );

  return (
    <div className="min-h-screen bg-slate-100/80 text-slate-900 dark:bg-[#0b1120] dark:text-slate-100">
      {/* MOBILE / TABLET TOP BAR (< lg) */}
      <header className="sticky top-0 z-30 flex items-center justify-between gap-2 border-b border-teal-900/20 bg-gradient-to-r from-[#0b3b3e] to-[#0b2933] px-3 py-2.5 text-white shadow-sm lg:hidden dark:border-teal-500/20 dark:from-[#0f2b36] dark:to-[#091c26]">
        <div className="flex min-w-0 items-center gap-2">
          <button
            type="button"
            onClick={() => setMobileDrawerOpen(true)}
            aria-label="Mở menu chủ đề Nội khoa"
            className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-xl border border-white/20 bg-white/10 text-white hover:bg-white/15"
          >
            <Menu className="h-5 w-5" />
          </button>
          <div className="min-w-0">
            <span className="block truncate text-[11px] font-extrabold text-teal-300">
              MyMDCal
            </span>
            <span className="block truncate text-xs font-bold text-white">
              {activeTopic?.title ?? 'Nội khoa'}
            </span>
          </div>
        </div>

        <ThemeToggle
          isDark={isDark}
          onToggle={onToggleTheme}
          compact
          variant="sidebar"
        />
      </header>

      {/* MOBILE DRAWER OVERLAY */}
      {mobileDrawerOpen && (
        <div className="fixed inset-0 z-50 lg:hidden" role="dialog" aria-modal="true">
          <div
            className="fixed inset-0 bg-slate-950/65 backdrop-blur-xs"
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
        {/* Persistent Desktop Sidebar — Prominent Clinical Teal-Navy Rail */}
        <aside
          className={`hidden lg:sticky lg:top-0 lg:block lg:h-screen lg:w-72 lg:shrink-0 lg:border-r lg:border-teal-900/40 lg:shadow-xl lg:shadow-slate-900/10 dark:lg:border-teal-500/25 ${sidebarSurfaceClasses}`}
        >
          {SidebarContent}
        </aside>

        {/* Main Content Canvas */}
        <main className="min-w-0 flex-1 px-3 py-4 sm:px-5 sm:py-5 lg:px-8 lg:py-6">
          <div className="mx-auto max-w-6xl">{children}</div>
        </main>
      </div>
    </div>
  );
}
