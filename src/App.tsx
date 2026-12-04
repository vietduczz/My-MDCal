import { useEffect, useState } from 'react';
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
      {ActiveTopicComponent ? <ActiveTopicComponent /> : null}
    </AppShell>
  );
}

export default App;
