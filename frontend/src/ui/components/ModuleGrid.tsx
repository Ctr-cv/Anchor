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

export function ModuleGrid(): JSX.Element {
  return (
    <section className="module-grid" id="inputs" aria-label="Input placeholders">
      {inputModules.map((item) => (
        <article className="module-card" key={item.code}>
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
  );
}
