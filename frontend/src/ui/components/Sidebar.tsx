export function Sidebar({
  navItems,
  loadError,
  platform,
  version
}: {
  navItems: string[];
  loadError: string | null;
  platform?: string;
  version?: string;
}): JSX.Element {
  return (
    <aside className="side-panel" aria-label="Anchor navigation">
      <div className="brand-module">
        <div className="brand-badge" aria-hidden="true">
          A
        </div>
        <div>
          <strong>ANCHOR</strong>
          <span>DASHBOARD</span>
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
        <span>{platform ?? 'DESKTOP'}</span>
        <span>v{version ?? '0.1.0'}</span>
      </section>
    </aside>
  );
}
