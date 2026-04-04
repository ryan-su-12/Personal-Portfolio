"use client";

import { useEffect, useRef } from "react";
import ForceGraph2D from "react-force-graph-2d";

const nodes = [
  { id: "ryan", label: "Ryan Su", isCenter: true },
  { id: "swe", label: "Software\nEngineering" },
  { id: "ai", label: "AI / ML" },
  { id: "design", label: "Design" },
  { id: "cloud", label: "Cloud &\nDevOps" },
  { id: "open-source", label: "Open\nSource" },
  { id: "product", label: "Product" },
  { id: "systems", label: "Systems" },
];

const links = [
  { source: "ryan", target: "swe" },
  { source: "ryan", target: "ai" },
  { source: "ryan", target: "design" },
  { source: "ryan", target: "cloud" },
  { source: "ryan", target: "open-source" },
  { source: "ryan", target: "product" },
  { source: "ryan", target: "systems" },
];

export default function AboutGraph() {
  const containerRef = useRef<HTMLDivElement>(null);
  const width = containerRef.current?.clientWidth ?? 600;

  return (
    <div ref={containerRef} className="w-full" style={{ height: 340 }}>
      <ForceGraph2D
        width={width || 600}
        height={340}
        backgroundColor="transparent"
        graphData={{ nodes: nodes.map((n) => ({ ...n })), links: links.map((l) => ({ ...l })) }}
        nodeCanvasObject={(node, ctx) => {
          const n = node as typeof nodes[0] & { x: number; y: number };
          if (n.x == null || n.y == null) return;
          const isCenter = n.isCenter;
          const r = isCenter ? 28 : 20;

          // Glow
          const grd = ctx.createRadialGradient(n.x, n.y, r * 0.3, n.x, n.y, r * 1.6);
          grd.addColorStop(0, isCenter ? "rgba(217,119,87,0.25)" : "rgba(255,255,255,0.07)");
          grd.addColorStop(1, "rgba(0,0,0,0)");
          ctx.beginPath();
          ctx.arc(n.x, n.y, r * 1.6, 0, 2 * Math.PI);
          ctx.fillStyle = grd;
          ctx.fill();

          // Circle fill
          ctx.beginPath();
          ctx.arc(n.x, n.y, r, 0, 2 * Math.PI);
          ctx.fillStyle = isCenter ? "rgba(217,119,87,0.15)" : "rgba(255,255,255,0.05)";
          ctx.fill();

          // Circle border
          ctx.strokeStyle = isCenter ? "rgba(217,119,87,0.6)" : "rgba(255,255,255,0.15)";
          ctx.lineWidth = 1.2;
          ctx.stroke();

          // Label
          const lines = n.label.split("\n");
          ctx.fillStyle = isCenter ? "rgba(217,119,87,0.95)" : "rgba(255,255,255,0.7)";
          ctx.font = `${isCenter ? "600" : "500"} ${isCenter ? 7 : 6.5}px Inter, sans-serif`;
          ctx.textAlign = "center";
          ctx.textBaseline = "middle";
          const lineH = 9;
          const startY = n.y - ((lines.length - 1) * lineH) / 2;
          lines.forEach((line, i) => ctx.fillText(line, n.x, startY + i * lineH));
        }}
        nodePointerAreaPaint={(node, color, ctx) => {
          const n = node as { x: number; y: number; isCenter?: boolean };
          const r = n.isCenter ? 28 : 20;
          ctx.beginPath();
          ctx.arc(n.x, n.y, r, 0, 2 * Math.PI);
          ctx.fillStyle = color;
          ctx.fill();
        }}
        linkColor={() => "rgba(255,255,255,0.08)"}
        linkWidth={1}
        enableNodeDrag={true}
        enableZoomInteraction={false}
        cooldownTicks={200}
        d3VelocityDecay={0.6}
        d3AlphaDecay={0.01}
        nodeRelSize={1}
        onEngineStart={(engine: any) => {
          engine.force("link").distance(220).strength(0.02);
          engine.force("charge").strength(-600);
          engine.force("center").strength(0.005);
        }}
      />
    </div>
  );
}
