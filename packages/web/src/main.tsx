import { createWebAPIs } from './api';
import { registerSW } from 'virtual:pwa-register';

import type { RuntimeAPIs } from '@dtp-agent/ui/lib/api/types';
import '@dtp-agent/ui/index.css';
import '@dtp-agent/ui/styles/fonts';

declare global {
  interface Window {
    __DTP_AGENT_RUNTIME_APIS__?: RuntimeAPIs;
  }
}

window.__DTP_AGENT_RUNTIME_APIS__ = createWebAPIs();

if (import.meta.env.PROD) {
  registerSW({
    onRegisterError(error: unknown) {
      console.warn('[PWA] service worker registration failed:', error);
    },
  });
} else if ('serviceWorker' in navigator) {
  void navigator.serviceWorker.getRegistrations()
    .then((registrations) => Promise.all(registrations.map((registration) => registration.unregister())))
    .catch(() => {});
}

import('@dtp-agent/ui/main');
