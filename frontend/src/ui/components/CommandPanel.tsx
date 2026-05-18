import type { SessionSnapshot } from '../../../../shared/contracts';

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

function Readout({ label, value }: { label: string; value: string }): JSX.Element {
  return (
    <div className="readout">
      <span>{label}</span>
      <strong>{value}</strong>
    </div>
  );
}

export function CommandPanel({
  loadError,
  session,
  updatedTime
}: {
  loadError: string | null;
  session: SessionSnapshot | null;
  updatedTime: string;
}): JSX.Element {
  return (
    <div className="module-panel command-panel">
      <div className="panel-header">
        <div>
          <p className="label">CURRENT SESSION</p>
          <h2>{loadError ? 'Bridge offline' : session?.status ?? 'Loading context'}</h2>
        </div>
      </div>

      <div className="readout-grid">
        <Readout label="Started" value={session?.startedAt ? formatDate(session.startedAt) : 'NOT STARTED'} />
        <Readout label="Last update" value={updatedTime} />
        <Readout label="Confidence" value="--" />
      </div>

      <div className="data-slot">
        <span>STATUS</span>
        <p>Input channels are staged until permissions are granted.</p>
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
  );
}
