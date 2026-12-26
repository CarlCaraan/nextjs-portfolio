import { useCallback, useEffect, useRef, useState } from "react";

const SYNC_MS = 5 * 60 * 1000;

// Loads GitHub data, then keeps it fresh: every 5 minutes while the tab is visible,
// right away when a visitor comes back to a stale tab, and within 30 seconds of a failure.
export default function useGithubSync() {
  const [data, setData] = useState(null);
  const [failed, setFailed] = useState(false);
  const lastTry = useRef(0);

  const sync = useCallback(async () => {
    lastTry.current = Date.now();
    try {
      const res = await fetch("/api/github");
      if (!res.ok) throw new Error(`Sync failed (${res.status})`);
      const next = await res.json();
      setData(next);
      setFailed(false);
      return next;
    } catch {
      setFailed(true); // Data already on screen stays there.
      lastTry.current = 0; // Try again on the next 30 second check.
    }
  }, []);

  useEffect(() => {
    let followUp;
    sync().then((first) => {
      // The CDN may answer with an old copy while it refreshes. Pick up the new one.
      if (first && Date.now() - Date.parse(first.syncedAt) > SYNC_MS) {
        followUp = setTimeout(sync, 6000);
      }
    });

    const syncIfStale = () => {
      if (!document.hidden && Date.now() - lastTry.current >= SYNC_MS) sync();
    };
    const timer = setInterval(syncIfStale, 30 * 1000);
    document.addEventListener("visibilitychange", syncIfStale);
    return () => {
      clearTimeout(followUp);
      clearInterval(timer);
      document.removeEventListener("visibilitychange", syncIfStale);
    };
  }, [sync]);

  return { data, failed, sync };
}
