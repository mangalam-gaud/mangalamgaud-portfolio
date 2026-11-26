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
      className="cyber-card fixed bottom-5 left-1/2 z-[95] flex -translate-x-1/2 items-center gap-3 rounded-full border-[#121210] px-5 py-2.5 shadow-[0_0_32px_rgba(6,182,212,0.35)]"
    >
      <span className="text-xs font-medium text-[#121210]">A new update is available.</span>
      <button
        type="button"
        onClick={() => window.location.reload()}
        className="inline-flex min-h-8 items-center rounded-lg bg-accent px-3 py-1 font-display text-xs font-semibold text-[#121210] transition-opacity hover:opacity-90"
      >
        Update
      </button>
    </div>
  );
}
