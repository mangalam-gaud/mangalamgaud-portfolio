import { useEffect, useState } from "react";

export const UI_MODES = ["arcade", "lab", "cli"];

export const LAB_PRESETS = {
  orange: {
    id: "orange",
    label: "Orange",
    accent: "#c83200",
    bright: "#ff3d00",
    secondary: "#b87333",
    swatch: "#ff3d00",
  },
  blue: {
    id: "blue",
    label: "Blue",
    accent: "#2958d4",
    bright: "#3b82f6",
    secondary: "#0ea5e9",
    swatch: "#2958d4",
  },
  green: {
    id: "green",
    label: "Green",
    accent: "#047857",
    bright: "#10b981",
    secondary: "#14b8a6",
    swatch: "#10b981",
  },
  yellow: {
    id: "yellow",
    label: "Yellow",
    accent: "#a16207",
    bright: "#eab308",
    secondary: "#f59e0b",
    swatch: "#eab308",
  },
  "blue-green": {
    id: "blue-green",
    label: "Blue+Green",
    accent: "#2958d4",
    bright: "#10b981",
    secondary: "#059669",
    swatch: "linear-gradient(135deg, #2958d4 50%, #10b981 50%)",
  },
  "yellow-blue": {
    id: "yellow-blue",
    label: "Yellow+Blue",
    accent: "#b45309",
    bright: "#2958d4",
    secondary: "#eab308",
    swatch: "linear-gradient(135deg, #eab308 50%, #2958d4 50%)",
  },
};

const MODE_KEY = "mg-ui-mode";
const LAB_KEY = "mg-lab-config";

const DEFAULT_LAB_CONFIG = {
  preset: "orange",
  customHex: "#ff3d00",
  surface: "paper", // "paper" | "dark"
  grid: true,
  wireframe: false,
  autoSpin: true,
};

const modeListeners = new Set();
const labListeners = new Set();

function isValidHex(val) {
  return typeof val === "string" && /^#[0-9a-fA-F]{6}$/.test(val.trim());
}

function readInitialMode() {
  if (typeof window === "undefined") return "arcade";
  try {
    const param = new window.URLSearchParams(window.location.search).get("ui")?.toLowerCase();
    if (UI_MODES.includes(param)) return param;
    const saved = window.localStorage.getItem(MODE_KEY);
    if (UI_MODES.includes(saved)) return saved;
  } catch {
    // Ignore storage denial
  }
  return "arcade";
}

function readInitialLabConfig() {
  return { ...DEFAULT_LAB_CONFIG };
}

let currentMode = readInitialMode();
let currentLabConfig = readInitialLabConfig();

export function resolveLabColors(config = currentLabConfig) {
  if (config.preset === "custom" && isValidHex(config.customHex)) {
    const hex = config.customHex.trim();
    return {
      accent: hex,
      bright: hex,
      secondary: hex,
    };
  }
  const p = LAB_PRESETS[config.preset] || LAB_PRESETS.orange;
  return {
    accent: p.accent,
    bright: p.bright,
    secondary: p.secondary,
  };
}

export function syncDomUiState(mode = currentMode, labConfig = currentLabConfig) {
  if (typeof document === "undefined") return;
  const root = document.documentElement;
  root.dataset.ui = mode;
  root.dataset.labSurface = labConfig.surface;
  root.dataset.labGrid = labConfig.grid ? "on" : "off";

  const colors = resolveLabColors(labConfig);
  root.style.setProperty("--lab-accent", colors.accent);
  root.style.setProperty("--lab-bright", colors.bright);
  root.style.setProperty("--lab-secondary", colors.secondary);

  const meta = document.querySelector('meta[name="theme-color"]');
  if (meta) {
    if (mode === "cli") {
      meta.setAttribute("content", "#050a06");
    } else if (mode === "lab") {
      meta.setAttribute("content", labConfig.surface === "dark" ? "#0d0f14" : "#f2efe9");
    } else {
      meta.setAttribute("content", "#2958d4");
    }
  }

  const icon = document.querySelector('link[rel="icon"][type="image/svg+xml"]');
  if (icon) {
    if (mode === "lab") {
      icon.setAttribute(
        "href",
        "data:image/svg+xml," +
          encodeURIComponent(
            '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 36 36"><rect width="36" height="36" rx="4" fill="#121210"/><path d="M4 11V5.5H11M25 30.5H31V24" stroke="#ff3d00" stroke-width="2" fill="none"/><text x="18" y="23" text-anchor="middle" fill="#f2efe9" font-family="monospace" font-weight="700" font-size="14">MG</text></svg>'
          )
      );
    } else if (mode === "cli") {
      icon.setAttribute(
        "href",
        "data:image/svg+xml," +
          encodeURIComponent(
            '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 36 36"><rect width="36" height="36" rx="4" fill="#000"/><path d="M7 12.5L13 18L7 23.5" stroke="#ef4444" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round" fill="none"/><text x="23" y="22.5" text-anchor="middle" fill="#22c55e" font-family="monospace" font-weight="700" font-size="13">MG</text></svg>'
          )
      );
    } else {
      icon.setAttribute("href", "/favicon.svg?v=6");
    }
  }
}

if (typeof document !== "undefined") {
  syncDomUiState(currentMode, currentLabConfig);
}

export function setUiMode(nextMode) {
  if (!UI_MODES.includes(nextMode)) return currentMode;
  currentMode = nextMode;
  try {
    window.localStorage.setItem(MODE_KEY, nextMode);
  } catch {
    // Storage denied
  }
  syncDomUiState(currentMode, currentLabConfig);
  modeListeners.forEach((fn) => fn(currentMode));
  return currentMode;
}

export function updateLabConfig(patch) {
  currentLabConfig = { ...currentLabConfig, ...patch };
  try {
    window.localStorage.setItem(LAB_KEY, JSON.stringify(currentLabConfig));
  } catch {
    // Storage denied
  }
  syncDomUiState(currentMode, currentLabConfig);
  labListeners.forEach((fn) => fn(currentLabConfig));
  return currentLabConfig;
}

export function useUiMode() {
  const [mode, setMode] = useState(currentMode);

  useEffect(() => {
    modeListeners.add(setMode);
    syncDomUiState(currentMode, currentLabConfig);
    return () => modeListeners.delete(setMode);
  }, []);

  return [mode, setUiMode];
}

export function useLabConfig() {
  const [config, setConfig] = useState(currentLabConfig);

  useEffect(() => {
    labListeners.add(setConfig);
    return () => labListeners.delete(setConfig);
  }, []);

  return [config, updateLabConfig];
}
