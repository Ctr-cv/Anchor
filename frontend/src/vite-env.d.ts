/// <reference types="vite/client" />

import type { AnchorApi } from '../../shared/contracts';

declare global {
  interface Window {
    anchor?: AnchorApi;
  }
}
