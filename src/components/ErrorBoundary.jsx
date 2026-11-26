"use client";

import React from "react";

export class ErrorBoundary extends React.Component {
  constructor(props) {
    super(props);
    this.state = { hasError: false };
  }

  static getDerivedStateFromError() {
    return { hasError: true };
  }

  render() {
    if (this.state.hasError) {
      return (
        <div className="flex min-h-dvh flex-col items-center justify-center bg-[#040406] px-5 text-center">
          <div className="cyber-card max-w-md p-8">
            <h1 className="mt-3 font-display text-2xl font-bold text-[#121210]">
              An unexpected render anomaly occurred.
            </h1>
            <p className="mt-2 text-sm text-[#474741]">
              Reloading fetches the latest deployment.
            </p>
            <button
              type="button"
              onClick={() => window.location.reload()}
              className="mt-6 inline-flex min-h-11 items-center rounded-xl btn-signal px-6 py-2.5 font-mono text-xs font-bold uppercase tracking-wider"
            >
              Reload Experience
            </button>
          </div>
        </div>
      );
    }
    return this.props.children;
  }
}
