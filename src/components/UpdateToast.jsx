"use client";

import { useEffect, useRef, useState } from "react";
import { trackEvent } from "@/lib/analytics.js";

export function UpdateToast() {
  const [updateReady, setUpdateReady] = useState(false);
  const [updating, setUpdating] = useState(false);
  const regRef = useRef(null);

  useEffect(() => {
    if (!("serviceWorker" in navigator)) return;
    let cancelled = false;
    let reloading = false;

    const onControllerChange = () => {
      if (reloading) return;
      reloading = true;
      window.location.reload();
    };
    navigator.serviceWorker.addEventListener("controllerchange", onControllerChange);

    let activeReg = null;
    let onUpdateFound = null;
    let installingSw = null;
    let onStateChange = null;

    navigator.serviceWorker.getRegistration?.().then((reg) => {
      if (cancelled || !reg) return;
      regRef.current = reg;
      activeReg = reg;
      const announce = () => {
        if (reg.waiting && navigator.serviceWorker.controller) setUpdateReady(true);
      };
      announce();
      onUpdateFound = () => {
        if (installingSw && onStateChange) {
          installingSw.removeEventListener("statechange", onStateChange);
        }
        const sw = reg.installing;
        if (!sw) return;
        installingSw = sw;
        onStateChange = () => {
          if (sw.state === "installed" && navigator.serviceWorker.controller) {
            setUpdateReady(true);
          }
        };
        sw.addEventListener("statechange", onStateChange);
      };
      reg.addEventListener("updatefound", onUpdateFound);
    });

    return () => {
      cancelled = true;
      navigator.serviceWorker.removeEventListener("controllerchange", onControllerChange);
      if (activeReg && onUpdateFound) {
        activeReg.removeEventListener("updatefound", onUpdateFound);
      }
      if (installingSw && onStateChange) {
        installingSw.removeEventListener("statechange", onStateChange);
      }
    };
  }, []);

  if (!updateReady) return null;

  const applyUpdate = () => {
    trackEvent("sw_update_click", {
      has_waiting: Boolean(regRef.current?.waiting),
    });
    setUpdating(true);
    const waiting = regRef.current?.waiting;
    if (waiting) {
      waiting.postMessage({ type: "SKIP_WAITING" });
      // Fallback reload if controllerchange does not fire within 1.2s
      setTimeout(() => window.location.reload(), 1200);
    } else {
      window.location.reload();
    }
  };

  return (
    <div
      role="status"
      aria-live="polite"
      className="gx-card fixed top-20 right-4 left-4 sm:left-auto sm:right-6 w-[calc(100vw-2rem)] sm:w-auto max-w-md z-[95] flex items-center justify-between gap-3 bg-[#ffe24d] px-5 py-2.5"
    >
      <span className="font-sans text-xs font-bold text-[#16121c]">A new update is available.</span>
      <button
        type="button"
        onClick={applyUpdate}
        disabled={updating}
        className="gx-pill-secondary inline-flex min-h-10 items-center px-3.5 py-1 font-sans text-xs font-bold disabled:opacity-60"
      >
        {updating ? "Updating..." : "Update"}
      </button>
    </div>
  );
}
