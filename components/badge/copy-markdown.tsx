"use client";

import Image from "next/image";
import { useState, useSyncExternalStore } from "react";

const subscribe = () => () => {};
const getOrigin = () => window.location.origin;
const getServerOrigin = () => "";

export function Copy({ username }: { username: string }) {
  const origin = useSyncExternalStore(subscribe, getOrigin, getServerOrigin);
  const [status, setStatus] = useState("");
  const name = encodeURIComponent(username);
  const badgePath = `/api/badge/${name}`;
  const markdown = `[![GitPluse](${origin}${badgePath})](${origin}/u/${name})`;

  return <div className="badge-builder">
    <div className="badge-preview"><Image src={badgePath} alt="GitPluse badge preview" width={480} height={116} unoptimized/></div>
    <pre className="code" style={{ whiteSpace: "pre-wrap" }}>{markdown}</pre>
    <button className="primary" disabled={!origin} onClick={async () => {
      try { await navigator.clipboard.writeText(markdown); setStatus("Copied!"); }
      catch { setStatus("Copy unavailable. Select the Markdown above."); }
    }}>Copy Markdown</button>
    <span role="status" className="muted" style={{ marginLeft: 12 }}>{status}</span>
  </div>;
}
