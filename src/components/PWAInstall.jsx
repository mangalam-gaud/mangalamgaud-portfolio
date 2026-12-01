"use client";

import { useEffect, useState } from "react";
import { X, Download } from "lucide-react";

export function PWAInstall() {
  const [deferredEvent, setDeferredEvent] = useState(null);
  const [isInstalled, setIsInstalled] = useState(() => {
    if (typeof window === "undefined") return false;
    return (
      window.matchMedia?.("(display-mode: standalone)")?.matches ||
      window.navigator?.standalone === true
    );
  });
  const [dismissed, setDismissed] = useState(() => {
    try {
      return window.sessionStorage?.getItem("mg_pwa_dismissed") === "1";
    } catch {
      return false;
    }
  });

  useEffect(() => {
    const handleBeforeInstallPrompt = (e) => {
      e.preventDefault();
      setDeferredEvent(e);
    };
    const handleAppInstalled = () => {
      setIsInstalled(true);
      setDeferredEvent(null);
    };

    window.addEventListener("beforeinstallprompt", handleBeforeInstallPrompt);
    window.addEventListener("appinstalled", handleAppInstalled);
    return () => {
      window.removeEventListener("beforeinstallprompt", handleBeforeInstallPrompt);
      window.removeEventListener("appinstalled", handleAppInstalled);
    };
  }, []);

  const installApp = async () => {
    if (!deferredEvent) return;
    deferredEvent.prompt();
    await deferredEvent.userChoice;
    setDeferredEvent(null);
  };

  const dismiss = () => {
    try {
      window.sessionStorage?.setItem("mg_pwa_dismissed", "1");
    } catch {
      // Ignore storage error
    }
    setDismissed(true);
    setDeferredEvent(null);
  };

  if (isInstalled || dismissed || !deferredEvent) return null;

  return (
    <div
      role="region"
      aria-label="Install web application"
      className="fixed inset-x-4 bottom-20 z-[85] pb-[env(safe-area-inset-bottom)] lg:bottom-6 lg:inset-x-auto lg:right-6 lg:w-auto"
    >
      <div className="cyber-card flex items-center gap-3 rounded-[4px] border-[#121210] px-4 py-3 shadow-[0_4px_0_#121210]">
        <Download className="h-4 w-4 text-[#ff3d00] shrink-0" aria-hidden="true" />
        <p className="min-w-0 flex-1 truncate font-mono text-xs text-[#474741]">
          Install portfolio app for offline access
        </p>
        <button
          type="button"
          onClick={installApp}
          className="btn-signal px-3 py-1.5 font-mono text-[11px] font-bold uppercase tracking-wider"
        >
          Install
        </button>
        <button
          type="button"
          onClick={dismiss}
          aria-label="Dismiss banner"
          className="rounded p-1 text-[#474741] hover:text-[#121210]"
        >
          <X className="h-4 w-4" aria-hidden="true" />
        </button>
      </div>
    </div>
  );
}
