import { contextBridge, ipcRenderer } from 'electron';
import type { AnchorApi } from '../../shared/contracts.js';

const api: AnchorApi = {
  getAppInfo: () => ipcRenderer.invoke('app:get-info'),
  getSessionSnapshot: () => ipcRenderer.invoke('session:get-snapshot')
};

contextBridge.exposeInMainWorld('anchor', api);
