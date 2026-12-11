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
        <div className="flex min-h-dvh flex-col items-center justify-center bg-[#2958d4] px-5 text-center">
          <div className="gx-card-lg max-w-md bg-[#fff4c1] p-8">
            <h1 className="type-h2 text-[#16121c]">
              Unable to display this page cleanly.
            </h1>
            <p className="mt-2 text-sm text-[#4f4759]">
              Reloading fetches the latest build.
            </p>
            <button
              type="button"
              onClick={() => window.location.reload()}
              className="gx-pill-btn mt-6 inline-flex min-h-11 items-center px-6 py-2.5 text-xs uppercase tracking-wider"
            >
              Reload Page
            </button>
          </div>
        </div>
      );
    }
    return this.props.children;
  }
}
