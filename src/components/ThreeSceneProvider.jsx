"use client";

import {
  Component,
  createContext,
  useContext,
  useEffect,
  useMemo,
  useRef,
  useState,
} from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import * as THREE from "three";
import { playClick, playPulse } from "@/lib/sound.js";
import { trackEvent } from "@/lib/analytics.js";

const ThreeSceneContext = createContext(null);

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

class SceneBoundary extends Component {
  state = { failed: false };
  static getDerivedStateFromError() {
    return { failed: true };
  }
  render() {
    if (this.state.failed) {
      return (
        <div className="flex h-full w-full flex-col items-center justify-center gap-2 rounded-[3px] border border-[#302e2b] bg-[#161513] p-4 text-center font-mono">
          <span className="text-[10px] font-bold uppercase tracking-wider text-[#ff3d00]">
            [ 3D HARDWARE RIG · UNAVAILABLE ]
          </span>
          <span className="text-[10px] text-[#d5d0c5]">
            WebGL renderer encountered an error.
          </span>
        </div>
      );
    }
    return this.props.children;
  }
}

/**
 * Interactive 3D IoT PCB, Sub-GHz LoRa RF Shield & Stereoscopic Sensor Rig
 * Supports clickable subsystems, smooth camera fly-to, and ASSEMBLED / PCB_TRACE / EXPLODED views.
 */
function HardwareRigScene({ mode, selectedPart, onSelectPart, containerRef }) {
  const rigRef = useRef(null);
  const pcbRef = useRef(null);
  const rfShieldRef = useRef(null);
  const stereoBarRef = useRef(null);
  const antennaRef = useRef(null);
  const standoffsRef = useRef(null);
  const ledRef = useRef(null);
  const [hovered, setHovered] = useState(null);

  const targetCamVec = useMemo(() => new THREE.Vector3(), []);
  const targetRigVec = useMemo(() => new THREE.Vector3(), []);

  const dragRef = useRef({
    isDragging: false,
    prevX: 0,
    prevY: 0,
    vx: 0,
    vy: 0,
    rotX: 0.42,
    rotY: -0.52,
  });

  useEffect(() => {
    const container = containerRef?.current;
    if (!container) return;

    const onPointerDown = (e) => {
      dragRef.current.isDragging = true;
      dragRef.current.prevX = e.clientX;
      dragRef.current.prevY = e.clientY;
      dragRef.current.vx = 0;
      dragRef.current.vy = 0;
    };

    const onPointerMove = (e) => {
      if (!dragRef.current.isDragging) return;
      const dx = e.clientX - dragRef.current.prevX;
      const dy = e.clientY - dragRef.current.prevY;
      dragRef.current.prevX = e.clientX;
      dragRef.current.prevY = e.clientY;

      dragRef.current.vx = dx * 0.008;
      dragRef.current.vy = dy * 0.008;

      dragRef.current.rotY += dragRef.current.vx;
      dragRef.current.rotX += dragRef.current.vy;
    };

    const onPointerUp = () => {
      dragRef.current.isDragging = false;
    };

    container.addEventListener("pointerdown", onPointerDown);
    window.addEventListener("pointermove", onPointerMove);
    window.addEventListener("pointerup", onPointerUp);
    window.addEventListener("pointercancel", onPointerUp);

    return () => {
      container.removeEventListener("pointerdown", onPointerDown);
      window.removeEventListener("pointermove", onPointerMove);
      window.removeEventListener("pointerup", onPointerUp);
      window.removeEventListener("pointercancel", onPointerUp);
    };
  }, [containerRef]);

  useEffect(() => {
    if (typeof document !== "undefined" && containerRef?.current) {
      containerRef.current.style.cursor = hovered ? "pointer" : "grab";
    }
  }, [hovered, containerRef]);

  const standoffPositions = useMemo(
    () => [
      [-1.35, 0, -0.95],
      [1.35, 0, -0.95],
      [-1.35, 0, 0.95],
      [1.35, 0, 0.95],
    ],
    []
  );

  const isTrace = mode === "trace";
  const isExploded = mode === "exploded";
  const activeSub = HARDWARE_SUBSYSTEMS[selectedPart] || HARDWARE_SUBSYSTEMS.all;

  useFrame((state, delta) => {
    const t = state.clock.getElapsedTime();

    // Smooth camera fly-to for selected hardware subsystem
    targetCamVec.set(...activeSub.camPos);
    state.camera.position.lerp(targetCamVec, 0.075);
    state.camera.lookAt(0, 0.05, 0);

    if (rigRef.current) {
      targetRigVec.set(
        activeSub.rigOffset[0],
        activeSub.rigOffset[1] + Math.sin(t * 1.1) * 0.04,
        activeSub.rigOffset[2]
      );
      rigRef.current.position.lerp(targetRigVec, 0.075);

      if (!dragRef.current.isDragging) {
        const autoSpin = selectedPart === "all" ? delta * 0.28 : delta * 0.1;
        dragRef.current.rotY += autoSpin + dragRef.current.vx;
        dragRef.current.rotX += dragRef.current.vy;
        dragRef.current.vx *= 0.92;
        dragRef.current.vy *= 0.92;
        dragRef.current.rotX = THREE.MathUtils.lerp(
          dragRef.current.rotX,
          0.42 + Math.sin(t * 0.6) * 0.05,
          0.03
        );
      }

      rigRef.current.rotation.x = dragRef.current.rotX;
      rigRef.current.rotation.y = dragRef.current.rotY;
    }

    // Smooth vertical layer separation for EXPLODED mode
    const lerpSpeed = 0.09;
    if (pcbRef.current) {
      pcbRef.current.position.y = THREE.MathUtils.lerp(
        pcbRef.current.position.y,
        isExploded ? -0.55 : 0,
        lerpSpeed
      );
    }
    if (standoffsRef.current) {
      standoffsRef.current.position.y = THREE.MathUtils.lerp(
        standoffsRef.current.position.y,
        isExploded ? -0.95 : -0.18,
        lerpSpeed
      );
    }
    if (rfShieldRef.current) {
      rfShieldRef.current.position.y = THREE.MathUtils.lerp(
        rfShieldRef.current.position.y,
        isExploded ? 0.45 : 0.16,
        lerpSpeed
      );
    }
    if (stereoBarRef.current) {
      stereoBarRef.current.position.y = THREE.MathUtils.lerp(
        stereoBarRef.current.position.y,
        isExploded ? 0.95 : 0.24,
        lerpSpeed
      );
    }
    if (antennaRef.current) {
      antennaRef.current.position.y = THREE.MathUtils.lerp(
        antennaRef.current.position.y,
        isExploded ? 1.45 : 0.72,
        lerpSpeed
      );
    }

    // Pulsing Signal Vermilion RF heartbeat LED
    if (ledRef.current) {
      const pulse = 0.5 + 0.5 * Math.sin(t * 4.5);
      ledRef.current.intensity = 1.2 + pulse * 1.8;
    }
  });

  const handleSelect = (partId, e) => {
    e.stopPropagation();
    playClick();
    const next = selectedPart === partId ? "all" : partId;
    trackEvent("3d_rig_part_click", { part_id: partId, selected: next });
    onSelectPart(next);
  };

  return (
    <>
      <ambientLight intensity={0.75} />
      <directionalLight position={[4, 6, 4]} intensity={2.2} color="#fff7ed" />
      <directionalLight position={[-4, -3, -2]} intensity={0.95} color="#ff3d00" />
      <pointLight
        ref={ledRef}
        position={[-0.75, 0.35, 0.55]}
        color="#ff3d00"
        distance={2.5}
      />

      <group ref={rigRef} scale={0.92}>
        {/* 1. Primary PCB Carrier Board & Gold Bus Traces */}
        <group
          ref={pcbRef}
          onClick={(e) => handleSelect("bus", e)}
          onPointerOver={(e) => {
            e.stopPropagation();
            setHovered("bus");
          }}
          onPointerOut={() => setHovered(null)}
        >
          <mesh>
            <boxGeometry args={[3.1, 0.12, 2.2]} />
            <meshStandardMaterial
              color={isTrace ? "#ff3d00" : "#182c23"}
              wireframe={isTrace}
              roughness={0.55}
              metalness={0.25}
              emissive={selectedPart === "bus" || hovered === "bus" ? "#ff3d00" : "#000000"}
              emissiveIntensity={selectedPart === "bus" ? 0.22 : hovered === "bus" ? 0.12 : 0}
            />
          </mesh>

          {/* Gold ENIG Copper Bus Traces */}
          {[-0.65, -0.35, 0.0, 0.35, 0.65].map((zPos, idx) => (
            <mesh key={idx} position={[0, 0.068, zPos]}>
              <boxGeometry args={[2.5, 0.012, 0.035]} />
              <meshStandardMaterial
                color={selectedPart === "bus" || isTrace ? "#ff3d00" : "#d4a359"}
                wireframe={isTrace}
                metalness={0.85}
                roughness={0.25}
                emissive={selectedPart === "bus" ? "#ff3d00" : "#000000"}
                emissiveIntensity={selectedPart === "bus" ? 0.8 : 0}
              />
            </mesh>
          ))}

          {/* Corner Gold Mounting Pads */}
          {standoffPositions.map(([x, , z], idx) => (
            <mesh key={idx} position={[x, 0.065, z]}>
              <cylinderGeometry args={[0.14, 0.14, 0.02, 16]} />
              <meshStandardMaterial
                color="#d4a359"
                wireframe={isTrace}
                metalness={0.9}
                roughness={0.2}
              />
            </mesh>
          ))}

          {/* Status Heartbeat SMD LED */}
          <mesh position={[-0.85, 0.085, 0.65]}>
            <boxGeometry args={[0.1, 0.05, 0.08]} />
            <meshStandardMaterial
              color="#ff3d00"
              emissive="#ff3d00"
              emissiveIntensity={2.2}
            />
          </mesh>
        </group>

        {/* 2. Brushed Brass Corner Standoffs */}
        <group ref={standoffsRef} position={[0, -0.18, 0]}>
          {standoffPositions.map(([x, , z], idx) => (
            <mesh key={idx} position={[x, 0, z]}>
              <cylinderGeometry args={[0.08, 0.08, 0.42, 6]} />
              <meshStandardMaterial
                color={isTrace ? "#d4a359" : "#c89b54"}
                wireframe={isTrace}
                metalness={0.88}
                roughness={0.28}
              />
            </mesh>
          ))}
        </group>

        {/* 3. SX1276 LoRa RF Shield + ESP32-S3 SoC */}
        <group
          ref={rfShieldRef}
          position={[-0.45, 0.16, -0.15]}
          onClick={(e) => handleSelect("lora", e)}
          onPointerOver={(e) => {
            e.stopPropagation();
            setHovered("lora");
          }}
          onPointerOut={() => setHovered(null)}
        >
          <mesh>
            <boxGeometry args={[1.25, 0.22, 1.1]} />
            <meshStandardMaterial
              color={isTrace ? "#ff3d00" : "#b8b4ab"}
              wireframe={isTrace}
              metalness={0.8}
              roughness={0.3}
              emissive={selectedPart === "lora" || hovered === "lora" ? "#ff3d00" : "#000000"}
              emissiveIntensity={selectedPart === "lora" ? 0.35 : hovered === "lora" ? 0.18 : 0}
            />
          </mesh>
          <mesh position={[0, 0.115, 0.32]}>
            <boxGeometry args={[0.95, 0.015, 0.14]} />
            <meshStandardMaterial color="#ff3d00" roughness={0.4} />
          </mesh>
        </group>

        {/* 4. Drishtipath Dual Stereoscopic Camera Array */}
        <group
          ref={stereoBarRef}
          position={[0.72, 0.24, 0.22]}
          onClick={(e) => handleSelect("stereo", e)}
          onPointerOver={(e) => {
            e.stopPropagation();
            setHovered("stereo");
          }}
          onPointerOut={() => setHovered(null)}
        >
          <mesh>
            <boxGeometry args={[0.85, 0.28, 1.35]} />
            <meshStandardMaterial
              color={isTrace ? "#f2efe9" : "#262522"}
              wireframe={isTrace}
              metalness={0.65}
              roughness={0.35}
              emissive={selectedPart === "stereo" || hovered === "stereo" ? "#ff3d00" : "#000000"}
              emissiveIntensity={selectedPart === "stereo" ? 0.4 : hovered === "stereo" ? 0.2 : 0}
            />
          </mesh>
          {[-0.36, 0.36].map((zOff, idx) => (
            <group key={idx} position={[0.45, 0, zOff]} rotation={[0, 0, Math.PI / 2]}>
              <mesh>
                <cylinderGeometry args={[0.16, 0.18, 0.18, 24]} />
                <meshStandardMaterial
                  color="#3c3a35"
                  wireframe={isTrace}
                  metalness={0.75}
                  roughness={0.25}
                />
              </mesh>
              <mesh position={[0, 0.09, 0]}>
                <cylinderGeometry args={[0.11, 0.11, 0.02, 24]} />
                <meshStandardMaterial
                  color="#111111"
                  metalness={0.95}
                  roughness={0.05}
                />
              </mesh>
            </group>
          ))}
        </group>

        {/* 5. Sub-GHz SMA Brass Connector & Helical Antenna */}
        <group
          ref={antennaRef}
          position={[-1.15, 0.72, -0.55]}
          onClick={(e) => handleSelect("antenna", e)}
          onPointerOver={(e) => {
            e.stopPropagation();
            setHovered("antenna");
          }}
          onPointerOut={() => setHovered(null)}
        >
          <mesh position={[0, -0.52, 0]}>
            <cylinderGeometry args={[0.1, 0.1, 0.22, 6]} />
            <meshStandardMaterial
              color="#c89b54"
              wireframe={isTrace}
              metalness={0.9}
              roughness={0.22}
              emissive={selectedPart === "antenna" || hovered === "antenna" ? "#ff3d00" : "#000000"}
              emissiveIntensity={selectedPart === "antenna" ? 0.35 : hovered === "antenna" ? 0.18 : 0}
            />
          </mesh>
          <mesh position={[0, 0.15, 0]}>
            <cylinderGeometry args={[0.045, 0.065, 1.15, 16]} />
            <meshStandardMaterial
              color={isTrace ? "#ff3d00" : "#242320"}
              wireframe={isTrace}
              roughness={0.45}
              metalness={0.3}
              emissive={selectedPart === "antenna" || hovered === "antenna" ? "#ff3d00" : "#000000"}
              emissiveIntensity={selectedPart === "antenna" ? 0.4 : hovered === "antenna" ? 0.2 : 0}
            />
          </mesh>
          <mesh position={[0, 0.74, 0]}>
            <cylinderGeometry args={[0.048, 0.048, 0.08, 16]} />
            <meshStandardMaterial color="#ff3d00" roughness={0.35} />
          </mesh>
        </group>
      </group>
    </>
  );
}

/**
 * Dedicated In-Layout Interactive 3D Hardware Rig Inspector
 */
export function HeroSingularityCanvas() {
  const sceneCtx = useContext(ThreeSceneContext);
  const canvasWrapRef = useRef(null);
  const contextCleanupRef = useRef(null);
  const [mode, setMode] = useState("assembled");
  const [selectedPart, setSelectedPart] = useState("all");
  const [contextLost, setContextLost] = useState(false);
  const [standaloneCanRender, setStandaloneCanRender] = useState(false);

  useEffect(() => {
    if (sceneCtx) return;
    const isReduced =
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    setStandaloneCanRender(!isReduced && hasWebGL());
  }, [sceneCtx]);

  useEffect(() => {
    return () => {
      contextCleanupRef.current?.();
      contextCleanupRef.current = null;
    };
  }, []);

  const canRender = sceneCtx
    ? !sceneCtx.prefersReduced && sceneCtx.webgl
    : standaloneCanRender;

  const switchMode = (newMode) => {
    playPulse();
    playClick();
    trackEvent("3d_rig_mode_switch", { mode: newMode });
    setMode(newMode);
  };

  const selectSub = (partId) => {
    playClick();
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

      <div
        ref={canvasWrapRef}
        className="aspect-square w-full sm:h-[480px] touch-none cursor-grab active:cursor-grabbing"
      >
        <SceneBoundary>
          <Canvas
            dpr={[1, 2]}
            frameloop="always"
            camera={{ position: [0, 0.45, 5.2], fov: 42 }}
            gl={{
              antialias: true,
              alpha: true,
              powerPreference: "high-performance",
              preserveDrawingBuffer: false,
              toneMapping: THREE.ACESFilmicToneMapping,
              toneMappingExposure: 1.15,
            }}
            onCreated={({ gl }) => {
              contextCleanupRef.current?.();
              const el = gl.domElement;
              const onLost = (e) => {
                e.preventDefault();
                setContextLost(true);
              };
              const onRestored = () => {
                setContextLost(false);
              };
              el.addEventListener("webglcontextlost", onLost);
              el.addEventListener("webglcontextrestored", onRestored);
              contextCleanupRef.current = () => {
                el.removeEventListener("webglcontextlost", onLost);
                el.removeEventListener("webglcontextrestored", onRestored);
              };
            }}
            className="h-full w-full bg-transparent"
          >
            <HardwareRigScene
              mode={mode}
              selectedPart={selectedPart}
              onSelectPart={setSelectedPart}
              containerRef={canvasWrapRef}
            />
          </Canvas>
        </SceneBoundary>
      </div>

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
