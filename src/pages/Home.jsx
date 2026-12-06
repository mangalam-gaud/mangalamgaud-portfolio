"use client";

import { useEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";
import {
  ArrowDown,
  ArrowRight,
  ArrowUpRight,
  Download,
  CheckCircle2,
  Cpu,
  Radio,
  Shield,
  Server,
  RotateCcw,
  Zap,
} from "lucide-react";
import { profile, projects } from "@/data.js";
import { HeroSingularityCanvas } from "@/components/ThreeSceneProvider.jsx";
import { RotaryEncoder } from "@/components/RotaryEncoder.jsx";
import { usePageChoreography } from "@/lib/motion.js";
import {
  playClick,
  playPulse,
  playPacketHop,
} from "@/lib/sound.js";
import { trackEvent, trackProjectClick } from "@/lib/analytics.js";

/* ─────────────────────────────────────────────────────────────────── */
/* 1. DRISHTIPATH ASSISTIVE SPATIAL PERCEPTION SCOPE                   */
/* ─────────────────────────────────────────────────────────────────── */
function DrishtipathVisionLab() {
  const canvasRef = useRef(null);
  const [mode, setMode] = useState("rgb"); // rgb, lidar, thermal
  const [telemetry, setTelemetry] = useState({
    x: 160,
    y: 120,
    dist: 1.45,
    conf: 99.2,
    latency: 11.2,
  });

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const motionQuery = window.matchMedia?.("(prefers-reduced-motion: reduce)");
    let reduceMotion = motionQuery?.matches ?? false;

    let animId;
    let target = { x: canvas.width / 2, y: canvas.height / 2 };
    let current = { x: canvas.width / 2, y: canvas.height / 2 };
    let frame = 0;
    let lastTelemetry = { x: Math.round(current.x), y: Math.round(current.y) };

    const drawFrame = () => {
      frame++;

      if (reduceMotion) {
        current.x = target.x;
        current.y = target.y;
      } else {
        current.x += (target.x - current.x) * 0.12;
        current.y += (target.y - current.y) * 0.12;
      }

      const w = canvas.width;
      const h = canvas.height;

      // Matte Anodized Charcoal oscilloscope background
      ctx.fillStyle = mode === "thermal" ? "#1a1310" : "#161513";
      ctx.fillRect(0, 0, w, h);

      // Calibrated drafting gridlines
      ctx.strokeStyle =
        mode === "thermal"
          ? "rgba(255, 61, 0, 0.14)"
          : "rgba(242, 239, 233, 0.08)";
      ctx.lineWidth = 1;

      const step = 40;
      for (let x = 0; x < w; x += step) {
        ctx.beginPath();
        ctx.moveTo(x, 0);
        ctx.lineTo(x, h);
        ctx.stroke();
      }
      for (let y = 0; y < h; y += step) {
        ctx.beginPath();
        ctx.moveTo(0, y);
        ctx.lineTo(w, y);
        ctx.stroke();
      }

      if (mode === "lidar") {
        for (let r = 30; r < 240; r += 36) {
          ctx.beginPath();
          ctx.arc(w / 2, h, r, Math.PI, Math.PI * 2);
          ctx.strokeStyle = "rgba(212, 163, 89, 0.25)";
          ctx.stroke();
        }
        const scanAngle = reduceMotion
          ? Math.PI * 1.5
          : Math.PI + ((Math.sin(frame * 0.03) + 1) / 2) * Math.PI;
        ctx.beginPath();
        ctx.moveTo(w / 2, h);
        ctx.lineTo(
          w / 2 + Math.cos(scanAngle) * 260,
          h + Math.sin(scanAngle) * 260
        );
        ctx.strokeStyle = "rgba(255, 61, 0, 0.75)";
        ctx.lineWidth = 2;
        ctx.stroke();
        ctx.lineWidth = 1;
      } else if (mode === "thermal") {
        const grad = ctx.createRadialGradient(
          current.x,
          current.y,
          10,
          current.x,
          current.y,
          130
        );
        grad.addColorStop(0, "rgba(255, 61, 0, 0.45)");
        grad.addColorStop(0.5, "rgba(212, 163, 89, 0.22)");
        grad.addColorStop(1, "rgba(22, 21, 19, 0)");
        ctx.fillStyle = grad;
        ctx.fillRect(0, 0, w, h);
      }

      // Stereoscopic sensor rays from dual camera array
      ctx.strokeStyle = "rgba(212, 163, 89, 0.38)";
      ctx.setLineDash([4, 4]);
      ctx.beginPath();
      ctx.moveTo(0, h);
      ctx.lineTo(current.x, current.y);
      ctx.moveTo(w, h);
      ctx.lineTo(current.x, current.y);
      ctx.stroke();
      ctx.setLineDash([]);

      // Target bounding reticle
      const boxW = 92;
      const boxH = 74;
      const bx = current.x - boxW / 2;
      const by = current.y - boxH / 2;

      ctx.strokeStyle = mode === "lidar" ? "#d4a359" : "#ff3d00";
      ctx.lineWidth = 2;
      const corner = 12;

      ctx.beginPath();
      ctx.moveTo(bx, by + corner);
      ctx.lineTo(bx, by);
      ctx.lineTo(bx + corner, by);

      ctx.moveTo(bx + boxW - corner, by);
      ctx.lineTo(bx + boxW, by);
      ctx.lineTo(bx + boxW, by + corner);

      ctx.moveTo(bx, by + boxH - corner);
      ctx.lineTo(bx, by + boxH);
      ctx.lineTo(bx + corner, by + boxH);

      ctx.moveTo(bx + boxW - corner, by + boxH);
      ctx.lineTo(bx + boxW, by + boxH);
      ctx.lineTo(bx + boxW, by + boxH - corner);
      ctx.stroke();

      // Center crosshair
      ctx.lineWidth = 1;
      ctx.beginPath();
      ctx.arc(current.x, current.y, 4, 0, Math.PI * 2);
      ctx.fillStyle = "#ff3d00";
      ctx.fill();

      // HUD Label above bounding box
      ctx.fillStyle = "#f2efe9";
      ctx.font = "bold 10px monospace";
      const distVal = (
        0.5 +
        (Math.hypot(current.x - w / 2, current.y - h) / 300) * 3.5
      ).toFixed(2);
      ctx.fillText(`OBSTACLE_LOCK // ${distVal}M`, bx, by - 8);

      const nextX = Math.round(current.x);
      const nextY = Math.round(current.y);
      const moved = nextX !== lastTelemetry.x || nextY !== lastTelemetry.y;
      if ((reduceMotion || frame % 15 === 0) && moved) {
        lastTelemetry = { x: nextX, y: nextY };
        setTelemetry({
          x: nextX,
          y: nextY,
          dist: parseFloat(distVal),
          conf: parseFloat((98.6 + Math.sin(frame * 0.1) * 1.1).toFixed(1)),
          latency: parseFloat((10.8 + Math.cos(frame * 0.08) * 1.4).toFixed(1)),
        });
      }
    };

    const render = () => {
      drawFrame();
      if (!reduceMotion) {
        animId = requestAnimationFrame(render);
      }
    };

    const onPointerMove = (e) => {
      const rect = canvas.getBoundingClientRect();
      if (!rect.width || !rect.height) return;
      target.x = (e.clientX - rect.left) * (canvas.width / rect.width);
      target.y = (e.clientY - rect.top) * (canvas.height / rect.height);
      if (reduceMotion) {
        drawFrame();
      }
    };

    const onMotionChange = (e) => {
      reduceMotion = e.matches;
      cancelAnimationFrame(animId);
      if (reduceMotion) {
        drawFrame();
      } else {
        animId = requestAnimationFrame(render);
      }
    };

    canvas.addEventListener("pointermove", onPointerMove);
    motionQuery?.addEventListener?.("change", onMotionChange);

    if (reduceMotion) {
      drawFrame();
    } else {
      animId = requestAnimationFrame(render);
    }

    return () => {
      cancelAnimationFrame(animId);
      canvas.removeEventListener("pointermove", onPointerMove);
      motionQuery?.removeEventListener?.("change", onMotionChange);
    };
  }, [mode]);

  const switchMode = (newMode) => {
    playClick();
    setMode(newMode);
    trackEvent("drishtipath_sensor_switch", { mode: newMode });
  };

  const handleCanvasKeyDown = (e) => {
    if (e.key === "Enter" || e.key === " ") {
      e.preventDefault();
      const order = ["rgb", "lidar", "thermal"];
      const next = order[(order.indexOf(mode) + 1) % order.length];
      switchMode(next);
    }
  };

  return (
    <div className="flex flex-col gap-4">
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#d5d0c5] pb-3">
        <div className="flex items-center gap-2">
          <span className="h-2 w-2 rounded-full bg-[#ff3d00] animate-pulse" />
          <span className="font-mono text-xs font-bold uppercase tracking-wider text-[#121210]">
            Drishtipath · ToF &amp; BLE Proximity Simulator (Divyangjan)
          </span>
        </div>

        <div
          role="group"
          aria-label="Assistive sensor stream mode"
          className="flex items-center gap-1.5 rounded border border-[#121210] bg-[#ebe8e2] p-1"
        >
          {[
            { id: "rgb", label: "VL53L1X TOF" },
            { id: "lidar", label: "BLE RSSI" },
            { id: "thermal", label: "LORA SX127X" },
          ].map((m) => (
            <button
              key={m.id}
              type="button"
              aria-pressed={mode === m.id}
              aria-label={`Switch sensor stream to ${m.label}`}
              onClick={() => switchMode(m.id)}
              className={`min-h-11 rounded-[2px] px-3 py-1 font-mono text-[10px] font-bold uppercase tracking-wider transition-all duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#c42f00] ${
                mode === m.id
                  ? "bg-[#c83200] text-white"
                  : "text-[#474741] hover:text-[#121210] hover:bg-[#e3dec3]"
              }`}
            >
              {m.label}
            </button>
          ))}
        </div>
      </div>

      {/* Recessed Oscilloscope Viewport */}
      <div className="recessed-viewport relative overflow-hidden">
        <canvas
          ref={canvasRef}
          width={640}
          height={320}
          tabIndex={0}
          onKeyDown={handleCanvasKeyDown}
          aria-label="Drishtipath assistive ultrasonic and LoRa sensor simulation. Move pointer inside to track targets or press Enter or Space to cycle sensor stream mode."
          className="aspect-[2/1] w-full cursor-crosshair focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-[#ff3d00] [touch-action:pan-y]"
        />

        <div className="pointer-events-none absolute bottom-3 left-3 right-3 flex flex-wrap items-center justify-between gap-x-3 gap-y-1 rounded border border-[#302e2b] bg-[#161513]/95 px-3 py-2 font-mono text-[10.5px] text-[#d5d0c5]">
          <div className="flex items-center gap-4">
            <span>
              COORD: <strong className="text-[#ff3d00]">[{telemetry.x}, {telemetry.y}]</strong>
            </span>
            <span>
              RANGE: <strong className="text-[#f2efe9]">{telemetry.dist} m</strong>
            </span>
            <span className="hidden sm:inline">
              SENSOR:{" "}
              <strong className="text-[#d4a359]">
                {mode === "lidar" ? "BLE RSSI" : mode === "thermal" ? "LoRa SX127x" : "VL53L1X ToF"}
              </strong>
            </span>
          </div>
          <div>
            LINK: <strong className="text-[#ff3d00]">LoRa SX127x</strong>
          </div>
        </div>
      </div>
    </div>
  );
}

/* ─────────────────────────────────────────────────────────────────── */
/* 2. STRATAVEX SUB-GHZ LORA MESH TOPOLOGY PLAYGROUND                  */
/* ─────────────────────────────────────────────────────────────────── */
function StratavexMeshLab() {
  const canvasRef = useRef(null);
  const [nodes, setNodes] = useState([
    { id: "GW", x: 320, y: 50, isGateway: true },
    { id: "NODE_01", x: 180, y: 130, isGateway: false },
    { id: "NODE_02", x: 440, y: 140, isGateway: false },
    { id: "NODE_03", x: 140, y: 230, isGateway: false },
    { id: "NODE_04", x: 300, y: 210, isGateway: false },
    { id: "NODE_05", x: 490, y: 240, isGateway: false },
  ]);
  const [transmitting, setTransmitting] = useState(false);
  const pulseRef = useRef(0);
  const nodesRef = useRef(nodes);
  const transmittingRef = useRef(transmitting);
  const transmitTimerRef = useRef(null);
  const drawFrameRef = useRef(null);

  useEffect(() => {
    nodesRef.current = nodes;
    transmittingRef.current = transmitting;
    if (window.matchMedia?.("(prefers-reduced-motion: reduce)")?.matches) {
      drawFrameRef.current?.();
    }
  }, [nodes, transmitting]);

  useEffect(() => {
    return () => {
      if (transmitTimerRef.current) {
        clearTimeout(transmitTimerRef.current);
      }
    };
  }, []);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const motionQuery = window.matchMedia?.("(prefers-reduced-motion: reduce)");
    let reduceMotion = motionQuery?.matches ?? false;
    let animId;
    let frame = 0;

    const drawFrame = () => {
      frame++;
      const currentNodes = nodesRef.current;
      const isTransmitting = transmittingRef.current;

      const w = canvas.width;
      const h = canvas.height;

      ctx.fillStyle = "#161513";
      ctx.fillRect(0, 0, w, h);

      // Subterranean depth grid
      ctx.strokeStyle = "rgba(213, 208, 197, 0.08)";
      ctx.lineWidth = 1;
      for (let y = 60; y < h; y += 60) {
        ctx.beginPath();
        ctx.moveTo(0, y);
        ctx.lineTo(w, y);
        ctx.stroke();

        ctx.fillStyle = "rgba(213, 208, 197, 0.35)";
        ctx.font = "9px monospace";
        ctx.fillText(`DEPTH -${y}M`, 10, y - 5);
      }

      // Draw mesh interconnections
      const activePulse = reduceMotion ? (isTransmitting ? 0.6 : 0) : pulseRef.current;
      currentNodes.forEach((n1, i) => {
        currentNodes.slice(i + 1).forEach((n2) => {
          const dist = Math.hypot(n1.x - n2.x, n1.y - n2.y);
          if (dist < 220) {
            ctx.beginPath();
            ctx.moveTo(n1.x, n1.y);
            ctx.lineTo(n2.x, n2.y);
            ctx.strokeStyle =
              activePulse > 0
                ? `rgba(255, 61, 0, ${0.4 + activePulse * 0.5})`
                : "rgba(212, 163, 89, 0.32)";
            ctx.lineWidth = activePulse > 0 ? 2 : 1;
            ctx.stroke();
          }
        });
      });

      if (!reduceMotion && pulseRef.current > 0) {
        pulseRef.current = Math.max(0, pulseRef.current - 0.015);
      }

      // Draw relay nodes
      currentNodes.forEach((n) => {
        if (!reduceMotion && pulseRef.current > 0) {
          ctx.beginPath();
          ctx.arc(n.x, n.y, 12 + (1 - pulseRef.current) * 35, 0, Math.PI * 2);
          ctx.strokeStyle = `rgba(255, 61, 0, ${pulseRef.current * 0.65})`;
          ctx.stroke();
        }

        ctx.beginPath();
        ctx.arc(n.x, n.y, n.isGateway ? 9 : 6, 0, Math.PI * 2);
        ctx.fillStyle = n.isGateway ? "#ff3d00" : "#f2efe9";
        ctx.fill();

        ctx.strokeStyle = "#121210";
        ctx.lineWidth = 2;
        ctx.stroke();

        ctx.fillStyle = "#f2efe9";
        ctx.font = "bold 9px monospace";
        ctx.fillText(n.id, n.x + 11, n.y + 3);
      });

      if (!reduceMotion && Math.floor(frame) % 90 === 0 && isTransmitting) {
        playPacketHop();
      }
    };

    drawFrameRef.current = drawFrame;

    const render = () => {
      drawFrame();
      if (!reduceMotion) {
        animId = requestAnimationFrame(render);
      }
    };

    const onMotionChange = (e) => {
      reduceMotion = e.matches;
      cancelAnimationFrame(animId);
      if (reduceMotion) {
        drawFrame();
      } else {
        animId = requestAnimationFrame(render);
      }
    };

    motionQuery?.addEventListener?.("change", onMotionChange);

    if (reduceMotion) {
      drawFrame();
    } else {
      animId = requestAnimationFrame(render);
    }

    return () => {
      cancelAnimationFrame(animId);
      drawFrameRef.current = null;
      motionQuery?.removeEventListener?.("change", onMotionChange);
    };
  }, []);

  const handleCanvasClick = (e) => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const rect = canvas.getBoundingClientRect();
    if (!rect.width || !rect.height) return;
    const x = Math.round((e.clientX - rect.left) * (canvas.width / rect.width));
    const y = Math.round((e.clientY - rect.top) * (canvas.height / rect.height));

    playPulse();
    trackEvent("stratavex_node_deploy", {
      node_count: nodesRef.current.length + 1,
    });
    setNodes((prev) => {
      const newId = `NODE_${String(prev.length).padStart(2, "0")}`;
      return [...prev, { id: newId, x, y, isGateway: false }];
    });
  };

  const handleCanvasKeyDown = (e) => {
    if (e.key === "Enter" || e.key === " ") {
      e.preventDefault();
      playPulse();
      const count = nodesRef.current.length;
      trackEvent("stratavex_node_deploy", {
        node_count: count + 1,
      });
      setNodes((prev) => {
        const newId = `NODE_${String(prev.length).padStart(2, "0")}`;
        const x = 120 + ((prev.length * 73) % 400);
        const y = 90 + ((prev.length * 53) % 160);
        return [...prev, { id: newId, x, y, isGateway: false }];
      });
    }
  };

  const handleTransmit = () => {
    playPacketHop();
    trackEvent("stratavex_transmit", { node_count: nodesRef.current.length });
    pulseRef.current = 1.0;
    setTransmitting(true);
    if (transmitTimerRef.current) {
      clearTimeout(transmitTimerRef.current);
    }
    transmitTimerRef.current = setTimeout(() => {
      setTransmitting(false);
      transmitTimerRef.current = null;
    }, 1200);
  };

  const handleReset = () => {
    playClick();
    trackEvent("stratavex_reset");
    setNodes([
      { id: "GW", x: 320, y: 50, isGateway: true },
      { id: "NODE_01", x: 180, y: 130, isGateway: false },
      { id: "NODE_02", x: 440, y: 140, isGateway: false },
      { id: "NODE_03", x: 140, y: 230, isGateway: false },
      { id: "NODE_04", x: 300, y: 210, isGateway: false },
      { id: "NODE_05", x: 490, y: 240, isGateway: false },
    ]);
  };

  return (
    <div className="flex flex-col gap-4">
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#d5d0c5] pb-3">
        <div className="flex items-center gap-2">
          <span className="h-2 w-2 rounded-full bg-[#ff3d00] animate-pulse" />
          <span className="font-mono text-xs font-bold uppercase tracking-wider text-[#121210]">
            Stratavex · Sub-GHz LoRa Mesh Playground
          </span>
        </div>

        <div className="flex items-center gap-2.5">
          <button
            type="button"
            onClick={handleTransmit}
            disabled={transmitting}
            aria-label="Transmit encrypted RF data packet across subterranean LoRa mesh"
            className="btn-signal flex min-h-11 items-center gap-2 px-4 py-1.5 font-mono text-[10.5px] font-bold uppercase tracking-wider disabled:opacity-50"
          >
            <Zap className="h-3.5 w-3.5" />
            <span>{transmitting ? "ROUTING..." : "TRANSMIT PACKET"}</span>
          </button>
          <button
            type="button"
            onClick={handleReset}
            aria-label="Reset mesh nodes to default topology"
            className="btn-putty flex min-h-11 items-center gap-1.5 px-3.5 py-1.5 font-mono text-[10.5px] font-bold"
          >
            <RotateCcw className="h-3.5 w-3.5" />
            <span>RESET</span>
          </button>
        </div>
      </div>

      <div className="recessed-viewport relative overflow-hidden">
        <canvas
          ref={canvasRef}
          width={640}
          height={320}
          tabIndex={0}
          aria-label="Stratavex subterranean LoRa mesh topology simulation. Click anywhere or press Enter or Space to deploy relay nodes."
          onClick={handleCanvasClick}
          onKeyDown={handleCanvasKeyDown}
          className="aspect-[2/1] w-full cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-[#ff3d00] [touch-action:pan-y]"
        />

        <div className="pointer-events-none absolute bottom-3 left-3 right-3 flex flex-wrap items-center justify-between gap-x-3 gap-y-1 rounded border border-[#302e2b] bg-[#161513]/95 px-3 py-2 font-mono text-[10.5px] text-[#d5d0c5]">
          <div className="flex items-center gap-4">
            <span>
              NODES ACTIVE: <strong className="text-[#ff3d00]">{nodes.length}</strong>
            </span>
            <span className="hidden sm:inline text-[#9c9b92]">
              (Click scope to deploy relay nodes)
            </span>
          </div>
          <div>
            BAND: <strong className="text-[#d4a359]">865–867 MHz · SF10–12</strong>
          </div>
        </div>
      </div>
    </div>
  );
}

/* ─────────────────────────────────────────────────────────────────── */
/* 3. PROVING GROUND INSTRUMENT BAY                                    */
/* ─────────────────────────────────────────────────────────────────── */
function BenchtopWaveformStrip({ carrierMhz, txGain }) {
  const waveRef = useRef(null);

  useEffect(() => {
    const canvas = waveRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const motionQuery = window.matchMedia?.("(prefers-reduced-motion: reduce)");
    let reduceMotion = motionQuery?.matches ?? false;
    let animId;
    let phase = 0;

    const drawFrame = () => {
      if (!reduceMotion) {
        phase += 0.08;
      }

      const w = canvas.width;
      const h = canvas.height;
      ctx.fillStyle = "#161513";
      ctx.fillRect(0, 0, w, h);

      // Centerline
      ctx.strokeStyle = "rgba(213, 208, 197, 0.14)";
      ctx.lineWidth = 1;
      ctx.beginPath();
      ctx.moveTo(0, h / 2);
      ctx.lineTo(w, h / 2);
      ctx.stroke();

      // Modulated RF Waveform
      const freqScale = 0.03 + ((carrierMhz - 433) / 482) * 0.12;
      const amp = (txGain / 100) * (h * 0.36);

      ctx.strokeStyle = "#ff3d00";
      ctx.lineWidth = 1.75;
      ctx.beginPath();
      for (let x = 0; x < w; x++) {
        const envelope = Math.sin(x * 0.02 - phase * 0.6);
        const y = h / 2 + Math.sin(x * freqScale + phase) * amp * (0.65 + 0.35 * envelope);
        if (x === 0) ctx.moveTo(x, y);
        else ctx.lineTo(x, y);
      }
      ctx.stroke();
    };

    const draw = () => {
      drawFrame();
      if (!reduceMotion) {
        animId = requestAnimationFrame(draw);
      }
    };

    const onMotionChange = (e) => {
      reduceMotion = e.matches;
      cancelAnimationFrame(animId);
      if (reduceMotion) {
        drawFrame();
      } else {
        animId = requestAnimationFrame(draw);
      }
    };

    motionQuery?.addEventListener?.("change", onMotionChange);

    if (reduceMotion) {
      drawFrame();
    } else {
      animId = requestAnimationFrame(draw);
    }

    return () => {
      cancelAnimationFrame(animId);
      motionQuery?.removeEventListener?.("change", onMotionChange);
    };
  }, [carrierMhz, txGain]);

  return (
    <div className="recessed-viewport relative flex-1 overflow-hidden p-2">
      <div className="mb-1 flex items-center justify-between font-mono text-[9.5px] uppercase tracking-wider text-[#d5d0c5]">
        <span>RF_CARRIER_SCOPE // CH1</span>
        <span className="text-[#ff3d00] font-bold">
          {carrierMhz}.0 MHz · {txGain}% PWR
        </span>
      </div>
      <canvas
        ref={waveRef}
        width={480}
        height={64}
        aria-label="Live modulated RF carrier oscilloscope"
        className="h-16 w-full rounded-[2px]"
      />
    </div>
  );
}

function ProvingGroundSection() {
  const [activeTab, setActiveTab] = useState("drishtipath");
  const [carrierMhz, setCarrierMhz] = useState(868);
  const [txGain, setTxGain] = useState(75);

  return (
    <div className="chassis-card mx-auto w-full max-w-[1440px] p-5 sm:p-7">
      <div className="flex flex-col gap-3 border-b border-[#d5d0c5] pb-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <span className="eyebrow">01 // Interactive Benchtop Lab</span>
          <h2 className="mt-1 font-display text-2xl font-bold tracking-tight text-[#121210] sm:text-3xl">
            Live Hardware &amp; RF Simulations
          </h2>
          <p className="mt-1 max-w-xl text-xs text-[#474741]">
            Inspect real-time edge spatial perception and Sub-GHz LoRa routing.
          </p>
        </div>

        <div
          role="tablist"
          aria-label="Proving Ground simulation modules"
          className="flex w-full flex-wrap items-center gap-1.5 rounded border border-[#121210] bg-[#ebe8e2] p-1 sm:w-auto sm:flex-nowrap sm:gap-2 shrink-0"
        >
          <button
            type="button"
            role="tab"
            id="tab-drishtipath"
            aria-selected={activeTab === "drishtipath"}
            aria-controls="panel-simulation"
            onClick={() => {
              playClick();
              setActiveTab("drishtipath");
              trackEvent("lab_tab_switch", { tab: "drishtipath" });
            }}
            className={`flex min-h-11 flex-1 sm:flex-initial items-center justify-center gap-1.5 sm:gap-2 rounded-[3px] px-2.5 sm:px-4 py-1.5 font-mono text-[10.5px] sm:text-xs font-bold uppercase tracking-wider transition-all duration-150 ${
              activeTab === "drishtipath"
                ? "bg-[#121210] text-[#f2efe9]"
                : "text-[#474741] hover:text-[#121210] hover:bg-[#e3dec3]"
            }`}
          >
            <Cpu className="h-3.5 w-3.5 sm:h-4 sm:w-4 shrink-0" aria-hidden="true" />
            <span>Drishtipath HUD</span>
          </button>
          <button
            type="button"
            role="tab"
            id="tab-stratavex"
            aria-selected={activeTab === "stratavex"}
            aria-controls="panel-simulation"
            onClick={() => {
              playClick();
              setActiveTab("stratavex");
              trackEvent("lab_tab_switch", { tab: "stratavex" });
            }}
            className={`flex min-h-11 flex-1 sm:flex-initial items-center justify-center gap-1.5 sm:gap-2 rounded-[3px] px-2.5 sm:px-4 py-1.5 font-mono text-[10.5px] sm:text-xs font-bold uppercase tracking-wider transition-all duration-150 ${
              activeTab === "stratavex"
                ? "bg-[#121210] text-[#f2efe9]"
                : "text-[#474741] hover:text-[#121210] hover:bg-[#e3dec3]"
            }`}
          >
            <Radio className="h-3.5 w-3.5 sm:h-4 sm:w-4 shrink-0" aria-hidden="true" />
            <span>Stratavex Mesh</span>
          </button>
        </div>
      </div>

      <div className="mt-5 grid grid-cols-1 gap-5 lg:grid-cols-12 lg:items-stretch">
        <div
          id="panel-simulation"
          role="tabpanel"
          aria-labelledby={activeTab === "drishtipath" ? "tab-drishtipath" : "tab-stratavex"}
          className="min-w-0 lg:col-span-8"
        >
          {activeTab === "drishtipath" ? (
            <DrishtipathVisionLab />
          ) : (
            <StratavexMeshLab />
          )}
        </div>

        {/* Tactile Benchtop Rotary Console & Live RF Oscilloscope */}
        <div className="flex flex-col justify-between gap-4 rounded-[4px] border border-[#d5d0c5] bg-[#ebe8e2] p-4 sm:flex-row sm:items-center lg:col-span-4 lg:flex-col lg:items-stretch">
          <div className="flex items-center justify-center gap-5 border-b border-[#d5d0c5] pb-4 sm:border-b-0 sm:border-r sm:pb-0 sm:pr-5 lg:border-r-0 lg:border-b lg:pb-4 lg:pr-0 lg:justify-around">
            <RotaryEncoder
              label="CARRIER_FREQ"
              unit=" MHz"
              value={carrierMhz}
              min={433}
              max={915}
              step={1}
              onChange={setCarrierMhz}
            />
            <RotaryEncoder
              label="TX_GAIN"
              unit="%"
              value={txGain}
              min={10}
              max={100}
              step={5}
              onChange={setTxGain}
            />
          </div>
          <BenchtopWaveformStrip carrierMhz={carrierMhz} txGain={txGain} />
        </div>
      </div>
    </div>
  );
}

/* ─────────────────────────────────────────────────────────────────── */
/* 4. SWISS-EDITORIAL FLAGSHIP SYSTEMS INDEX                           */
/* ─────────────────────────────────────────────────────────────────── */
const FLAGSHIP_SYSTEMS = [
  {
    index: "01",
    slug: "restromart",
    image: "/projects/restromart.jpg",
    title: "RestroMart",
    category: "B2B Procurement · PostgreSQL · Voice AI",
    badge: "Live · Neon + AI",
    desc: "Mumbai B2B kitchen procurement platform with Gate PIN, Khata ledger, SSE chat, and 9-language Voice AI.",
    stats: [
      { label: "Database", val: "15+ PG Tables" },
      { label: "Voice & Backup", val: "9 Languages" },
    ],
    pipeline: ["React 19 PWA", "Express + SSE", "Gemini Live + Backup", "Neon PostgreSQL"],
  },
  {
    index: "02",
    slug: "drishtipath",
    image: "/projects/drishtipath/drishtipath-v2.jpeg",
    title: "Drishtipath",
    category: "Assistive IoT · Navigation",
    badge: "CIIE 1st Place",
    desc: "Wearable ESP32/LoRa spatial guidance for visually impaired users.",
    stats: [
      { label: "Hardware", val: "ESP32-C3 + ToF" },
      { label: "Recognition", val: "CIIE 1st Place" },
    ],
    pipeline: ["BLE (V1)", "LoRa SX127x (V2)", "VL53L1X ToF", "Buzzer Alerts"],
  },
  {
    index: "03",
    slug: "kes-lms",
    image: "/projects/kes-lms.jpg",
    title: "KES LMS",
    category: "Full-Stack · RBAC",
    badge: "3 Portals · PWA",
    desc: "Admin, faculty, and student portals with RBAC, Redis, and offline PWA.",
    stats: [
      { label: "Architecture", val: "3 Role Portals" },
      { label: "Stack", val: "RBAC · PWA" },
    ],
    pipeline: ["React 18", "Express RBAC", "Redis", "PostgreSQL", "Debian"],
  },
  {
    index: "04",
    slug: "stratavex",
    image: "/projects/stratavex.jpg",
    title: "Stratavex",
    category: "Sub-GHz LoRa · Mine IoT",
    badge: "SIH 2026 · SPOC",
    desc: "RP2040 LoRa mine monitoring mesh with Raspberry Pi 5 gateway.",
    stats: [
      { label: "ISM Band", val: "865–867 MHz" },
      { label: "Storage", val: "SQLite + PostGIS" },
    ],
    pipeline: ["RP2040 Edge", "LoRa SF10–SF12", "RPi 5 Gateway", "PostGIS"],
  },
  {
    index: "05",
    slug: "mg-fi",
    image: "/projects/mg-fi.jpg",
    title: "mg-fi Wireless Suite",
    category: "Security · Kali Linux",
    badge: "3-Phase Loop",
    desc: "Automated 802.11 discovery, handshake capture, and key auditing.",
    stats: [
      { label: "Discovery Scan", val: "60 Seconds" },
      { label: "Tooling", val: "aircrack-ng + hashcat" },
    ],
    pipeline: ["MAC Randomise", "airodump-ng", "bully / reaver", "hashcat"],
  },
];

function FlagshipShowcase() {
  return (
    <div className="mx-auto w-full max-w-[1440px]">
      <div className="flex flex-col items-start justify-between gap-4 border-b border-[#121210] pb-6 sm:flex-row sm:items-end">
        <div>
          <span className="eyebrow">02 // Production Archive</span>
          <h2 className="mt-1 font-display text-3xl font-bold tracking-tight text-[#121210] sm:text-4xl">
            Flagship Systems
          </h2>
        </div>
        <Link
          to="/projects"
          onClick={() =>
            trackEvent("cta_click", {
              label: "view_all_12_systems",
              location: "flagship_showcase",
            })
          }
          className="group inline-flex min-h-11 items-center gap-2 font-mono text-xs font-bold uppercase tracking-wider text-[#c42f00] transition-colors hover:text-[#121210]"
        >
          <span>View All {projects.length} Systems</span>
          <ArrowRight className="h-4 w-4 transition-transform duration-150 group-hover:translate-x-1" />
        </Link>
      </div>

      {/* Asymmetric Flush Swiss Chassis Rows */}
      <div className="mt-8 border-t border-[#121210]">
        {FLAGSHIP_SYSTEMS.map((sys) => (
          <div
            key={sys.slug}
            className="group grid grid-cols-1 gap-6 border-b border-[#d5d0c5] py-8 transition-colors hover:bg-[#ebe8e2]/60 lg:grid-cols-12 lg:items-start lg:px-4"
          >
            {/* Left Index + Visual Preview */}
            <div className="lg:col-span-3 space-y-3">
              <div className="flex items-baseline gap-3">
                <span className="font-mono text-3xl font-bold text-[#c42f00]">
                  {sys.index}
                </span>
                <span className="rounded-[2px] border border-[#121210] bg-[#e3dec3] px-2 py-0.5 font-mono text-[10px] font-bold uppercase text-[#121210]">
                  {sys.badge}
                </span>
              </div>
              <span className="block font-mono text-[10.5px] uppercase tracking-wider text-[#474741]">
                {sys.category}
              </span>
              <div className="overflow-hidden rounded-[4px] border border-[#121210] bg-[#161513] aspect-[16/9]">
                <img
                  src={sys.image}
                  alt={`${sys.title} preview`}
                  width={360}
                  height={202}
                  loading="lazy"
                  decoding="async"
                  className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-[1.03]"
                />
              </div>
            </div>

            {/* Middle Title + Description + Architecture Pipeline */}
            <div className="lg:col-span-6">
              <h3 className="font-display text-2xl font-bold text-[#121210] transition-colors group-hover:text-[#c42f00]">
                {sys.title}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-[#474741]">
                {sys.desc}
              </p>

              {/* System Architecture Pipeline */}
              <div className="mt-4 rounded-[3px] border border-[#d5d0c5] bg-[#f6f3ed] p-3">
                <span className="mb-1.5 block font-mono text-[9.5px] font-bold uppercase tracking-wider text-[#121210]">
                  System Architecture Pipeline
                </span>
                <div className="flex flex-wrap items-center gap-1.5 font-mono text-[10px]">
                  {sys.pipeline.map((step, i) => (
                    <span key={step} className="flex items-center gap-1.5">
                      <span className="rounded-[2px] border border-[#d5d0c5] bg-[#f2efe9] px-2 py-0.5 text-[#121210] font-medium">
                        {step}
                      </span>
                      {i < sys.pipeline.length - 1 && (
                        <span className="font-bold text-[#c42f00]">&rarr;</span>
                      )}
                    </span>
                  ))}
                </div>
              </div>
            </div>

            {/* Right Metrics + Deep Dive Link */}
            <div className="flex flex-col justify-between gap-4 lg:col-span-3 lg:items-end lg:text-right">
              <div className="flex gap-6 lg:flex-col lg:gap-3">
                {sys.stats.map((st) => (
                  <div key={st.label}>
                    <span className="block font-mono text-[10px] uppercase text-[#5e5d56]">
                      {st.label}
                    </span>
                    <span className="font-mono text-lg font-bold text-[#121210]">
                      {st.val}
                    </span>
                  </div>
                ))}
              </div>
              <Link
                to={`/projects/${sys.slug}`}
                onClick={() => trackProjectClick(sys.slug, sys.title, "flagship_card")}
                className="btn-putty inline-flex min-h-11 items-center gap-1.5 px-3.5 py-2 font-mono text-[11px] font-bold uppercase tracking-wider"
              >
                <span>View Project</span>
                <ArrowRight className="h-3.5 w-3.5" />
              </Link>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

/* ─────────────────────────────────────────────────────────────────── */
/* 5. TECHNICAL CREED & EXECUTIVE DOSSIER                              */
/* ─────────────────────────────────────────────────────────────────── */
function TechnicalCreedAndDossier() {
  return (
    <div className="mx-auto w-full max-w-[1440px]">
      <div className="chassis-card p-8 sm:p-12">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-2 lg:items-center">
          <div>
            <div className="flex items-center gap-4">
              <img
                src="/mangalam-gaud.webp"
                alt="Mangalam Rajkeshkar Gaud, Full-Stack, Security & IoT Developer at K.E.S. Shroff College"
                width={64}
                height={64}
                loading="lazy"
                decoding="async"
                className="h-14 w-14 sm:h-16 sm:w-16 shrink-0 rounded-[4px] border border-[#121210] bg-[#ebe8e2] object-cover object-top shadow-[0_2px_0_#121210]"
              />
              <div>
                <span className="eyebrow">03 // Engineering Profile</span>
                <h2 className="mt-1 font-display text-2xl font-bold tracking-tight text-[#121210] sm:text-4xl">
                  Background &amp; Stack
                </h2>
              </div>
            </div>
            <p className="mt-4 text-base leading-relaxed text-[#474741]">
              Full-stack PostgreSQL/Redis platforms, encrypted P2P protocols, and Sub-GHz LoRa hardware.
            </p>

            <div className="mt-8 space-y-3 font-mono text-xs text-[#121210]">
              <div className="flex items-center gap-3">
                <CheckCircle2 className="h-4 w-4 text-[#ff3d00] shrink-0" />
                <span>
                  <strong>Academic Foundation:</strong> B.Sc. IT (Peak 9.01 SGPA · 8.11 Avg)
                </span>
              </div>
              <div className="flex items-center gap-3">
                <CheckCircle2 className="h-4 w-4 text-[#ff3d00] shrink-0" />
                <span>
                  <strong>Awards:</strong> CIIE 1st Place &amp; Avishkar 2025 Finalist
                </span>
              </div>
              <div className="flex items-center gap-3">
                <CheckCircle2 className="h-4 w-4 text-[#ff3d00] shrink-0" />
                <span>
                  <strong>Full-Stack:</strong> 3-portal KES LMS (RBAC, Redis, PostgreSQL)
                </span>
              </div>
            </div>

            <div className="mt-10 flex flex-wrap items-center gap-4">
              <Link
                to="/resume"
                onClick={() => {
                  playClick();
                  trackEvent("cta_click", {
                    label: "view_download_resume",
                    location: "dossier",
                  });
                }}
                className="btn-signal flex min-h-11 items-center gap-2 px-6 py-3.5 font-mono text-xs font-bold uppercase tracking-wider"
              >
                <Download className="h-4 w-4" />
                <span>View &amp; Download Résumé</span>
              </Link>
              <Link
                to="/contact"
                onClick={() =>
                  trackEvent("cta_click", {
                    label: "direct_contact_link",
                    location: "dossier",
                  })
                }
                className="btn-putty flex min-h-11 items-center gap-2 px-6 py-3.5 font-mono text-xs font-bold uppercase tracking-wider"
              >
                <span>Direct Contact Link</span>
                <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
          </div>

          <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
            {[
              {
                icon: Cpu,
                title: "Assistive Hardware",
                desc: "ESP32-C3, BLE beacons, VL53L1X ToF sensors",
              },
              {
                icon: Server,
                title: "Full-Stack & Databases",
                desc: "React 19, Express, PostgreSQL, PostGIS, Redis",
              },
              {
                icon: Radio,
                title: "Sub-GHz LoRa IoT",
                desc: "RP2040, 865–867 MHz ISM, Raspberry Pi 5 gateway",
              },
              {
                icon: Shield,
                title: "Security & Crypto",
                desc: "Kali/Python wireless audits, AES-256-GCM, WebRTC",
              },
            ].map((c) => (
              <div
                key={c.title}
                className="rounded-[4px] border border-[#d5d0c5] bg-[#f2efe9] p-5 transition-colors hover:border-[#121210]"
              >
                <c.icon className="h-5 w-5 text-[#c42f00]" />
                <h3 className="mt-3 font-display text-sm font-bold text-[#121210]">
                  {c.title}
                </h3>
                <p className="mt-1 font-mono text-[11px] leading-relaxed text-[#474741]">
                  {c.desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

/* ─────────────────────────────────────────────────────────────────── */
/* MAIN HOMEPAGE COMPONENT                                             */
/* ─────────────────────────────────────────────────────────────────── */
export default function Home() {
  const containerRef = useRef(null);
  usePageChoreography(containerRef);

  return (
    <div
      ref={containerRef}
      className="relative z-10 min-h-screen px-4 pt-26 pb-20 sm:px-6 lg:px-10 space-y-16 sm:space-y-20"
    >
      {/* ── SECTION 1: HERO HARDWARE-EDITORIAL SPLIT ── */}
      <section aria-label="Hero overview" className="mx-auto flex min-h-[min(780px,calc(100dvh-8rem))] max-w-[1440px] flex-col justify-center">
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12">
          {/* Left Typographic Identity Column */}
          <div className="min-w-0 space-y-6 lg:col-span-7">
            <div className="flex flex-wrap items-center gap-3">
              <img
                src="/mangalam-gaud.webp"
                alt="Mangalam Rajkeshkar Gaud — Systems & Security Engineer in Mumbai"
                title="Mangalam Rajkeshkar Gaud — Software, Security & IoT Developer"
                width={64}
                height={64}
                loading="eager"
                fetchPriority="high"
                decoding="async"
                className="h-14 w-14 sm:h-16 sm:w-16 shrink-0 rounded-[4px] border border-[#121210] bg-[#ebe8e2] object-cover object-top shadow-[0_2px_0_#121210]"
              />
              <div className="inline-flex items-center gap-2 rounded-[3px] border border-[#121210] bg-[#e3dec3] px-3 py-1 font-mono text-[11px] font-bold uppercase tracking-wider text-[#121210]">
                <span className="h-2 w-2 rounded-full bg-[#ff3d00]" />
                <span>00 // MUMBAI · PEAK 9.01 SGPA · 8.11 AVG</span>
              </div>
            </div>

            <h1 className="type-hero font-display font-black tracking-tight text-[#121210]">
              MANGALAM
              <br />
              GAUD<span className="text-[#c42f00]">.</span>
            </h1>

            <p className="font-mono text-sm font-bold uppercase tracking-wider text-[#c42f00] sm:text-base">
              Software, Security &amp; Embedded IoT Developer
            </p>

            <p className="max-w-xl font-sans text-base leading-relaxed text-[#474741]">
              Building full-stack web apps, Kali/Python security tools, and ESP32/LoRa IoT hardware in Mumbai.
            </p>

            <div className="flex flex-wrap items-center gap-3.5 pt-2">
              <a
                href="#proving-ground"
                onClick={() =>
                  trackEvent("cta_click", {
                    label: "explore_hardware_lab",
                    location: "hero",
                  })
                }
                className="btn-signal flex min-h-11 items-center gap-2 px-6 py-3.5 font-mono text-xs font-bold uppercase tracking-wider"
              >
                <span>Explore Hardware Lab</span>
                <ArrowDown className="h-4 w-4" />
              </a>

              <Link
                to="/resume"
                onClick={() => {
                  playClick();
                  trackEvent("cta_click", {
                    label: "view_download_resume",
                    location: "hero",
                  });
                }}
                className="btn-putty flex min-h-11 items-center gap-2 px-6 py-3.5 font-mono text-xs font-bold uppercase tracking-wider"
              >
                <Download className="h-4 w-4" />
                <span>View &amp; Download Résumé</span>
              </Link>
            </div>

            <div className="flex flex-wrap items-center gap-x-5 gap-y-2 font-mono text-xs text-[#474741]">
              <a
                href={profile.github}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => trackEvent("cta_click", { label: "hero_github", location: "hero" })}
                className="inline-flex min-h-11 sm:min-h-0 items-center gap-1 font-medium underline decoration-[#d5d0c5] underline-offset-4 transition-colors hover:text-[#c42f00] hover:decoration-[#c42f00]"
              >
                <span>GitHub</span>
                <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
              </a>
              <a
                href={profile.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => trackEvent("cta_click", { label: "hero_linkedin", location: "hero" })}
                className="inline-flex min-h-11 sm:min-h-0 items-center gap-1 font-medium underline decoration-[#d5d0c5] underline-offset-4 transition-colors hover:text-[#c42f00] hover:decoration-[#c42f00]"
              >
                <span>LinkedIn</span>
                <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
              </a>
              <a
                href={`mailto:${profile.email}?subject=${encodeURIComponent("Portfolio Inquiry — Mangalam Gaud")}`}
                onClick={() => trackEvent("cta_click", { label: "hero_mailto", location: "hero" })}
                className="inline-flex min-h-11 sm:min-h-0 items-center gap-1 font-medium underline decoration-[#d5d0c5] underline-offset-4 transition-colors hover:text-[#c42f00] hover:decoration-[#c42f00]"
              >
                <span>{profile.email}</span>
                <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
              </a>
              <Link
                to="/projects"
                onClick={() => {
                  playClick();
                  trackEvent("cta_click", { label: "hero_all_projects", location: "hero" });
                }}
                className="inline-flex min-h-11 sm:min-h-0 items-center gap-1 font-medium text-[#121210] underline decoration-[#d5d0c5] underline-offset-4 transition-colors hover:text-[#c42f00] hover:decoration-[#c42f00]"
              >
                <span>{projects.length} Projects</span>
                <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
              </Link>
            </div>

            {/* Calibrated Telemetry Strip */}
            <div className="grid grid-cols-2 gap-4 border-t border-[#d5d0c5] pt-6 sm:grid-cols-4">
              <div className="min-w-0">
                <span className="block font-mono text-[10px] uppercase tracking-wider text-[#5e5d56]">
                  KES LMS PORTALS
                </span>
                <span className="font-mono text-lg sm:text-xl font-bold whitespace-nowrap text-[#121210]">
                  3 Portals
                </span>
              </div>
              <div className="min-w-0">
                <span className="block font-mono text-[10px] uppercase tracking-wider text-[#5e5d56]">
                  PEAK / AVG SGPA
                </span>
                <span className="font-mono text-lg sm:text-xl font-bold whitespace-nowrap text-[#c42f00]">
                  9.01 / 8.11
                </span>
              </div>
              <div className="min-w-0">
                <span className="block font-mono text-[10px] uppercase tracking-wider text-[#5e5d56]">
                  LORA ISM BAND
                </span>
                <span className="font-mono text-lg sm:text-xl font-bold whitespace-nowrap text-[#121210]">
                  865 MHz
                </span>
              </div>
              <div className="min-w-0">
                <span className="block font-mono text-[10px] uppercase tracking-wider text-[#5e5d56]">
                  SYSTEMS BUILT
                </span>
                <span className="font-mono text-lg sm:text-xl font-bold whitespace-nowrap text-[#121210]">
                  {projects.length}
                </span>
              </div>
            </div>
          </div>

          {/* Right Recessed Matte Anodized 3D Hardware Viewport */}
          <div className="flex justify-center lg:col-span-5">
            <div className="recessed-viewport relative flex w-full max-w-[500px] flex-col gap-2.5 p-3 sm:p-4">
              {/* Silkscreened Instrument Header */}
              <div className="pointer-events-none flex items-center justify-between font-mono text-[9.5px] sm:text-[10px] tracking-widest text-[#d5d0c5]">
                <span>+ RIG_01 // PCB</span>
                <span className="rounded-[2px] border border-[#ff3d00]/50 bg-[#ff3d00]/15 px-2 py-0.5 text-[#ff3d00] font-bold">
                  3D LORA + TOF · RIG
                </span>
                <span className="hidden xs:inline sm:inline">SX1276 +</span>
              </div>

              {/* Interactive 3D Hardware PCB & Sensor Rig */}
              <div className="relative w-full">
                <HeroSingularityCanvas />
              </div>

              {/* Silkscreened Instrument Footer */}
              <div className="pointer-events-none flex items-center justify-between font-mono text-[10px] tracking-widest text-[#9c9b92]">
                <span>+ DRAG_TO_ORBIT</span>
                <span>WEBGL2_CHASSIS +</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── SECTION 2: PROVING GROUND ── */}
      <section id="proving-ground" aria-label="Interactive benchtop hardware lab" className="scroll-mt-28">
        <ProvingGroundSection />
      </section>

      {/* ── SECTION 3: SWISS-EDITORIAL FLAGSHIP SHOWCASE ── */}
      <section aria-label="Flagship systems showcase" className="scroll-mt-28">
        <FlagshipShowcase />
      </section>

      {/* ── SECTION 4: TECHNICAL CREED & EXECUTIVE DOSSIER ── */}
      <section aria-label="Engineering profile and technical stack" className="scroll-mt-28">
        <TechnicalCreedAndDossier />
      </section>
    </div>
  );
}
