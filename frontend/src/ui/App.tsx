import { useEffect, useMemo, useState } from 'react';
import type { AppInfo, SessionSnapshot } from '../../../shared/contracts';
import { Sidebar } from './components/Sidebar';
import { TopBar } from './components/TopBar';
import { CommandPanel } from './components/CommandPanel';
import { ModuleGrid } from './components/ModuleGrid';
import { ActivityPanel } from './components/ActivityPanel';

const navItems = ['Control', 'Inputs', 'Activity'];

export function App(): JSX.Element {
  const [appInfo, setAppInfo] = useState<AppInfo | null>(null);
  const [session, setSession] = useState<SessionSnapshot | null>(null);
  const [loadError, setLoadError] = useState<string | null>(null);

  useEffect(() => {
    if (!window.anchor) {
      setLoadError('Launch the Electron app to enable the secure desktop bridge.');
      return;
    }

    void Promise.all([window.anchor.getAppInfo(), window.anchor.getSessionSnapshot()])
      .then(([info, snapshot]) => {
        setAppInfo(info);
        setSession(snapshot);
      })
      .catch(() => {
        setLoadError('The desktop bridge did not respond. Restart the Electron app.');
      });
  }, []);

  const updatedTime = useMemo(() => {
    if (!session) {
      return 'WAITING';
    }

    return new Intl.DateTimeFormat(undefined, {
      hour: '2-digit',
      minute: '2-digit',
      second: '2-digit'
    })
      .format(new Date(session.lastUpdatedAt))
      .toUpperCase();
  }, [session]);

  return (
    <main className="app-shell">
      <Sidebar
        navItems={navItems}
        loadError={loadError}
        platform={appInfo?.platform}
        version={appInfo?.version}
      />

      <section className="workbench" id="control">
        <TopBar />

        <section className="hero-grid">
          <CommandPanel loadError={loadError} session={session} updatedTime={updatedTime} />
        </section>

        {loadError ? <p className="warning-strip">{loadError}</p> : null}

        <section className="dashboard-grid" aria-label="Session dashboard">
          <ModuleGrid />
          <ActivityPanel />
        </section>
      </section>
    </main>
  );
}
