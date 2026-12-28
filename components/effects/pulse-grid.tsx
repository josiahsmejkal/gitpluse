"use client";
import { useEffect, useRef } from "react";

function noise(x: number, y: number) {
  let n = Math.imul(x + 101, 374761393) + Math.imul(y + 53, 668265263);
  n = Math.imul(n ^ (n >>> 13), 1274126177);
  return ((n ^ (n >>> 16)) >>> 0) / 4294967295;
}

export function PulseGrid() {
  const ref = useRef<HTMLCanvasElement>(null);
  useEffect(() => {
    const canvas = ref.current;
    const ctx = canvas?.getContext("2d");
    if (!canvas || !ctx) return;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)");
    let width = 0, height = 0, tile = 0, frame = 0, lastPaint = 0;
    let pattern: CanvasPattern | null = null;
    const start = performance.now();

    function resize() {
      width = window.innerWidth;
      height = window.innerHeight;
      tile = Math.round(Math.max(10, Math.min(width * 0.0118, 22)));
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas!.width = Math.round(width * dpr);
      canvas!.height = Math.round(height * dpr);
      ctx!.setTransform(dpr, 0, 0, dpr, 0, 0);
      const sample = document.createElement("canvas");
      sample.width = sample.height = tile;
      const pen = sample.getContext("2d");
      if (pen) {
        const gap = Math.max(1, Math.round(tile * .1));
        pen.fillStyle = document.documentElement.dataset.theme === "light" ? "#dce7df" : "#151d23";
        pen.beginPath();
        pen.roundRect(1, 1, tile - gap - 1, tile - gap - 1, Math.max(2, tile * .18));
        pen.fill();
        pattern = ctx!.createPattern(sample, "repeat");
      }
      paint(performance.now());
    }

    function paint(now: number) {
      if (!width || !tile) return;
      const c = ctx!;
      const scroll = Math.max(0, window.scrollY);
      const firstRow = Math.floor(scroll / tile);
      const offset = scroll - firstRow * tile;
      const elapsed = (now - start) / 1000;
      const motion = !reduced.matches;
      c.clearRect(0, 0, width, height);
      const light = document.documentElement.dataset.theme === "light";
      c.fillStyle = light ? "#edf3ee" : "#10161c";
      c.fillRect(0, 0, width, height);
      c.save();
      c.translate(0, -offset);
      if (pattern) {
        c.fillStyle = pattern;
        c.fillRect(0, 0, width, height + tile);
      }
      const columns = Math.ceil(width / tile);
      const rows = Math.ceil((height + offset) / tile);
      const gap = Math.max(1, Math.round(tile * .1));
      for (let row = 0; row < rows; row++) {
        const worldRow = firstRow + row;
        for (let col = 0; col < columns; col++) {
          const seed = noise(col, worldRow);
          const edge = Math.max(0, 1 - Math.min(col, columns - 1 - col) / Math.max(3, columns * .12));
          const phase = seed * Math.PI * 2;
          const pulse = motion ? Math.pow((1 + Math.sin(elapsed * (0.65 + seed * 1.2) + phase)) / 2, 4) : seed;
          const intensity = Math.min(1, pulse * (.10 + .58 * edge) + edge * .07);
          if (intensity < .035) continue;
          c.fillStyle = `rgba(${light ? "35, 134, 54" : "57, 211, 83"}, ${intensity.toFixed(3)})`;
          if (intensity > .62) {
            c.shadowColor = `rgba(57, 211, 83, ${(intensity * .45).toFixed(3)})`;
            c.shadowBlur = 5;
          } else {
            c.shadowBlur = 0;
          }
          c.beginPath();
          c.roundRect(col * tile + 1, row * tile + 1, tile - gap - 1, tile - gap - 1, Math.max(2, tile * .18));
          c.fill();
        }
      }
      c.shadowBlur = 0;
      c.restore();
    }
    function tick(now: number) {
      if (now - lastPaint >= 32) {
        paint(now);
        lastPaint = now;
      }
      if (!reduced.matches) frame = requestAnimationFrame(tick);
    }
    function refresh() {
      if (reduced.matches) paint(performance.now());
    }
    function motionChanged() {
      cancelAnimationFrame(frame);
      paint(performance.now());
      if (!reduced.matches) frame = requestAnimationFrame(tick);
    }
    resize();
    if (!reduced.matches) frame = requestAnimationFrame(tick);
    window.addEventListener("resize", resize);
    window.addEventListener("scroll", refresh, { passive: true });
    reduced.addEventListener("change", motionChanged);
    const themeObserver = new MutationObserver(resize);
    themeObserver.observe(document.documentElement, { attributes: true, attributeFilter: ["data-theme"] });
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("resize", resize);
      window.removeEventListener("scroll", refresh);
      reduced.removeEventListener("change", motionChanged);
      themeObserver.disconnect();
    };
  }, []);
  return <canvas ref={ref} className="pulse-grid" aria-hidden="true"/>;
}
