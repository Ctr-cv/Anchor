const timelineItems = [
  ['09:00', 'Session chassis initialized'],
  ['09:20', 'Collector bays waiting for permission'],
  ['10:05', 'Context buffer idle'],
  ['10:30', 'Output relays armed for future data']
];

const outputModules = [
  ['Summary Engine', 'No digest generated'],
  ['Action Items', 'No tasks extracted'],
  ['Reminder Relay', 'No reminders scheduled']
];

export function ActivityPanel(): JSX.Element {
  return (
    <section className="module-panel activity-panel" id="activity" aria-label="Session activity">
      <div className="panel-header">
        <div>
          <p className="label">ACTIVITY</p>
          <h2>Session log</h2>
        </div>
        <button className="secondary-key small" type="button">
          Export
        </button>
      </div>

      <h3 className="section-label">Timeline</h3>
      <ol>
        {timelineItems.map(([time, label]) => (
          <li key={`${time}-${label}`}>
            <time>{time}</time>
            <span>{label}</span>
          </li>
        ))}
      </ol>

      <h3 className="section-label">Outputs</h3>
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
  );
}
