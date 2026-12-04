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

  const SidebarContent = (
    <div className="flex h-full flex-col">
      {/* Brand Header */}
      <div className="flex items-center justify-between gap-2 border-b border-slate-200 px-4 py-4 dark:border-slate-800">
        <div className="flex items-center gap-2.5">
          <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-teal-700 text-white shadow-xs dark:bg-teal-500 dark:text-slate-950">
            <Stethoscope className="h-5 w-5" />
          </div>
          <div className="min-w-0">
            <span className="block truncate text-sm font-extrabold tracking-tight text-slate-900 dark:text-slate-50">
              MyMDCal
            </span>
            <span className="block truncate text-[11px] font-medium text-slate-500 dark:text-slate-400">
              Tra cứu Nội khoa lâm sàng
            </span>
          </div>
        </div>
        <button
          type="button"
          onClick={() => setMobileDrawerOpen(false)}
          aria-label="Đóng danh mục"
          className="rounded-lg p-1.5 text-slate-500 hover:bg-slate-100 lg:hidden dark:text-slate-400 dark:hover:bg-slate-800"
        >
          <X className="h-5 w-5" />
        </button>
      </div>

      {/* Quick Topic Search */}
      <div className="px-3.5 pt-3.5 pb-2">
        <div className="relative">
          <Search className="pointer-events-none absolute top-1/2 left-3 h-4 w-4 -translate-y-1/2 text-slate-400" />
          <input
            type="search"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Tìm chủ đề, SIADH, NaCl..."
            aria-label="Tìm nhanh chủ đề Nội khoa"
            className="w-full rounded-xl border border-slate-200 bg-slate-50 py-2 pr-3 pl-9 text-xs text-slate-900 placeholder:text-slate-400 focus:border-teal-500 focus:bg-white focus:ring-2 focus:ring-teal-500/20 focus:outline-none dark:border-slate-700 dark:bg-slate-900 dark:text-slate-100 dark:focus:bg-slate-950"
          />
        </div>
      </div>

      {/* Topic List */}
      <div className="flex-1 overflow-y-auto px-3 py-2">
        <div className="mb-2 flex items-center justify-between px-1.5">
          <span className="text-[10px] font-bold tracking-wider text-slate-400 uppercase dark:text-slate-500">
            Chủ đề đang kích hoạt
          </span>
          <span className="num-tabular rounded-full bg-teal-100 px-1.5 py-0.5 text-[10px] font-bold text-teal-800 dark:bg-teal-950 dark:text-teal-300">
            {filteredTopics.length}
          </span>
        </div>

        <nav className="space-y-1.5" aria-label="Danh mục chủ đề Nội khoa">
          {filteredTopics.length > 0 ? (
            filteredTopics.map((topic) => {
              const isActive = topic.id === activeTopicId;
              return (
                <button
                  key={topic.id}
                  type="button"
                  onClick={() => handleSelect(topic.id)}
                  className={`group flex w-full items-start gap-2.5 rounded-xl border p-2.5 text-left transition ${
                    isActive
                      ? 'border-teal-600/30 bg-teal-50/90 text-teal-950 shadow-2xs dark:border-teal-500/40 dark:bg-teal-950/50 dark:text-teal-50'
                      : 'border-transparent text-slate-700 hover:bg-slate-100 dark:text-slate-300 dark:hover:bg-slate-800/70'
                  }`}
                >
                  <div
                    className={`mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-lg ${
                      isActive
                        ? 'bg-teal-700 text-white dark:bg-teal-500 dark:text-slate-950'
                        : 'bg-slate-100 text-slate-500 group-hover:bg-white dark:bg-slate-800 dark:text-slate-400'
                    }`}
                  >
                    <TopicIcon name={topic.iconName} className="h-4 w-4" />
                  </div>
                  <div className="min-w-0 flex-1">
                    <div className="flex items-center justify-between gap-1">
                      <span className="truncate text-xs font-bold">{topic.title}</span>
                      <ChevronRight
                        className={`h-3.5 w-3.5 shrink-0 transition ${
                          isActive
                            ? 'text-teal-700 dark:text-teal-400'
                            : 'text-slate-300 group-hover:text-slate-500 dark:text-slate-600'
                        }`}
                      />
                    </div>
                    <span className="block truncate text-[11px] text-slate-500 dark:text-slate-400">
                      {topic.englishTitle} · {topic.specialty}
                    </span>
                  </div>
                </button>
              );
            })
          ) : (
            <div className="rounded-xl border border-dashed border-slate-200 p-3 text-center text-xs text-slate-500 dark:border-slate-800 dark:text-slate-400">
              Không tìm thấy chủ đề phù hợp với &ldquo;{searchQuery}&rdquo;.
            </div>
          )}
        </nav>

        {/* Extensible Future Topics Muted Placeholder */}
        <div className="mt-5">
          <span className="mb-2 block px-1.5 text-[10px] font-bold tracking-wider text-slate-400 uppercase dark:text-slate-500">
            Cấu trúc mở rộng
          </span>
          <button
            type="button"
            disabled
            aria-disabled="true"
            className="w-full cursor-not-allowed rounded-xl border border-dashed border-slate-200 bg-slate-50/70 p-3 text-left opacity-75 dark:border-slate-800 dark:bg-slate-900/40"
          >
            <div className="flex items-center gap-2 text-xs font-semibold text-slate-500 dark:text-slate-400">
              <PlusCircle className="h-4 w-4 shrink-0 text-slate-400 dark:text-slate-500" />
              <span>Sẽ bổ sung thêm các chủ đề Nội khoa khác</span>
            </div>
            <div className="mt-2 flex flex-wrap gap-1">
              {PLANNED_TOPICS_PREVIEW.map((name) => (
                <span
                  key={name}
                  className="rounded-md bg-slate-200/70 px-1.5 py-0.5 text-[10px] font-medium text-slate-500 dark:bg-slate-800 dark:text-slate-400"
                >
                  {name}
                </span>
              ))}
            </div>
          </button>
        </div>
      </div>

      {/* Footer Disclaimer + Desktop Theme Toggle */}
      <div className="space-y-2.5 border-t border-slate-200 p-3.5 dark:border-slate-800">
        <div className="hidden lg:flex lg:items-center lg:justify-between">
          <span className="text-[11px] font-medium text-slate-500 dark:text-slate-400">
            Giao diện
          </span>
          <ThemeToggle isDark={isDark} onToggle={onToggleTheme} />
        </div>
        <p className="text-[10px] leading-relaxed text-slate-400 dark:text-slate-500">
          Công cụ hỗ trợ quyết định lâm sàng cá nhân. Luôn đối chiếu diễn tiến lâm sàng và xét nghiệm thực tế của người bệnh.
        </p>
      </div>
    </div>
  );

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900 dark:bg-[#0b1120] dark:text-slate-100">
      {/* MOBILE / TABLET TOP BAR (< lg) */}
      <header className="sticky top-0 z-30 flex items-center justify-between gap-2 border-b border-slate-200 bg-white/95 px-3 py-2.5 backdrop-blur-md lg:hidden dark:border-slate-800 dark:bg-[#0f172a]/95">
        <div className="flex min-w-0 items-center gap-2">
          <button
            type="button"
            onClick={() => setMobileDrawerOpen(true)}
            aria-label="Mở menu chủ đề Nội khoa"
            className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-xl border border-slate-200 bg-white text-slate-700 hover:bg-slate-50 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200"
          >
            <Menu className="h-5 w-5" />
          </button>
          <div className="min-w-0">
            <span className="block truncate text-xs font-extrabold text-teal-700 dark:text-teal-400">
              MyMDCal
            </span>
            <span className="block truncate text-xs font-bold text-slate-900 dark:text-slate-100">
              {activeTopic?.title ?? 'Nội khoa'}
            </span>
          </div>
        </div>

        <ThemeToggle isDark={isDark} onToggle={onToggleTheme} compact />
      </header>

      {/* MOBILE DRAWER OVERLAY */}
      {mobileDrawerOpen && (
        <div className="fixed inset-0 z-50 lg:hidden" role="dialog" aria-modal="true">
          <div
            className="fixed inset-0 bg-slate-950/60 backdrop-blur-xs"
            onClick={() => setMobileDrawerOpen(false)}
          />
          <aside className="fixed inset-y-0 left-0 w-80 max-w-[85vw] bg-white shadow-2xl dark:bg-[#0f172a]">
            {SidebarContent}
          </aside>
        </div>
      )}

      {/* MAIN DESKTOP SHELL */}
      <div className="mx-auto flex max-w-[1440px]">
        {/* Persistent Desktop Sidebar */}
        <aside className="hidden lg:sticky lg:top-0 lg:block lg:h-screen lg:w-72 lg:shrink-0 lg:border-r lg:border-slate-200 lg:bg-white dark:lg:border-slate-800 dark:lg:bg-[#0f172a]">
          {SidebarContent}
        </aside>

        {/* Main Content Canvas */}
        <main className="min-w-0 flex-1 px-3 py-4 sm:px-5 sm:py-5 lg:px-7 lg:py-6">
          <div className="mx-auto max-w-6xl">{children}</div>
        </main>
      </div>
    </div>
  );
}
