"use client";

export function BrandLogo({ mode = "arcade", size = 36, className = "" }) {
  if (mode === "lab") {
    return (
      <svg
        width={size}
        height={size}
        viewBox="0 0 36 36"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        role="img"
        aria-label="MG Lab Hardware Logo"
        className={`shrink-0 rounded-[4px] border border-[#121210] ${className}`}
      >
        <rect width="36" height="36" rx="3" fill="#121210" />
        {/* PCB Copper Trace Corner */}
        <path
          d="M4 11V5.5H11M25 30.5H31V24"
          stroke="#ff3d00"
          strokeWidth="1.6"
          strokeLinecap="square"
        />
        <circle cx="11" cy="5.5" r="1.5" fill="#ff3d00" />
        <circle cx="25" cy="30.5" r="1.5" fill="#ff3d00" />
        {/* Etched MG Silkscreen */}
        <text
          x="18"
          y="22.5"
          textAnchor="middle"
          fill="#f2efe9"
          fontFamily="'DM Mono', ui-monospace, monospace"
          fontWeight="700"
          fontSize="13.5"
          letterSpacing="-0.5"
        >
          MG
        </text>
      </svg>
    );
  }

  if (mode === "cli") {
    return (
      <svg
        width={size}
        height={size}
        viewBox="0 0 36 36"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        role="img"
        aria-label="MG Kali CLI Logo"
        className={`shrink-0 rounded-[4px] border border-[#22c55e]/60 ${className}`}
      >
        <rect width="36" height="36" rx="3" fill="#000000" />
        {/* Kali Prompt Chevron + Green Cursor */}
        <path
          d="M7 12.5L13 18L7 23.5"
          stroke="#ef4444"
          strokeWidth="2.4"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <text
          x="22.5"
          y="22.5"
          textAnchor="middle"
          fill="#22c55e"
          fontFamily="'DM Mono', ui-monospace, monospace"
          fontWeight="700"
          fontSize="12.5"
        >
          MG
        </text>
        <rect x="27" y="25" width="5" height="2" fill="#22c55e" />
      </svg>
    );
  }

  // Default: Arcade (GrowthX Cobalt + Cream + Acid Yellow Neo-Brutalist)
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 36 36"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      role="img"
      aria-label="MG Arcade Logo"
      className={`shrink-0 rounded-lg border-2 border-[#16121c] shadow-[2px_2px_0_#16121c] ${className}`}
    >
      <rect width="36" height="36" rx="6" fill="#2958d4" />
      <circle cx="29" cy="7" r="3.5" fill="#ffe24d" stroke="#16121c" strokeWidth="1.4" />
      <text
        x="17"
        y="23"
        textAnchor="middle"
        fill="#fff4c1"
        fontFamily="'Bricolage Grotesque', system-ui, sans-serif"
        fontWeight="800"
        fontSize="15"
        letterSpacing="-0.5"
      >
        MG
      </text>
    </svg>
  );
}
