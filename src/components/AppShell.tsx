import { type ReactNode, useMemo, useState } from 'react';
import {
  Activity,
  BookOpen,
  ChevronRight,
  Droplets,
  FlaskConical,
  HeartPulse,
  Menu,
  Pill,
  PlusCircle,
  Radiation,
  Ribbon,
  Search,
  Stethoscope,
  Syringe,
  Wind,
  X,
  Zap,
} from 'lucide-react';
import { APP_BRAND, APP_NAME, getModeConfig } from '../data/topics';
import type {
  ClinicalModeConfig,
  ClinicalModeId,
  ClinicalTopic,
  TopicIconName,
} from '../types/topic';
import { normalizeSearchText } from '../utils/format';
import { ThemeToggle } from './ThemeToggle';

interface AppShellProps {
  modes: ClinicalModeConfig[];
  activeModeId: ClinicalModeId;
  onSelectMode: (modeId: ClinicalModeId) => void;
  topics: ClinicalTopic[];
  activeTopicId: string | null;
  onSelectTopic: (topicId: string) => void;
  isDark: boolean;
  onToggleTheme: () => void;
  children: ReactNode;
}

function ModeIcon({
  modeId,
  className,
}: {
  modeId: ClinicalModeId;
  className?: string;
}) {
  switch (modeId) {
    case 'overview':
      return <BookOpen className={className} />;
    case 'radiotherapy':
      return <Radiation className={className} />;
    case 'chemotherapy':
      return <Syringe className={className} />;
    case 'internal-medicine':
    default:
      return <Stethoscope className={className} />;
  }
}

function getModeTabActiveClasses(modeId: ClinicalModeId): string {
  switch (modeId) {
    case 'overview':
      return 'bg-emerald-600 text-white shadow-xs shadow-emerald-600/25 dark:bg-emerald-400 dark:text-slate-950';
    case 'radiotherapy':
      return 'bg-amber-600 text-white shadow-xs shadow-amber-600/25 dark:bg-amber-400 dark:text-slate-950';
    case 'chemotherapy':
      return 'bg-violet-600 text-white shadow-xs shadow-violet-600/25 dark:bg-violet-500 dark:text-white';
    case 'internal-medicine':
    default:
      return 'bg-sky-600 text-white shadow-xs shadow-sky-600/25 dark:bg-sky-500 dark:text-slate-950';
  }
}

function getModeCountBadgeClasses(
  modeId: ClinicalModeId,
  isActive: boolean
): string {
  if (isActive) {
    switch (modeId) {
      case 'overview':
        return 'bg-white/25 text-white dark:bg-slate-950/20 dark:text-slate-950';
      case 'radiotherapy':
        return 'bg-white/25 text-white dark:bg-slate-950/20 dark:text-slate-950';
      case 'chemotherapy':
        return 'bg-white/25 text-white dark:bg-white/20 dark:text-white';
      case 'internal-medicine':
      default:
        return 'bg-white/25 text-white dark:bg-slate-950/20 dark:text-slate-950';
    }
  }
  return 'bg-slate-200/80 text-slate-600 dark:bg-slate-800 dark:text-slate-300';
}

function getModeSidebarHeaderBadgeClasses(modeId: ClinicalModeId): string {
  switch (modeId) {
    case 'overview':
      return 'bg-emerald-500/15 text-emerald-800 ring-1 ring-emerald-500/30 dark:bg-emerald-400/20 dark:text-emerald-200 dark:ring-emerald-300/30';
    case 'radiotherapy':
      return 'bg-amber-500/15 text-amber-800 ring-1 ring-amber-500/30 dark:bg-amber-400/20 dark:text-amber-200 dark:ring-amber-300/30';
    case 'chemotherapy':
      return 'bg-violet-500/15 text-violet-800 ring-1 ring-violet-500/30 dark:bg-violet-400/20 dark:text-violet-200 dark:ring-violet-300/30';
    case 'internal-medicine':
    default:
      return 'bg-sky-600/15 text-sky-800 ring-1 ring-sky-500/25 dark:bg-sky-400/20 dark:text-sky-200 dark:ring-sky-300/30';
  }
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
    case 'pink-ribbon':
      return <Ribbon className={className} />;
    case 'pill':
      return <Pill className={className} />;
    case 'radiation':
      return <Radiation className={className} />;
    case 'syringe':
      return <Syringe className={className} />;
    case 'book-open':
      return <BookOpen className={className} />;
    case 'wind':
      return <Wind className={className} />;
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
      case 'pink-ribbon':
        return 'bg-rose-600 text-white shadow-xs dark:bg-rose-500 dark:text-white';
      case 'zap':
        return 'bg-indigo-600 text-white shadow-xs dark:bg-indigo-400 dark:text-slate-950';
      case 'flask':
        return 'bg-amber-600 text-white shadow-xs dark:bg-amber-400 dark:text-slate-950';
      case 'radiation':
        return 'bg-amber-600 text-white shadow-xs dark:bg-amber-400 dark:text-slate-950';
      case 'activity':
      case 'book-open':
      case 'wind':
        return 'bg-emerald-600 text-white shadow-xs dark:bg-emerald-400 dark:text-slate-950';
      case 'stethoscope':
        return 'bg-purple-600 text-white shadow-xs dark:bg-purple-400 dark:text-slate-950';
      case 'syringe':
        return 'bg-violet-600 text-white shadow-xs dark:bg-violet-400 dark:text-slate-950';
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
    case 'pink-ribbon':
      return 'bg-rose-100 text-rose-700 ring-1 ring-rose-200/80 group-hover:bg-rose-200/80 dark:bg-rose-400/20 dark:text-rose-200 dark:ring-rose-300/25';
    case 'zap':
      return 'bg-indigo-100 text-indigo-700 ring-1 ring-indigo-200/80 group-hover:bg-indigo-200/80 dark:bg-indigo-400/20 dark:text-indigo-200 dark:ring-indigo-300/25';
    case 'flask':
    case 'radiation':
      return 'bg-amber-100 text-amber-700 ring-1 ring-amber-200/80 group-hover:bg-amber-200/80 dark:bg-amber-400/20 dark:text-amber-200 dark:ring-amber-300/25';
    case 'activity':
    case 'book-open':
    case 'wind':
      return 'bg-emerald-100 text-emerald-700 ring-1 ring-emerald-200/80 group-hover:bg-emerald-200/80 dark:bg-emerald-400/20 dark:text-emerald-200 dark:ring-emerald-300/25';
    case 'stethoscope':
      return 'bg-purple-100 text-purple-700 ring-1 ring-purple-200/80 group-hover:bg-purple-200/80 dark:bg-purple-400/20 dark:text-purple-200 dark:ring-purple-300/25';
    case 'syringe':
      return 'bg-violet-100 text-violet-700 ring-1 ring-violet-200/80 group-hover:bg-violet-200/80 dark:bg-violet-400/20 dark:text-violet-200 dark:ring-violet-300/25';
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
  modes,
  activeModeId,
  onSelectMode,
  topics,
  activeTopicId,
  onSelectTopic,
  isDark,
  onToggleTheme,
  children,
}: AppShellProps) {
  const [searchQuery, setSearchQuery] = useState('');
  const [mobileDrawerOpen, setMobileDrawerOpen] = useState(false);

  const activeModeConfig = useMemo(
    () => getModeConfig(activeModeId),
    [activeModeId]
  );

  const topicCountByMode = useMemo(() => {
    const counts: Record<ClinicalModeId, number> = {
      overview: 0,
      'internal-medicine': 0,
      radiotherapy: 0,
      chemotherapy: 0,
    };
    for (const topic of topics) {
      if (topic.status === 'active') {
        counts[topic.mode] = (counts[topic.mode] ?? 0) + 1;
      }
    }
    return counts;
  }, [topics]);

  const normalizedQuery = useMemo(
    () => normalizeSearchText(searchQuery),
    [searchQuery]
  );

  const matchesSearch = (topic: ClinicalTopic, q: string) => {
    if (!q) return true;
    const modeLabel = getModeConfig(topic.mode).label;
    const haystack = normalizeSearchText(
      [
        topic.title,
        topic.englishTitle,
        topic.specialty,
        modeLabel,
        topic.summary,
        ...topic.keywords,
      ].join(' ')
    );
    return haystack.includes(q);
  };

  const filteredModeTopics = useMemo(
    () =>
      topics.filter(
        (topic) =>
          topic.mode === activeModeId && matchesSearch(topic, normalizedQuery)
      ),
    [topics, activeModeId, normalizedQuery]
  );

  const filteredOtherModeTopics = useMemo(() => {
    if (!normalizedQuery) return [];
    return topics.filter(
      (topic) =>
        topic.mode !== activeModeId && matchesSearch(topic, normalizedQuery)
    );
  }, [topics, activeModeId, normalizedQuery]);

  const activeTopic = activeTopicId
    ? topics.find((t) => t.id === activeTopicId)
    : undefined;

  const handleSelect = (id: string) => {
    onSelectTopic(id);
    setMobileDrawerOpen(false);
  };

  const handleModeSwitch = (modeId: ClinicalModeId) => {
    onSelectMode(modeId);
    setSearchQuery('');
  };

  // Soft Clinical Ice Blue in Light Mode; distinct Deep Twilight Blue in Dark Mode
  const sidebarSurfaceClasses =
    'bg-gradient-to-b from-[#dcecfc] via-[#e6f2fd] to-[#d6e8fb] text-slate-900 dark:from-[#0f1f38] dark:via-[#112542] dark:to-[#0c1a30] dark:text-white';

  const renderTopicButton = (topic: ClinicalTopic, showModeBadge = false) => {
    const isActive = topic.id === activeTopicId;
    const topicMode = getModeConfig(topic.mode);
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
            {showModeBadge
              ? `${topicMode.label} · ${topic.englishTitle}`
              : `${topic.englishTitle} · ${topic.specialty}`}
          </span>
        </div>
      </button>
    );
  };

  const SidebarContent = (
    <div className="flex h-full flex-col">
      {/* Brand Header */}
      <div className="flex items-center justify-between gap-2 border-b border-sky-200/90 px-4 py-4 dark:border-sky-400/15">
        <div className="flex min-w-0 items-center gap-2.5">
          <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-sky-600 text-white shadow-sm shadow-sky-600/25 dark:bg-sky-500/25 dark:text-sky-200 dark:ring-1 dark:ring-sky-400/40">
            <Ribbon className="h-5 w-5" />
          </div>
          <div className="min-w-0">
            <span className="block truncate text-sm font-extrabold tracking-tight text-slate-900 dark:text-white">
              {APP_BRAND}
            </span>
            <span className="block truncate text-[11px] font-semibold text-sky-800/80 dark:text-sky-200/80">
              {APP_NAME}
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

      {/* Mobile Drawer Quick Mode Switcher (< lg only) */}
      <div className="border-b border-sky-200/80 px-3.5 py-2.5 lg:hidden dark:border-sky-400/15">
        <div
          role="tablist"
          aria-label="Chọn chế độ chuyên khoa"
          className="grid grid-cols-2 gap-1.5 rounded-xl bg-white/75 p-1 ring-1 ring-sky-200/80 dark:bg-slate-900/50 dark:ring-sky-400/20"
        >
          {modes.map((mode) => {
            const isModeActive = mode.id === activeModeId;
            return (
              <button
                key={mode.id}
                type="button"
                role="tab"
                aria-selected={isModeActive}
                onClick={() => handleModeSwitch(mode.id)}
                className={`inline-flex items-center justify-center gap-1 rounded-lg px-2 py-1.5 text-[11px] font-bold transition ${
                  isModeActive
                    ? getModeTabActiveClasses(mode.id)
                    : 'text-slate-700 hover:bg-sky-100/70 dark:text-sky-100/80 dark:hover:bg-white/10'
                }`}
              >
                <ModeIcon modeId={mode.id} className="h-3.5 w-3.5 shrink-0" />
                <span className="truncate">{mode.label}</span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Quick Topic Search */}
      <div className="px-3.5 pt-3.5 pb-2.5">
        <div className="relative">
          <Search className="pointer-events-none absolute top-1/2 left-3 h-4 w-4 -translate-y-1/2 text-sky-700/60 dark:text-sky-300/70" />
          <input
            type="search"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder={activeModeConfig.searchPlaceholder}
            aria-label={`Tìm nhanh chủ đề ${activeModeConfig.label}`}
            className="w-full rounded-xl border border-sky-200/90 bg-white/90 py-2 pr-3 pl-9 text-xs text-slate-900 placeholder:text-slate-400 shadow-2xs focus:border-sky-500 focus:bg-white focus:ring-2 focus:ring-sky-500/20 focus:outline-none dark:border-sky-400/20 dark:bg-white/10 dark:text-white dark:placeholder:text-sky-200/55 dark:focus:border-sky-400/60 dark:focus:bg-white/15"
          />
        </div>
      </div>

      {/* Topic List */}
      <div className="flex-1 overflow-y-auto px-3 py-2">
        <div className="mb-2.5 flex items-center justify-between px-1.5">
          <span className="inline-flex items-center gap-1.5 text-[10px] font-extrabold tracking-widest text-sky-900/75 uppercase dark:text-sky-200/80">
            <ModeIcon modeId={activeModeId} className="h-3.5 w-3.5" />
            Chuyên đề {activeModeConfig.label}
          </span>
          <span
            className={`num-tabular rounded-full px-2 py-0.5 text-[10px] font-extrabold ${getModeSidebarHeaderBadgeClasses(
              activeModeId
            )}`}
          >
            {filteredModeTopics.length}
          </span>
        </div>

        <nav
          className="space-y-2"
          aria-label={`Danh mục chuyên đề ${activeModeConfig.label}`}
        >
          {filteredModeTopics.length > 0 ? (
            filteredModeTopics.map((topic) => renderTopicButton(topic, false))
          ) : normalizedQuery ? (
            filteredOtherModeTopics.length === 0 ? (
              <div className="rounded-xl border border-dashed border-sky-300 bg-white/60 p-3 text-center text-xs text-slate-600 dark:border-white/20 dark:bg-white/5 dark:text-sky-100/80">
                Không tìm thấy chuyên đề phù hợp với &ldquo;{searchQuery}&rdquo;.
              </div>
            ) : (
              <div className="rounded-xl border border-dashed border-sky-300/80 bg-white/50 p-2.5 text-center text-[11px] text-slate-600 dark:border-white/15 dark:bg-white/5 dark:text-sky-100/75">
                Không có trong chế độ {activeModeConfig.label}.
              </div>
            )
          ) : (
            <div className="rounded-xl border border-dashed border-sky-300/90 bg-white/65 p-3.5 text-center text-xs text-slate-600 dark:border-sky-400/20 dark:bg-white/[0.04] dark:text-sky-100/75">
              Chưa có chuyên đề kích hoạt trong chế độ{' '}
              <strong className="text-slate-900 dark:text-white">
                {activeModeConfig.label}
              </strong>
              .
            </div>
          )}
        </nav>

        {/* Cross-mode search matches */}
        {filteredOtherModeTopics.length > 0 && (
          <div className="mt-4">
            <div className="mb-2 flex items-center justify-between px-1.5">
              <span className="text-[10px] font-extrabold tracking-widest text-sky-900/65 uppercase dark:text-sky-200/70">
                Tìm thấy ở chế độ khác
              </span>
              <span className="num-tabular rounded-full bg-slate-200/80 px-2 py-0.5 text-[10px] font-bold text-slate-700 dark:bg-white/15 dark:text-sky-100">
                {filteredOtherModeTopics.length}
              </span>
            </div>
            <div className="space-y-2">
              {filteredOtherModeTopics.map((topic) =>
                renderTopicButton(topic, true)
              )}
            </div>
          </div>
        )}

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
              <span>
                Sẽ bổ sung thêm các chuyên đề {activeModeConfig.label}
              </span>
            </div>
            <div className="mt-2 flex flex-wrap gap-1">
              {activeModeConfig.plannedTopics.map((name) => (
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
      {/* MOBILE / TABLET STICKY HEADER (< lg) */}
      <header className="sticky top-0 z-30 border-b border-sky-200 bg-gradient-to-r from-[#dcecfc] to-[#eaf4fe] text-slate-900 shadow-2xs lg:hidden dark:border-sky-400/20 dark:from-[#0f1f38] dark:to-[#112542] dark:text-white">
        {/* Row 1: Brand + Doctor Nameplate + Theme */}
        <div className="flex items-center justify-between gap-2 px-3 py-2">
          <div className="flex min-w-0 items-center gap-2">
            <button
              type="button"
              onClick={() => setMobileDrawerOpen(true)}
              aria-label="Mở menu chuyên đề Ung thư lâm sàng"
              className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-xl border border-sky-300/80 bg-white/90 text-sky-900 hover:bg-white dark:border-sky-400/25 dark:bg-white/10 dark:text-white dark:hover:bg-white/15"
            >
              <Menu className="h-5 w-5" />
            </button>
            <div className="min-w-0">
              <span className="block truncate text-[11px] font-extrabold text-sky-700 dark:text-sky-300">
                {APP_BRAND}
              </span>
              <span className="block truncate text-xs font-bold text-slate-900 dark:text-white">
                {activeTopic
                  ? activeTopic.title
                  : `Chế độ ${activeModeConfig.label}`}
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
        </div>

        {/* Row 2: 4-Mode Quick Switcher Bar */}
        <div
          role="tablist"
          aria-label="Chuyển chế độ chuyên khoa"
          className="grid grid-cols-4 gap-1 border-t border-sky-200/80 px-2.5 py-1.5 sm:gap-1.5 sm:px-3 dark:border-sky-400/15"
        >
          {modes.map((mode) => {
            const isModeActive = mode.id === activeModeId;
            const count = topicCountByMode[mode.id] ?? 0;
            return (
              <button
                key={mode.id}
                type="button"
                role="tab"
                aria-selected={isModeActive}
                onClick={() => handleModeSwitch(mode.id)}
                className={`inline-flex flex-col items-center justify-center gap-0.5 rounded-lg px-1 py-1 text-[10.5px] font-bold transition sm:flex-row sm:gap-1.5 sm:px-2 sm:py-1.5 sm:text-[11px] ${
                  isModeActive
                    ? getModeTabActiveClasses(mode.id)
                    : 'bg-white/75 text-slate-700 ring-1 ring-sky-200/75 hover:bg-white dark:bg-white/[0.07] dark:text-sky-100/85 dark:ring-white/10 dark:hover:bg-white/12'
                }`}
              >
                <span className="inline-flex items-center gap-1">
                  <ModeIcon modeId={mode.id} className="h-3.5 w-3.5 shrink-0" />
                  <span
                    className={`num-tabular rounded-full px-1.5 py-0.5 text-[9.5px] font-extrabold leading-none sm:hidden ${getModeCountBadgeClasses(
                      mode.id,
                      isModeActive
                    )}`}
                  >
                    {count}
                  </span>
                </span>
                <span className="max-w-full truncate leading-tight">
                  {mode.label}
                </span>
                <span
                  className={`num-tabular hidden rounded-full px-1.5 py-0.5 text-[10px] font-extrabold leading-none sm:inline-block ${getModeCountBadgeClasses(
                    mode.id,
                    isModeActive
                  )}`}
                >
                  {count}
                </span>
              </button>
            );
          })}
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
            {/* Desktop Top Bar: 4-Mode Switcher (Left) + Doctor Nameplate Badge (Right) */}
            <div className="mb-3.5 hidden lg:flex lg:items-center lg:justify-between lg:gap-4">
              <div
                role="tablist"
                aria-label="Chuyển chế độ chuyên khoa"
                className="inline-flex items-center gap-1 rounded-xl border border-slate-200/90 bg-white p-1 shadow-2xs dark:border-slate-700/80 dark:bg-slate-900/90"
              >
                {modes.map((mode) => {
                  const isModeActive = mode.id === activeModeId;
                  const count = topicCountByMode[mode.id] ?? 0;
                  return (
                    <button
                      key={mode.id}
                      type="button"
                      role="tab"
                      aria-selected={isModeActive}
                      onClick={() => handleModeSwitch(mode.id)}
                      className={`inline-flex items-center gap-2 rounded-lg px-3.5 py-1.5 text-xs font-bold transition ${
                        isModeActive
                          ? getModeTabActiveClasses(mode.id)
                          : 'text-slate-600 hover:bg-slate-100 hover:text-slate-900 dark:text-slate-300 dark:hover:bg-slate-800 dark:hover:text-white'
                      }`}
                    >
                      <ModeIcon modeId={mode.id} className="h-3.5 w-3.5 shrink-0" />
                      <span>{mode.label}</span>
                      <span
                        className={`num-tabular rounded-full px-1.5 py-0.5 text-[10px] font-extrabold leading-none ${getModeCountBadgeClasses(
                          mode.id,
                          isModeActive
                        )}`}
                      >
                        {count}
                      </span>
                    </button>
                  );
                })}
              </div>

              {/* Refined Doctor Nameplate Badge — Top-Right Corner (Desktop) */}
              <div
                aria-label="Chính chủ ứng dụng: BSNT. Hồ Đức Việt"
                className="inline-flex shrink-0 items-center gap-2 rounded-lg border border-slate-700/80 bg-slate-900 px-3 py-1.5 text-xs text-slate-50 shadow-xs dark:border-teal-400/35 dark:bg-slate-800/95"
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
