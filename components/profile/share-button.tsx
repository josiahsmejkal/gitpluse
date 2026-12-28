"use client";
import { useState } from "react";

export function ShareButton() {
  const [status, setStatus] = useState("");
  return <span className="share-control">
    <button className="secondary" onClick={async () => {
      try {
        if (navigator.share) await navigator.share({ title: "GitPulse profile", url: window.location.href });
        else { await navigator.clipboard.writeText(window.location.href); setStatus("Link copied."); }
      } catch { setStatus("Sharing unavailable. Copy the URL from your browser."); }
    }}>Share profile</button>
    <span role="status" className="muted">{status}</span>
  </span>;
}
