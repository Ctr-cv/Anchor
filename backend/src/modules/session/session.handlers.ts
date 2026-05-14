import type { IpcMain } from 'electron';
import type { SessionService } from '../../services/session/session.service.js';

export function registerSessionHandlers(ipcMain: IpcMain, sessionService: SessionService): void {
  ipcMain.handle('session:get-snapshot', () => sessionService.getSnapshot());
}
