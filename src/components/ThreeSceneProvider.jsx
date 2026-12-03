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

function HardwareCanvasPlaceholder({ activeSpec, onActivate }) {
  return (
    <div
      role="button"
      tabIndex={0}
      onClick={onActivate}
      onKeyDown={(e) => {
        if (e.key === "Enter" || e.key === " ") {
          e.preventDefault();
          onActivate?.();
        }
      }}
      aria-label={`Launch interactive 3D hardware rig (${activeSpec.title})`}
      className="group relative flex h-full w-full cursor-pointer flex-col items-center justify-center overflow-hidden rounded-[3px] bg-[#161513] p-3 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#ff3d00]"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        style={{
          backgroundImage:
            "linear-gradient(to right, rgba(242, 239, 233, 0.05) 1px, transparent 1px), linear-gradient(to bottom, rgba(242, 239, 233, 0.05) 1px, transparent 1px)",
          backgroundSize: "20px 20px",
        }}
      />
      <svg
        viewBox="0 0 360 220"
        fill="none"
        aria-hidden="true"
        className="relative z-10 h-full w-full max-h-[230px]"
      >
        {/* PCB Chassis Border & Mounting Holes */}
        <rect x="34" y="28" width="292" height="164" rx="6" fill="#102216" stroke="#4a8858" strokeWidth="1.5" />
        <rect x="42" y="36" width="276" height="148" rx="3" stroke="#2c5335" strokeWidth="0.75" strokeDasharray="4 3" />
        {[
          [46, 40],
          [314, 40],
          [46, 180],
          [314, 180],
        ].map(([cx, cy]) => (
          <circle key={`${cx}-${cy}`} cx={cx} cy={cy} r="4.5" fill="#161513" stroke="#d4a359" strokeWidth="1.2" />
        ))}

        {/* Sub-GHz Antenna & SMA Feedline */}
        <path d="M180 28 V8 M180 8 L174 14 M180 8 L186 14" stroke="#ff3d00" strokeWidth="2" strokeLinecap="round" />
        <path d="M168 28 H192" stroke="#d4a359" strokeWidth="3" />
        <text x="198" y="18" fill="#d4a359" fontSize="8" fontFamily="monospace">865–867 MHz ISM</text>

        {/* PCB Copper Traces */}
        <path
          d="M114 96 H146 M214 96 H246 M180 62 V28 M114 128 H146 M214 128 H246 M180 156 V174 H292"
          stroke="#ff3d00"
          strokeWidth="1.5"
          strokeLinecap="round"
        />
        <path
          d="M90 144 V170 H146 M274 140 V164 H214"
          stroke="#4a8858"
          strokeWidth="1.2"
          strokeLinecap="round"
        />

        {/* VL53L1X ToF + BLE Front Module */}
        <rect x="58" y="74" width="56" height="70" rx="3" fill="#1d1c19" stroke="#d5d0c5" strokeWidth="1.2" />
        <circle cx="86" cy="96" r="9" fill="#0d0d0c" stroke="#ff3d00" strokeWidth="1.2" />
        <circle cx="86" cy="96" r="3.5" fill="#ff3d00" opacity="0.85" />
        <text x="86" y="122" textAnchor="middle" fill="#f2efe9" fontSize="8" fontFamily="monospace" fontWeight="bold">VL53L1X</text>
        <text x="86" y="134" textAnchor="middle" fill="#9c9b92" fontSize="7" fontFamily="monospace">TOF + BLE</text>

        {/* Central ESP32-C3 + Bus */}
        <rect x="146" y="62" width="68" height="94" rx="3" fill="#232220" stroke="#ff3d00" strokeWidth="1.5" />
        <rect x="158" y="76" width="44" height="44" rx="2" fill="#161513" stroke="#d4a359" strokeWidth="1" />
        <text x="180" y="96" textAnchor="middle" fill="#f2efe9" fontSize="8.5" fontFamily="monospace" fontWeight="bold">ESP32-C3</text>
        <text x="180" y="108" textAnchor="middle" fill="#ff3d00" fontSize="7" fontFamily="monospace">RISC-V</text>
        <text x="180" y="142" textAnchor="middle" fill="#9c9b92" fontSize="7" fontFamily="monospace">SPI / I2C BUS</text>

        {/* SX1276 LoRa RF Shield */}
        <rect x="246" y="76" width="58" height="68" rx="3" fill="#1d1c19" stroke="#d5d0c5" strokeWidth="1.2" />
        <rect x="254" y="84" width="42" height="30" rx="2" fill="#2b2a27" stroke="#9c9b92" strokeWidth="0.9" />
        <text x="275" y="102" textAnchor="middle" fill="#f2efe9" fontSize="8" fontFamily="monospace" fontWeight="bold">SX1276</text>
        <text x="275" y="132" textAnchor="middle" fill="#d4a359" fontSize="7" fontFamily="monospace">LORA RF</text>

        {/* Dimension Callout */}
        <path d="M34 204 H326" stroke="#5e5d56" strokeWidth="0.8" />
        <text x="180" y="214" textAnchor="middle" fill="#9c9b92" fontSize="7.5" fontFamily="monospace">
          CLICK OR MOVE POINTER TO LAUNCH LIVE 3D RIG
        </text>
      </svg>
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
    <div className="flex w-full flex-col gap-2.5 select-none">
      {/* Live Subsystem Callout Header */}
      <div className="flex flex-col gap-0.5 rounded-[3px] border border-[#302e2b] bg-[#161513] px-2.5 py-1.5">
        <div className="flex items-center justify-between font-mono text-[9.5px] font-bold tracking-wider text-[#ff3d00]">
          <span>{activeSpec.title}</span>
          <span className="hidden sm:inline">CLICK 3D PART TO INSPECT</span>
        </div>
        <span className="font-mono text-[9px] tracking-wider text-[#d5d0c5]">
          {activeSpec.spec}
        </span>
      </div>

      {/* Unobstructed 3D / CAD Viewport */}
      <div className="relative h-[225px] w-full overflow-hidden rounded-[3px] border border-[#302e2b] bg-[#161513] sm:h-[265px]">
        {canvasReady ? (
          <Suspense fallback={<HardwareCanvasPlaceholder activeSpec={activeSpec} onActivate={() => setCanvasReady(true)} />}>
            <ThreeHardwareCanvas
              mode={mode}
              selectedPart={selectedPart}
              onSelectPart={setSelectedPart}
              onContextLostChange={setContextLost}
            />
          </Suspense>
        ) : (
          <HardwareCanvasPlaceholder activeSpec={activeSpec} onActivate={() => setCanvasReady(true)} />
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
      </div>

      {/* Dedicated Bottom Bezel Controls: Subsystems + Render Modes */}
      <div className="flex flex-col items-center gap-1.5 border-t border-[#302e2b] pt-2">
        {/* Subsystem Focus Pills */}
        <div
          role="group"
          aria-label="Inspect 3D hardware subsystem"
          className="flex flex-wrap items-center justify-center gap-1 rounded-[3px] border border-[#302e2b] bg-[#161513] p-1"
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
                  : "text-[#9c9b92] hover:text-[#f2efe9]"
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
          className="flex items-center gap-1.5 rounded border border-[#302e2b] bg-[#161513] p-1"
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
                  ? "bg-[#c83200] text-white border border-[#121210]"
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
