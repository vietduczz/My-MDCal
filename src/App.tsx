import { Suspense, useEffect, useRef, useState } from 'react';
import { AppShell } from './components/AppShell';
import { ModeEmptyState } from './components/ModeEmptyState';
import {
  APP_BRAND,
  APP_NAME,
  CLINICAL_MODES,
  CLINICAL_TOPICS,
  DEFAULT_MODE_ID,
  getModeBySlug,
  getModeConfig,
} from './data/topics';
import type { ClinicalModeId } from './types/topic';

interface ResolvedRoute {
  modeId: ClinicalModeId;
  topicId: string | null;
}

function getFirstActiveTopicForMode(modeId: ClinicalModeId): string | null {
  const first = CLINICAL_TOPICS.find(
    (t) => t.mode === modeId && t.status === 'active'
  );
  return first ? first.id : null;
}

function resolveRouteFromHash(rawHash: string): ResolvedRoute {
  const cleanHash = rawHash.replace(/^#\/?/, '').trim();

  if (cleanHash) {
    const matchedTopic = CLINICAL_TOPICS.find(
      (t) => t.id === cleanHash && t.status === 'active'
    );
    if (matchedTopic) {
      return { modeId: matchedTopic.mode, topicId: matchedTopic.id };
    }

    const matchedMode = getModeBySlug(cleanHash);
    if (matchedMode) {
      return {
        modeId: matchedMode.id,
        topicId: getFirstActiveTopicForMode(matchedMode.id),
      };
    }
  }

  return {
    modeId: DEFAULT_MODE_ID,
    topicId: getFirstActiveTopicForMode(DEFAULT_MODE_ID),
  };
}

export function App() {
  const initialRoute = resolveRouteFromHash(window.location.hash);

  const [activeModeId, setActiveModeId] = useState<ClinicalModeId>(
    initialRoute.modeId
  );
  const [activeTopicId, setActiveTopicId] = useState<string | null>(
    initialRoute.topicId
  );
  const lastTopicByModeRef = useRef<Partial<Record<ClinicalModeId, string>>>(
    initialRoute.topicId
      ? { [initialRoute.modeId]: initialRoute.topicId }
      : {}
  );

  const [isDark, setIsDark] = useState<boolean>(() =>
    document.documentElement.classList.contains('dark')
  );

  useEffect(() => {
    const root = document.documentElement;
    if (isDark) {
      root.classList.add('dark');
      try {
        localStorage.setItem('mymdcal-theme', 'dark');
      } catch {
        // Ignore storage errors
      }
    } else {
      root.classList.remove('dark');
      try {
        localStorage.setItem('mymdcal-theme', 'light');
      } catch {
        // Ignore storage errors
      }
    }
  }, [isDark]);

  useEffect(() => {
    const onHashChange = () => {
      const next = resolveRouteFromHash(window.location.hash);
      setActiveModeId(next.modeId);
      setActiveTopicId(next.topicId);
      if (next.topicId) {
        lastTopicByModeRef.current[next.modeId] = next.topicId;
      }
    };
    window.addEventListener('hashchange', onHashChange);
    return () => window.removeEventListener('hashchange', onHashChange);
  }, []);

  const activeModeConfig = getModeConfig(activeModeId);

  useEffect(() => {
    document.title = `${APP_BRAND} — ${APP_NAME} (${activeModeConfig.label})`;
  }, [activeModeConfig.label]);

  const handleSelectMode = (modeId: ClinicalModeId) => {
    setActiveModeId(modeId);

    const rememberedId = lastTopicByModeRef.current[modeId];
    const validRemembered = rememberedId
      ? CLINICAL_TOPICS.find(
          (t) =>
            t.id === rememberedId &&
            t.mode === modeId &&
            t.status === 'active'
        )?.id
      : undefined;

    const nextTopicId = validRemembered ?? getFirstActiveTopicForMode(modeId);
    setActiveTopicId(nextTopicId);

    const modeSlug = getModeConfig(modeId).slug;
    window.history.replaceState(
      null,
      '',
      nextTopicId ? `#/${nextTopicId}` : `#/${modeSlug}`
    );
  };

  const handleSelectTopic = (topicId: string) => {
    const matched = CLINICAL_TOPICS.find(
      (t) => t.id === topicId && t.status === 'active'
    );
    if (!matched) return;

    setActiveModeId(matched.mode);
    setActiveTopicId(matched.id);
    lastTopicByModeRef.current[matched.mode] = matched.id;
    window.history.replaceState(null, '', `#/${matched.id}`);
  };

  const activeTopic = activeTopicId
    ? CLINICAL_TOPICS.find(
        (t) => t.id === activeTopicId && t.mode === activeModeId
      )
    : undefined;
  const ActiveTopicComponent = activeTopic?.component;

  const internalMedicineCount = CLINICAL_TOPICS.filter(
    (t) => t.mode === 'internal-medicine' && t.status === 'active'
  ).length;

  return (
    <AppShell
      modes={CLINICAL_MODES}
      activeModeId={activeModeId}
      onSelectMode={handleSelectMode}
      topics={CLINICAL_TOPICS}
      activeTopicId={activeTopic?.id ?? null}
      onSelectTopic={handleSelectTopic}
      isDark={isDark}
      onToggleTheme={() => setIsDark((prev) => !prev)}
    >
      {ActiveTopicComponent ? (
        <Suspense
          fallback={
            <div className="flex min-h-[240px] items-center justify-center rounded-2xl border border-slate-200 bg-white p-6 text-xs font-semibold text-slate-500 dark:border-slate-800 dark:bg-[#111827] dark:text-slate-400">
              Đang tải chuyên đề lâm sàng...
            </div>
          }
        >
          <ActiveTopicComponent />
        </Suspense>
      ) : (
        <ModeEmptyState
          mode={activeModeConfig}
          internalMedicineCount={internalMedicineCount}
          onReturnToInternalMedicine={() =>
            handleSelectMode('internal-medicine')
          }
        />
      )}
    </AppShell>
  );
}

export default App;
