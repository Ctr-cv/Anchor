import type { SessionSnapshot, SessionStatus } from '../../../../shared/contracts.js';
import { randomUUID } from 'node:crypto';

export class SessionService {
  private readonly id = randomUUID();
  private status: SessionStatus = 'idle';
  private startedAt: string | null = null;

  getSnapshot(): SessionSnapshot {
    return {
      id: this.id,
      status: this.status,
      startedAt: this.startedAt,
      lastUpdatedAt: new Date().toISOString()
    };
  }
}
