"use client";
import { useEffect, useRef } from "react";
import { contributionCell, contributionTile } from "@/lib/contribution-cell";
import { drawWordmark } from "@/lib/wordmark";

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
    const html = document.documentElement;
    html.classList.remove("entrance-running", "grid-ready", "content-ready");
    const isLanding = Boolean(document.querySelector(".landing-hero"));
    const shouldAnimateEntrance = isLanding && !reduced.matches;
    if (shouldAnimateEntrance) {
      html.classList.add("entrance-running");
    } else {
      html.classList.add("grid-ready", "content-ready");
    }
    const gridTimer = window.setTimeout(() => {
      html.classList.add("grid-ready");
    }, shouldAnimateEntrance ? 2700 : 0);
    const contentTimer = window.setTimeout(() => {
      html.classList.add("content-ready");
      html.classList.remove("entrance-running");
    }, shouldAnimateEntrance ? 3500 : 0);

    function resize() {
      // Match the displayed canvas size, excluding any scrollbar.
      width = canvas!.clientWidth || document.documentElement.clientWidth;
      height = canvas!.clientHeight || window.innerHeight;
      tile = contributionTile(width);
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas!.width = Math.round(width * dpr);
      canvas!.height = Math.round(height * dpr);
      ctx!.setTransform(canvas!.width / width, 0, 0, canvas!.height / height, 0, 0);
      const sample = document.createElement("canvas");
      sample.width = sample.height = tile;
      const pen = sample.getContext("2d");
      if (pen) {
        const { inset, size, radius } = contributionCell(tile);
        pen.fillStyle = document.documentElement.dataset.theme === "light" ? "#dce7df" : "#151d23";
        pen.beginPath();
        pen.roundRect(inset, inset, size, size, radius);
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
      const centerX = (columns - 1) / 2;
      const centerY = firstRow + (rows - 1) / 2;
      const { inset, size, radius } = contributionCell(tile);
      for (let row = 0; row < rows; row++) {
        const worldRow = firstRow + row;
        for (let col = 0; col < columns; col++) {
          const seed = noise(col, worldRow);
          const edge = Math.max(0, 1 - Math.min(col, columns - 1 - col) / Math.max(3, columns * .12));
          const distance = Math.hypot(col - centerX, worldRow - centerY);
          // Each cell gets its own jittered arrival time, with the center favored.
          const arrival = distance * .028 + seed * .72;
          const sinceArrival = elapsed - arrival;
          const waveGlow = motion && sinceArrival >= 0 && sinceArrival < .48
            ? 1 - sinceArrival * 1.45 : 0;
          const waveTrail = motion && sinceArrival >= .48 && sinceArrival < 1.05
            ? .16 * (1 - (sinceArrival - .48) / .57) : 0;
          const phase = seed * Math.PI * 2;
          const pulse = motion ? Math.pow((1 + Math.sin(elapsed * (0.65 + seed * 1.2) + phase)) / 2, 4) : seed;
          const intensity = Math.min(1, pulse * (.10 + .58 * edge) + edge * .07 + waveTrail + waveGlow * .9);
          if (intensity < .035) continue;
          c.fillStyle = `rgba(${light ? "35, 134, 54" : "57, 211, 83"}, ${intensity.toFixed(3)})`;
          if (intensity > .62) {
            c.shadowColor = `rgba(57, 211, 83, ${(intensity * .45).toFixed(3)})`;
            c.shadowBlur = 5;
          } else {
            c.shadowBlur = 0;
          }
          c.beginPath();
          c.roundRect(col * tile + inset, row * tile + inset, size, size, radius);
          c.fill();
        }
      }
      c.shadowBlur = 0;
      const wordmark = document.querySelector<HTMLElement>("[data-contribution-wordmark]");
      if (wordmark) drawWordmark(c, wordmark.getBoundingClientRect(), tile, scroll, firstRow);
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
      // Keep the background in step with native scrolling on every scroll frame.
      const now = performance.now();
      paint(now);
      lastPaint = now;
    }
    function motionChanged() {
      cancelAnimationFrame(frame);
      if (reduced.matches) {
        html.classList.add("grid-ready", "content-ready");
        html.classList.remove("entrance-running");
      }
      paint(performance.now());
      if (!reduced.matches) frame = requestAnimationFrame(tick);
    }
    resize();
    if (!reduced.matches) frame = requestAnimationFrame(tick);
    window.addEventListener("resize", resize);
    window.addEventListener("scroll", refresh, { passive: true });
    const wordmarkChanged = () => paint(performance.now());
    window.addEventListener("gitpluse-wordmark-layout", wordmarkChanged);
    reduced.addEventListener("change", motionChanged);
    const themeObserver = new MutationObserver(resize);
    themeObserver.observe(document.documentElement, { attributes: true, attributeFilter: ["data-theme"] });
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("resize", resize);
      window.removeEventListener("scroll", refresh);
      window.removeEventListener("gitpluse-wordmark-layout", wordmarkChanged);
      reduced.removeEventListener("change", motionChanged);
      themeObserver.disconnect();
      html.classList.add("grid-ready", "content-ready");
      html.classList.remove("entrance-running");
    };
  }, []);
  return <canvas ref={ref} className="pulse-grid" aria-hidden="true"/>;
}
