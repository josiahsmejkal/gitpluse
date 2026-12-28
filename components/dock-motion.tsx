"use client";
import { useRef, type ReactNode, type PointerEvent } from "react";

export function DockMotion({ children }: { children: ReactNode }) {
  const ref = useRef<HTMLElement>(null);
  const frame = useRef(0);
  function move(event: PointerEvent<HTMLElement>) {
    if (event.pointerType === "touch" || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const x = event.clientX;
    cancelAnimationFrame(frame.current);
    frame.current = requestAnimationFrame(() => {
      const dock = ref.current;
      if (!dock) return;
      dock.classList.add("is-magnifying");
      dock.querySelectorAll<HTMLElement>(".social-key").forEach(key => {
        const rect = key.getBoundingClientRect();
        const distance = Math.abs(x - (rect.left + rect.width / 2));
        const strength = Math.exp(-Math.pow(distance / (rect.width * 1.05), 2));
        key.style.setProperty("--dock-scale", String(1 + .3 * strength));
        key.style.setProperty("--dock-lift", `${-11 * strength}px`);
        key.style.setProperty("--dock-glow", String(strength * .3));
      });
    });
  }
  function leave() {
    cancelAnimationFrame(frame.current);
    const dock = ref.current;
    if (!dock) return;
    dock.classList.remove("is-magnifying");
    dock.querySelectorAll<HTMLElement>(".social-key").forEach(key => {
      key.style.removeProperty("--dock-scale");
      key.style.removeProperty("--dock-lift");
      key.style.removeProperty("--dock-glow");
    });
  }
  return <nav ref={ref} className="footer-console social-dock" aria-label="Connect with josiahsmejkal"
    onPointerMove={move} onPointerLeave={leave} onPointerCancel={leave}>{children}</nav>;
}
