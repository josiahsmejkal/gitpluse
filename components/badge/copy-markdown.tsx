"use client";
import Image from "next/image";
import { useId, useState, useSyncExternalStore } from "react";
import { badgeThemes, isBadgeTheme, type BadgeTheme } from "@/lib/badge";

const subscribe = () => () => {};
const getOrigin = () => window.location.origin;
const getServerOrigin = () => "";

export function Copy({ username }: { username: string }) {
  const id = useId();
  const origin = useSyncExternalStore(subscribe, getOrigin, getServerOrigin);
  const [theme, setTheme] = useState<BadgeTheme>("dark");
  const [status, setStatus] = useState("");
  const badgePath = `/api/badge/${encodeURIComponent(username)}?theme=${theme}`;
  const markdown = `[![GitPulse](${origin}${badgePath})](${origin}/u/${encodeURIComponent(username)})`;
  return <div className="badge-builder">
    <label htmlFor={id}>Badge theme</label>
    <select id={id} value={theme} onChange={event => {
      if (isBadgeTheme(event.target.value)) setTheme(event.target.value);
      setStatus("");
    }}>
      {badgeThemes.map(value => <option key={value} value={value}>{value[0].toUpperCase() + value.slice(1)}</option>)}
    </select>
    <div className="badge-preview"><Image src={badgePath} alt={`GitPulse ${theme} badge preview`} width={280} height={64} unoptimized/></div>
    <pre className="code" style={{ whiteSpace: "pre-wrap" }}>{markdown}</pre>
    <button className="primary" disabled={!origin} onClick={async () => {
      try { await navigator.clipboard.writeText(markdown); setStatus("Copied!"); }
      catch { setStatus("Copy unavailable. Select the Markdown above."); }
    }}>Copy Markdown</button>
    <span role="status" className="muted" style={{ marginLeft: 12 }}>{status}</span>
  </div>;
}
