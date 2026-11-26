"use client";

import { useEffect, useState } from "react";

export function UpdateToast() {
  const [updateReady, setUpdateReady] = useState(false);

  useEffect(() => {
    if (!("serviceWorker" in navigator)) return;
    let cancelled = false;

    navigator.serviceWorker.getRegistration?.().then((reg) => {
      if (cancelled || !reg) return;
      const announce = () => {
        if (reg.waiting && navigator.serviceWorker.controller) setUpdateReady(true);
      };
      announce();
      reg.addEventListener("updatefound", () => {
        const sw = reg.installing;
        sw?.addEventListener("statechange", () => {
          if (sw.state === "installed" && navigator.serviceWorker.controller) {
            setUpdateReady(true);
          }
        });
      });
    });

    return () => {
      cancelled = true;
    };
  }, []);

  if (!updateReady) return null;

  return (
    <div
      role="status"
      aria-live="polite"
      className="cyber-card fixed bottom-20 lg:bottom-6 left-1/2 z-[95] flex -translate-x-1/2 items-center gap-3 rounded-[4px] border-[#121210] px-5 py-2.5 shadow-[0_4px_0_#121210]"
    >
      <span className="font-mono text-xs font-bold text-[#121210]">A new update is available.</span>
      <button
        type="button"
        onClick={() => window.location.reload()}
        className="btn-signal inline-flex min-h-8 items-center px-3 py-1 font-mono text-[11px] font-bold uppercase tracking-wider"
      >
        Update
      </button>
    </div>
  );
}
