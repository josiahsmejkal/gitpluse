"use client";

import { useEffect, useState } from "react";

export function ScrollEdges() {
  const [scroll, setScroll] = useState({ y: 0, max: 0, height: 0 });
  useEffect(() => {
    let frame = 0;
    const update = () => {
      frame = 0;
      setScroll({
        y: window.scrollY,
        max: Math.max(0, document.documentElement.scrollHeight - window.innerHeight),
        height: window.innerHeight
      });
    };
    const schedule = () => { if (!frame) frame = requestAnimationFrame(update); };
    const observer = new ResizeObserver(schedule);
    observer.observe(document.body);
    window.addEventListener("scroll", schedule, { passive: true });
    window.addEventListener("resize", schedule);
    update();
    return () => {
      cancelAnimationFrame(frame);
      observer.disconnect();
      window.removeEventListener("scroll", schedule);
      window.removeEventListener("resize", schedule);
    };
  }, []);

  const top = scroll.y > 2 ? Math.max(0, 1 - scroll.y / Math.max(1, scroll.height * .75)) : 0;
  const remaining = scroll.max - scroll.y;
  const bottom = remaining > 2 ? Math.max(0, 1 - remaining / Math.max(1, scroll.height * .75)) : 0;
  return <div className="scroll-edges" aria-hidden="true">
    <div className="scroll-edge scroll-edge-top" style={{ opacity: top }}/>
    <div className="scroll-edge scroll-edge-bottom" style={{ opacity: bottom }}/>
  </div>;
}
