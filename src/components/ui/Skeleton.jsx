"use client";

import { useEffect, useRef, useState } from "react";

export function RouteSkeleton() {
  return (
    <div
      role="status"
      aria-label="Loading content"
      className="mx-auto min-h-dvh w-full max-w-[1160px] px-4 pb-28 pt-28 sm:px-6 lg:px-8 lg:pt-32"
    >
      <div className="mb-8 flex items-center gap-3">
        <div className="skeleton-shimmer h-6 w-44 rounded-full border-2 border-[#16121c]/20" />
      </div>
      <div className="skeleton-shimmer h-14 w-full max-w-xl rounded-2xl border-2 border-[#16121c]/20" />
      <div className="skeleton-shimmer mt-4 h-6 w-full max-w-md rounded-xl border-2 border-[#16121c]/20" />

      <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {[0, 1, 2].map((i) => (
          <div key={i} className="gx-card p-6">
            <div className="skeleton-shimmer aspect-video w-full rounded-xl" />
            <div className="skeleton-shimmer mt-5 h-4 w-28 rounded-full" />
            <div className="skeleton-shimmer mt-3 h-6 w-3/4 rounded-lg" />
            <div className="skeleton-shimmer mt-2.5 h-4 w-full rounded-md" />
          </div>
        ))}
      </div>
      <span className="sr-only">Loading content…</span>
    </div>
  );
}

export function SmartImage({
  src,
  alt,
  width,
  height,
  className = "",
  wrapperClassName = "",
  loading = "lazy",
  fetchPriority,
  ...rest
}) {
  const imgRef = useRef(null);
  const [loaded, setLoaded] = useState(false);
  const [failed, setFailed] = useState(false);

  useEffect(() => {
    setFailed(false);
    const img = imgRef.current;
    if (img && img.complete && img.naturalWidth > 0) {
      setLoaded(true);
    } else {
      setLoaded(false);
    }
  }, [src]);

  return (
    <div
      className={`relative overflow-hidden bg-[var(--gx-cream2)] ${wrapperClassName}`}
      style={{ aspectRatio: width && height ? `${width} / ${height}` : undefined }}
    >
      {!loaded && !failed && (
        <div
          aria-hidden="true"
          className="skeleton-shimmer pointer-events-none absolute inset-0 z-0 h-full w-full"
        />
      )}

      {failed ? (
        <div className="flex h-full w-full items-center justify-center bg-[var(--gx-cream)] p-4 text-center font-mono text-xs text-[var(--gx-muted)]">
          Visual preview unavailable
        </div>
      ) : (
        <img
          ref={imgRef}
          src={src}
          alt={alt}
          width={width}
          height={height}
          loading={loading}
          fetchPriority={fetchPriority}
          decoding="async"
          {...rest}
          onLoad={() => setLoaded(true)}
          onError={() => setFailed(true)}
          className={`relative z-10 h-full w-full object-cover transition-opacity duration-300 ${
            loaded ? "opacity-100" : "opacity-0"
          } ${className}`}
        />
      )}
    </div>
  );
}
