"use client";
import { useEffect, useState } from "react";
export function Copy({ username }: { username: string }) {
  const [origin,setOrigin]=useState("");
  const [status,setStatus]=useState("");
  useEffect(()=>setOrigin(window.location.origin),[]);
  const base=origin;
  const markdown=`[![GitPulse](${base}/api/badge/${username})](${base}/${username})`;
  return <div><pre className="code" style={{whiteSpace:"pre-wrap"}}>{markdown}</pre><button className="primary" disabled={!origin} onClick={async()=>{try{await navigator.clipboard.writeText(markdown);setStatus("Copied!");}catch{setStatus("Copy unavailable. Select the Markdown above.");}}}>Copy Markdown</button><span role="status" className="muted" style={{marginLeft:12}}>{status}</span></div>;
}
