"use client";

import {
  Suspense,
  createContext,
  lazy,
  useContext,
  useEffect,
  useState,
} from "react";
import { playClick, playPulse } from "@/lib/sound.js";
import { trackEvent } from "@/lib/analytics.js";

export const ThreeSceneContext = createContext(null);

const ThreeHardwareCanvas = lazy(() => import("./ThreeHardwareCanvas.jsx"));

export const HARDWARE_SUBSYSTEMS = {
  all: {
    id: "all",
    label: "ALL",
    title: "COMPLETE IOT HARDWARE RIG",
    spec: "ESP32-C3 + RP2040 + SX127X LORA + VL53L1X TOF",
    camPos: [0, 0.45, 5.2],
    rigOffset: [0, 0, 0],
  },
  stereo: {
    id: "stereo",
    label: "TOF_BLE",
    title: "DRISHTIPATH VL53L1X + BLE",
    spec: "ESP32-C3 MINI · VL53L1X TOF · CIIE 1ST PLACE",
    camPos: [1.55, 0.65, 2.65],
    rigOffset: [-0.45, -0.1, 0],
  },
  lora: {
    id: "lora",
    label: "LORA_RF",
    title: "STRATAVEX LORA RF NODE",
    spec: "RP2040 · 865–867 MHZ ISM (SF10–SF12) · SIH26025",
    camPos: [-1.1, 0.85, 2.55],
    rigOffset: [0.35, -0.05, 0.1],
  },
  antenna: {
    id: "antenna",
    label: "ANTENNA",
    title: "SUB-GHZ HELICAL ANTENNA",
    spec: "865–867 MHZ ISM UPLINK · TUNNEL PROPAGATION",
    camPos: [-1.65, 1.35, 2.75],
    rigOffset: [0.65, -0.45, 0.25],
  },
  bus: {
    id: "bus",
    label: "PCB_BUS",
    title: "SPI / I2C SENSOR CARRIER",
    spec: "ADXL345 + VL53L0X + MICS-5524 + BME280 BUS",
    camPos: [0, 2.15, 3.1],
    rigOffset: [0, 0.1, 0],
  },
};

export function hasWebGL() {
  try {
    const canvas = document.createElement("canvas");
    const gl = canvas.getContext("webgl2") ?? canvas.getContext("webgl");
    gl?.getExtension("WEBGL_lose_context")?.loseContext();
    return Boolean(gl);
  } catch {
    return false;
  }
}

function HardwareCanvasPlaceholder({ activeSpec }) {
  return (
    <div
      aria-label="Hardware rig schematic preview"
      className="relative flex aspect-square w-full flex-col items-center justify-center overflow-hidden rounded-[3px] bg-[#161513] sm:h-[480px]"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        style={{
          backgroundImage:
            "linear-gradient(to right, rgba(242, 239, 233, 0.05) 1px, transparent 1px), linear-gradient(to bottom, rgba(242, 239, 233, 0.05) 1px, transparent 1px)",
          backgroundSize: "24px 24px",
        }}
      />
      <div className="relative flex flex-col items-center gap-3 rounded-[4px] border border-[#302e2b] bg-[#1d1c19]/95 px-5 py-4 text-center font-mono">
        <svg
          width="176"
          height="96"
          viewBox="0 0 176 96"
          fill="none"
          aria-hidden="true"
          className="opacity-90"
        >
          <rect x="16" y="18" width="144" height="64" rx="4" stroke="#3c6e47" strokeWidth="1.5" fill="#132217" />
          <path d="M36 50 H70 M106 50 H136 M88 30 V10" stroke="#ff3d00" strokeWidth="1.5" strokeLinecap="round" />
          <rect x="28" y="34" width="28" height="32" rx="2" fill="#232220" stroke="#d5d0c5" strokeWidth="1" />
          <rect x="70" y="30" width="36" height="40" rx="2" fill="#232220" stroke="#ff3d00" strokeWidth="1.2" />
          <rect x="120" y="36" width="28" height="28" rx="2" fill="#232220" stroke="#d5d0c5" strokeWidth="1" />
          <circle cx="88" cy="10" r="3" fill="#ff3d00" />
        </svg>
        <div className="flex items-center gap-2">
          <span className="h-2 w-2 rounded-full bg-[#ff3d00]" aria-hidden="true" />
          <span className="text-[10px] font-bold uppercase tracking-widest text-[#f2efe9]">
            {activeSpec.title}
          </span>
        </div>
        <span className="text-[9.5px] uppercase tracking-wider text-[#d5d0c5]">
          {activeSpec.spec}
        </span>
        <span className="text-[9px] uppercase tracking-widest text-[#9c9b92]">
          INTERACTIVE 3D RIG · MOVE OR CLICK TO LAUNCH
        </span>
      </div>
    </div>
  );
}

/**
 * Dedicated In-Layout Interactive 3D Hardware Rig Inspector Shell.
 * Defers Three.js / R3F bundle loading until after requestIdleCallback / 150ms.
 */
export function HeroSingularityCanvas() {
  const sceneCtx = useContext(ThreeSceneContext);
  const [mode, setMode] = useState("assembled");
  const [selectedPart, setSelectedPart] = useState("all");
  const [contextLost, setContextLost] = useState(false);
  const [standaloneCanRender, setStandaloneCanRender] = useState(false);
  const [canvasReady, setCanvasReady] = useState(false);

  useEffect(() => {
    if (sceneCtx) return;
    const isReduced =
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    setStandaloneCanRender(!isReduced && hasWebGL());
  }, [sceneCtx]);

  const canRender = sceneCtx
    ? !sceneCtx.prefersReduced && sceneCtx.webgl
    : standaloneCanRender;

  useEffect(() => {
    if (!canRender || canvasReady || typeof window === "undefined") return;
    let cancelled = false;

    const markReady = () => {
      if (!cancelled) setCanvasReady(true);
    };

    const events = ["pointerdown", "pointermove", "touchstart", "keydown", "scroll"];
    events.forEach((evt) => window.addEventListener(evt, markReady, { once: true, passive: true }));

    return () => {
      cancelled = true;
      events.forEach((evt) => window.removeEventListener(evt, markReady));
    };
  }, [canRender, canvasReady]);

  const switchMode = (newMode) => {
    playPulse();
    playClick();
    if (!canvasReady) setCanvasReady(true);
    trackEvent("3d_rig_mode_switch", { mode: newMode });
    setMode(newMode);
  };

  const selectSub = (partId) => {
    playClick();
    if (!canvasReady) setCanvasReady(true);
    trackEvent("3d_rig_subsystem_select", { subsystem: partId });
    setSelectedPart(partId);
  };

  const activeSpec = HARDWARE_SUBSYSTEMS[selectedPart] || HARDWARE_SUBSYSTEMS.all;

  if (!canRender) {
    return (
      <div className="flex h-full w-full items-center justify-center font-mono text-xs text-[#f2efe9]/60">
        [ 3D HARDWARE RIG · REDUCED MOTION ]
      </div>
    );
  }

  return (
    <div className="relative h-full w-full select-none">
      {/* Live Subsystem Callout Overlay */}
      <div className="pointer-events-none absolute top-1 left-1 right-1 z-20 flex flex-col gap-0.5 rounded-[3px] border border-[#302e2b] bg-[#161513]/90 px-2.5 py-1.5">
        <div className="flex items-center justify-between font-mono text-[9.5px] font-bold tracking-wider text-[#ff3d00]">
          <span>{activeSpec.title}</span>
          <span className="hidden sm:inline">CLICK 3D PART TO INSPECT</span>
        </div>
        <span className="font-mono text-[9px] tracking-wider text-[#d5d0c5]">
          {activeSpec.spec}
        </span>
      </div>

      {canvasReady ? (
        <Suspense fallback={<HardwareCanvasPlaceholder activeSpec={activeSpec} />}>
          <ThreeHardwareCanvas
            mode={mode}
            selectedPart={selectedPart}
            onSelectPart={setSelectedPart}
            onContextLostChange={setContextLost}
          />
        </Suspense>
      ) : (
        <HardwareCanvasPlaceholder activeSpec={activeSpec} />
      )}

      {contextLost && (
        <div className="absolute inset-0 z-25 flex flex-col items-center justify-center gap-2 rounded-[3px] border border-[#302e2b] bg-[#161513]/95 p-4 text-center font-mono">
          <span className="text-[10px] font-bold uppercase tracking-wider text-[#ff3d00]">
            [ WEBGL CONTEXT LOST ]
          </span>
          <span className="text-[10px] text-[#d5d0c5]">
            Waiting for GPU context restoration…
          </span>
        </div>
      )}

      {/* Bottom Dual Control Strip: Subsystems + Render Modes */}
      <div className="absolute bottom-2 left-1 right-1 z-30 flex flex-col items-center gap-1.5">
        {/* Subsystem Focus Pills */}
        <div
          role="group"
          aria-label="Inspect 3D hardware subsystem"
          className="flex flex-wrap items-center justify-center gap-1 rounded-[3px] border border-[#302e2b] bg-[#161513]/95 p-1"
        >
          {Object.values(HARDWARE_SUBSYSTEMS).map((sub) => (
            <button
              key={sub.id}
              type="button"
              aria-pressed={selectedPart === sub.id}
              onClick={() => selectSub(sub.id)}
              className={`inline-flex min-h-11 lg:min-h-[30px] items-center rounded-[2px] px-2 py-0.5 font-mono text-[9px] font-bold uppercase tracking-wider transition-all ${
                selectedPart === sub.id
                  ? "bg-[#e3dec3] text-[#121210]"
                  : "text-[#787770] hover:text-[#f2efe9]"
              }`}
            >
              {sub.label}
            </button>
          ))}
        </div>

        {/* Mechanical Tactile Render Mode Switches */}
        <div
          role="group"
          aria-label="3D Hardware Rig inspection modes"
          className="flex items-center gap-1.5 rounded border border-[#302e2b] bg-[#161513]/95 p-1"
        >
          {[
            { id: "assembled", label: "ASSEMBLED" },
            { id: "trace", label: "PCB_TRACE" },
            { id: "exploded", label: "EXPLODED" },
          ].map((m) => (
            <button
              key={m.id}
              type="button"
              aria-pressed={mode === m.id}
              aria-label={`Switch 3D hardware view to ${m.label}`}
              onClick={() => switchMode(m.id)}
              className={`min-h-11 lg:min-h-[30px] rounded-[3px] px-3 py-1 font-mono text-[10px] font-bold uppercase tracking-wider transition-all duration-150 active:translate-y-[1px] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#ff3d00] ${
                mode === m.id
                  ? "bg-[#ff3d00] text-white border border-[#121210]"
                  : "text-[#d5d0c5] hover:text-white hover:bg-[#302e2b]/60"
              }`}
            >
              {m.label}
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}

export function ThreeSceneProvider({ children }) {
  const [prefersReduced, setPrefersReduced] = useState(
    () =>
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches
  );
  const [isMobile, setIsMobile] = useState(
    () => typeof window !== "undefined" && window.innerWidth < 1024
  );
  const [webgl] = useState(() =>
    typeof window !== "undefined" ? hasWebGL() : false
  );

  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    const onMq = (e) => setPrefersReduced(e.matches);
    const onResize = () => setIsMobile(window.innerWidth < 1024);

    mq.addEventListener("change", onMq);
    window.addEventListener("resize", onResize, { passive: true });
    return () => {
      mq.removeEventListener("change", onMq);
      window.removeEventListener("resize", onResize);
    };
  }, []);

  const ctx = {
    isMobile,
    prefersReduced,
    webgl,
  };

  return (
    <ThreeSceneContext.Provider value={ctx}>
      {children}
    </ThreeSceneContext.Provider>
  );
}
