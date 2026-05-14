import { useEffect, useMemo, useState } from 'react';
import type { AppInfo, SessionSnapshot } from '../../../shared/contracts';

const navItems = ['Control', 'Inputs', 'Session', 'Outputs', 'Service'];

const inputModules = [
  {
    code: 'IN-01',
    title: 'Screen Collector',
    metric: '0 captures',
    state: 'Standby',
    detail: 'Opt-in screenshot and window capture feed.'
  },
  {
    code: 'IN-02',
    title: 'Keyboard Activity',
    metric: '0 events',
    state: 'Standby',
    detail: 'Low-detail activity rhythm for context assembly.'
  },
  {
    code: 'IN-03',
    title: 'Audio Notes',
    metric: 'Muted',
    state: 'Locked',
    detail: 'Meeting and microphone summaries stay disabled.'
  },
  {
    code: 'IN-04',
    title: 'App Focus',
    metric: 'No signal',
    state: 'Standby',
    detail: 'Foreground app changes and work surface metadata.'
  }
];

const outputModules = [
  ['Summary Engine', 'No digest generated'],
  ['Action Items', 'No tasks extracted'],
  ['Reminder Relay', 'No reminders scheduled']
];

const timelineItems = [
  ['09:00', 'Session chassis initialized'],
  ['09:20', 'Collector bays waiting for permission'],
  ['10:05', 'Context buffer idle'],
  ['10:30', 'Output relays armed for future data']
];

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
      <aside className="side-panel" aria-label="Anchor navigation">
        <div className="brand-module">
          <div className="brand-badge" aria-hidden="true">
            A
          </div>
          <div>
            <strong>ANCHOR</strong>
            <span>SESSION CONTROL</span>
          </div>
        </div>

        <nav className="nav-stack" aria-label="Primary">
          {navItems.map((item, index) => (
            <a className={`nav-key ${index === 0 ? 'active' : ''}`} href={`#${item.toLowerCase()}`} key={item}>
              <span>{String(index + 1).padStart(2, '0')}</span>
              {item}
            </a>
          ))}
        </nav>

        <section className="status-cartridge" aria-label="Desktop bridge status">
          <div className={`led ${loadError ? 'alert' : 'online'}`} aria-hidden="true" />
          <p>BRIDGE</p>
          <strong>{loadError ? 'OFFLINE' : 'ONLINE'}</strong>
          <span>{appInfo?.platform ?? 'DESKTOP PENDING'}</span>
        </section>
      </aside>

      <section className="workbench" id="control">
        <header className="topbar module-panel">
          <div>
            <p className="label">SYSTEM OPERATIONAL / PLACEHOLDER BUS</p>
            <h1>Session intelligence control panel</h1>
          </div>
          <div className="identity-tags" aria-label="App metadata">
            <span>{appInfo?.name ?? 'Anchor'}</span>
            <span>v{appInfo?.version ?? '0.1.0'}</span>
          </div>
        </header>

        <section className="hero-grid">
          <div className="module-panel command-panel">
            <div className="panel-header">
              <div>
                <p className="label">CURRENT SESSION</p>
                <h2>{loadError ? 'Bridge offline' : session?.status ?? 'Loading context'}</h2>
              </div>
              <div className="vent" aria-hidden="true">
                <span />
                <span />
                <span />
              </div>
            </div>

            <div className="readout-grid">
              <Readout label="Started" value={session?.startedAt ? formatDate(session.startedAt) : 'NOT STARTED'} />
              <Readout label="Last update" value={updatedTime} />
              <Readout label="Confidence" value="--" />
            </div>

            <div className="data-slot">
              <span>INPUT BUS</span>
              <p>Screen, keyboard, audio, and app focus channels are staged as placeholders until permissions exist.</p>
            </div>

            <div className="control-row">
              <button className="primary-key" type="button">
                Arm Later
              </button>
              <button className="secondary-key" type="button">
                Inspect Bus
              </button>
            </div>
          </div>

          <DevicePanel />
        </section>

        {loadError ? <p className="warning-strip">{loadError}</p> : null}

        <section className="dashboard-grid" aria-label="Session dashboard">
          <div className="main-rack">
            <section className="module-grid" id="inputs" aria-label="Input placeholders">
              {inputModules.map((item) => (
                <article className="module-card" key={item.code}>
                  <div className="screw top-left" aria-hidden="true" />
                  <div className="screw top-right" aria-hidden="true" />
                  <div className="card-header">
                    <span className="serial">{item.code}</span>
                    <span className="state-pill">{item.state}</span>
                  </div>
                  <h2>{item.title}</h2>
                  <strong>{item.metric}</strong>
                  <p>{item.detail}</p>
                </article>
              ))}
            </section>

            <section className="module-panel timeline-panel" id="session" aria-label="Timeline placeholders">
              <div className="panel-header">
                <div>
                  <p className="label">SESSION TAPE</p>
                  <h2>Placeholder activity log</h2>
                </div>
                <button className="secondary-key small" type="button">
                  Export
                </button>
              </div>
              <ol>
                {timelineItems.map(([time, label]) => (
                  <li key={`${time}-${label}`}>
                    <time>{time}</time>
                    <span>{label}</span>
                  </li>
                ))}
              </ol>
            </section>
          </div>

          <aside className="output-rack" id="outputs" aria-label="Output placeholders">
            <section className="module-panel output-panel">
              <p className="label">OUTPUT RELAYS</p>
              <h2>Generated context</h2>
              <ul>
                {outputModules.map(([title, detail]) => (
                  <li key={title}>
                    <div className="led amber" aria-hidden="true" />
                    <div>
                      <strong>{title}</strong>
                      <span>{detail}</span>
                    </div>
                  </li>
                ))}
              </ul>
            </section>

            <section className="module-panel gauge-panel" id="service">
              <p className="label">FOCUS GAUGE</p>
              <div className="gauge" aria-label="Focus placeholder at zero percent">
                <span>0%</span>
              </div>
              <p>No live context has been collected for this session.</p>
            </section>
          </aside>
        </section>
      </section>
    </main>
  );
}

function Readout({ label, value }: { label: string; value: string }): JSX.Element {
  return (
    <div className="readout">
      <span>{label}</span>
      <strong>{value}</strong>
    </div>
  );
}

function DevicePanel(): JSX.Element {
  return (
    <section className="device-shell" aria-label="Anchor device visualization">
      <div className="device-bezel">
        <div className="screen">
          <div className="screen-topline">
            <span>ANCHOR BUS</span>
            <i aria-hidden="true" />
          </div>
          <div className="scope-lines" aria-hidden="true">
            <span />
            <span />
            <span />
            <span />
          </div>
          <div className="screen-grid">
            <div />
            <div />
            <div />
            <div />
          </div>
        </div>
        <div className="hardware-keys" aria-hidden="true">
          <span />
          <span />
          <span />
        </div>
      </div>
    </section>
  );
}

function formatDate(value: string): string {
  return new Intl.DateTimeFormat(undefined, {
    month: 'short',
    day: 'numeric',
    hour: '2-digit',
    minute: '2-digit'
  })
    .format(new Date(value))
    .toUpperCase();
}
