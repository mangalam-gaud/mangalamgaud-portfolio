"use client";

import { useEffect, useState } from "react";
import { X, Download } from "lucide-react";

export function PWAInstall() {
  const [deferredEvent, setDeferredEvent] = useState(null);
  const [isInstalled, setIsInstalled] = useState(false);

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

  if (isInstalled || !deferredEvent) return null;

  return (
    <div
      role="region"
      aria-label="Install web application"
      className="fixed inset-x-4 bottom-20 z-[85] pb-[env(safe-area-inset-bottom)] sm:bottom-6 sm:inset-x-auto sm:right-6 sm:w-auto"
    >
      <div className="cyber-card flex items-center gap-3 rounded-2xl px-4 py-3 shadow-2xl">
        <Download className="h-4 w-4 text-[#ff3d00] shrink-0" aria-hidden="true" />
        <p className="min-w-0 flex-1 truncate text-xs text-[#474741]">
          Install portfolio app for offline access
        </p>
        <button
          type="button"
          onClick={installApp}
          className="rounded-lg bg-accent px-3 py-1 font-display text-xs font-semibold text-[#121210] transition-opacity hover:opacity-90"
        >
          Install
        </button>
        <button
          type="button"
          onClick={() => setDeferredEvent(null)}
          aria-label="Dismiss banner"
          className="rounded p-1 text-[#474741] hover:text-[#121210]"
        >
          <X className="h-4 w-4" aria-hidden="true" />
        </button>
      </div>
    </div>
  );
}
