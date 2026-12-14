import { useCallback, useEffect, useRef, useState } from 'react';
import { registerSW } from 'virtual:pwa-register';

export function usePwaUpdater() {
  const [needRefresh, setNeedRefresh] = useState(false);
  const [offlineReady, setOfflineReady] = useState(false);
  const [checking, setChecking] = useState(false);

  const registrationRef = useRef<ServiceWorkerRegistration | null>(null);
  const updateFnRef = useRef<((reloadPage?: boolean) => Promise<void>) | null>(null);

  useEffect(() => {
    const updateSW = registerSW({
      immediate: true,
      onNeedRefresh() {
        setNeedRefresh(true);
      },
      onOfflineReady() {
        setOfflineReady(true);
      },
      onRegisteredSW(_swUrl, registration) {
        if (!registration) return;
        registrationRef.current = registration;

        // Check for updates periodically while app stays open (every 30 min)
        const interval = window.setInterval(() => {
          if (navigator.onLine) {
            registration.update().catch(() => {});
          }
        }, 30 * 60 * 1000);

        // Also check whenever the user returns to the installed PWA from background or regains network
        const triggerCheck = () => {
          if (document.visibilityState === 'visible' && navigator.onLine) {
            registration.update().catch(() => {});
          }
        };
        document.addEventListener('visibilitychange', triggerCheck);
        window.addEventListener('online', triggerCheck);

        // Cleanup not strictly required for root lifetime, but good hygiene
        return () => {
          window.clearInterval(interval);
          document.removeEventListener('visibilitychange', triggerCheck);
          window.removeEventListener('online', triggerCheck);
        };
      },
    });

    updateFnRef.current = updateSW;
  }, []);

  const applyUpdate = useCallback(async () => {
    if (updateFnRef.current) {
      await updateFnRef.current(true);
    } else {
      window.location.reload();
    }
  }, []);

  const checkNow = useCallback(async (): Promise<'updating' | 'up-to-date' | 'offline'> => {
    if (!navigator.onLine) return 'offline';
    const reg = registrationRef.current;
    if (!reg) return 'up-to-date';
    setChecking(true);
    try {
      await reg.update();
      if (reg.waiting || needRefresh) {
        setNeedRefresh(true);
        return 'updating';
      }
      return 'up-to-date';
    } catch {
      return 'up-to-date';
    } finally {
      setChecking(false);
    }
  }, [needRefresh]);

  const dismissUpdate = useCallback(() => setNeedRefresh(false), []);

  return {
    needRefresh,
    offlineReady,
    checking,
    applyUpdate,
    checkNow,
    dismissUpdate,
  };
}
