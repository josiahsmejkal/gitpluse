"use client";

import { usePathname } from "next/navigation";
import { useEffect } from "react";

export function ScrollEdges() {
  const pathname = usePathname();
  useEffect(() => {
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)");
    let frame = 0;
    let targets: HTMLElement[] = [];
    const clear = () => {
      for (const element of targets) {
        element.classList.remove("is-scroll-blurred");
        element.style.removeProperty("--scroll-blur");
      }
    };
    const collect = () => {
      clear();
      targets = Array.from(document.querySelectorAll<HTMLElement>(
        ".site-content h1, .site-content h2, .site-content h3, .site-content p, .site-content li, [data-scroll-line]"
      )).filter(element => !element.querySelector("h1, h2, h3, p, li, [data-scroll-line]"));
    };
    const paint = () => {
      frame = 0;
      if (reduced.matches) { clear(); return; }
      const root = document.documentElement;
      const topActive = window.scrollY > 1;
      const bottomActive = root.scrollHeight - root.clientHeight - window.scrollY > 1;
      const range = Math.min(100, window.innerHeight * .14);
      const values = targets.map(element => {
        const rect = element.getBoundingClientRect();
        if (rect.bottom < 0 || rect.top > window.innerHeight || element.contains(document.activeElement)) return 0;
        const distance = Math.min(topActive ? Math.max(0, rect.top) : Infinity,
          bottomActive ? Math.max(0, window.innerHeight - rect.bottom) : Infinity);
        return 14 * Math.pow(Math.max(0, 1 - distance / range), 1.5);
      });
      targets.forEach((element, index) => {
        const blur = values[index];
        element.classList.toggle("is-scroll-blurred", blur > .5);
        if (blur > .5) element.style.setProperty("--scroll-blur", `${blur.toFixed(1)}px`);
        else element.style.removeProperty("--scroll-blur");
      });
    };
    const schedule = () => { if (!frame) frame = requestAnimationFrame(paint); };
    collect();
    schedule();
    const observer = new MutationObserver(() => { collect(); schedule(); });
    const content = document.querySelector(".site-content");
    if (content) observer.observe(content, { childList: true, subtree: true });
    window.addEventListener("scroll", schedule, { passive: true });
    window.addEventListener("resize", schedule);
    reduced.addEventListener("change", schedule);
    return () => {
      cancelAnimationFrame(frame);
      observer.disconnect();
      window.removeEventListener("scroll", schedule);
      window.removeEventListener("resize", schedule);
      reduced.removeEventListener("change", schedule);
      clear();
    };
  }, [pathname]);
  return null;
}
