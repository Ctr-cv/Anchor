import type { IpcMain } from 'electron';
import { app } from 'electron';
import type { AppInfo } from '../../../../shared/contracts.js';

export function registerAppHandlers(ipcMain: IpcMain): void {
  ipcMain.handle('app:get-info', (): AppInfo => ({
    name: app.getName(),
    version: app.getVersion(),
    platform: process.platform
  }));
}
