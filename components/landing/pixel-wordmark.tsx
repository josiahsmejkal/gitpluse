"use client";

import { useLayoutEffect, useRef, useState } from "react";
import { contributionTile } from "@/lib/contribution-cell";
import { wordmarkLayout } from "@/lib/wordmark";

export function PixelWordmark() {
  const frame = useRef<HTMLDivElement>(null);
  const [height, setHeight] = useState(0);

  useLayoutEffect(() => {
    const element = frame.current;
    if (!element) return;
    function measure() {
      if (!element) return;
      const tile = contributionTile(document.documentElement.clientWidth);
      const { rows } = wordmarkLayout(element.getBoundingClientRect().width, tile);
      setHeight((rows + 1) * tile);
      window.dispatchEvent(new Event("gitpluse-wordmark-layout"));
    }
    measure();
    const observer = new ResizeObserver(measure);
    observer.observe(element);
    window.addEventListener("resize", measure);
    return () => { observer.disconnect(); window.removeEventListener("resize", measure); };
  }, []);

  return <div ref={frame} data-contribution-wordmark className="pixel-wordmark" role="img" aria-label="GitPluse"
    style={{ position: "relative", left: "50%", transform: "translateX(-50%)",
      width: "min(calc(100vw - 32px), 1100px)", height: height || 176 }}/>;
}
