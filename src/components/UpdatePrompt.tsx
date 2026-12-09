import { useEffect } from 'react';
import { useRegisterSW } from 'virtual:pwa-register/react';

/** Tells the user when the app is ready offline, and when a new version is waiting. */
export function UpdatePrompt() {
  const {
    offlineReady: [offlineReady, setOfflineReady],
    needRefresh: [needRefresh, setNeedRefresh],
    updateServiceWorker
  } = useRegisterSW({
    onRegisteredSW(_url, reg) {
      // Check for a new version every hour while open.
      if (reg) setInterval(() => reg.update().catch(() => {}), 60 * 60 * 1000);
    }
  });

  // "Ready offline" is informational — fade it out on its own so it never sits over the UI.
  useEffect(() => {
    if (!offlineReady || needRefresh) return;
    const t = setTimeout(() => setOfflineReady(false), 4000);
    return () => clearTimeout(t);
  }, [offlineReady, needRefresh, setOfflineReady]);

  if (!offlineReady && !needRefresh) return null;
  return (
    <div className="toast" role="status">
      {needRefresh ? <span>A new version of Yes, Chef! is ready.</span> : <span>Ready to cook offline.</span>}
      {needRefresh && (
        <button className="btn primary small" onClick={() => updateServiceWorker(true)}>
          Reload
        </button>
      )}
      <button
        className="btn ghost small"
        onClick={() => {
          setOfflineReady(false);
          setNeedRefresh(false);
        }}
      >
        Dismiss
      </button>
    </div>
  );
}
