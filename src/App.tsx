import { Suspense, useEffect, useState } from 'react';
import { AppShell } from './components/AppShell';
import { CLINICAL_TOPICS } from './data/topics';

function getInitialTopicId(): string {
  const hashId = window.location.hash.replace(/^#\/?/, '').trim();
  const matched = CLINICAL_TOPICS.find(
    (t) => t.id === hashId && t.status === 'active'
  );
  return matched ? matched.id : CLINICAL_TOPICS[0].id;
}

export function App() {
  const [activeTopicId, setActiveTopicId] = useState<string>(getInitialTopicId);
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
      setActiveTopicId(getInitialTopicId());
    };
    window.addEventListener('hashchange', onHashChange);
    return () => window.removeEventListener('hashchange', onHashChange);
  }, []);

  const handleSelectTopic = (topicId: string) => {
    setActiveTopicId(topicId);
    window.history.replaceState(null, '', `#/${topicId}`);
  };

  const activeTopic =
    CLINICAL_TOPICS.find((t) => t.id === activeTopicId) ?? CLINICAL_TOPICS[0];
  const ActiveTopicComponent = activeTopic?.component;

  return (
    <AppShell
      topics={CLINICAL_TOPICS}
      activeTopicId={activeTopicId}
      onSelectTopic={handleSelectTopic}
      isDark={isDark}
      onToggleTheme={() => setIsDark((prev) => !prev)}
    >
      <Suspense
        fallback={
          <div className="flex min-h-[240px] items-center justify-center rounded-2xl border border-slate-200 bg-white p-6 text-xs font-semibold text-slate-500 dark:border-slate-800 dark:bg-[#111827] dark:text-slate-400">
            Đang tải chuyên đề lâm sàng...
          </div>
        }
      >
        {ActiveTopicComponent ? <ActiveTopicComponent /> : null}
      </Suspense>
    </AppShell>
  );
}

export default App;
