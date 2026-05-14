export type SessionStatus = 'idle' | 'running' | 'paused';

export interface AppInfo {
  name: string;
  version: string;
  platform: string;
}

export interface SessionSnapshot {
  id: string;
  status: SessionStatus;
  startedAt: string | null;
  lastUpdatedAt: string;
}

export interface AnchorApi {
  getAppInfo: () => Promise<AppInfo>;
  getSessionSnapshot: () => Promise<SessionSnapshot>;
}
