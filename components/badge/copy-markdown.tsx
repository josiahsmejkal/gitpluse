"use client";
import { useState, useSyncExternalStore } from "react";
const subscribe = () => () => {};
const getOrigin = () => window.location.origin;
const getServerOrigin = () => "";
export function Copy({ username }: { username: string }) {
  const origin=useSyncExternalStore(subscribe,getOrigin,getServerOrigin);
  const [status,setStatus]=useState("");
  const base=origin;
  const markdown=`[![GitPulse](${base}/api/badge/${username})](${base}/u/${username})`;
  return <div><pre className="code" style={{whiteSpace:"pre-wrap"}}>{markdown}</pre><button className="primary" disabled={!origin} onClick={async()=>{try{await navigator.clipboard.writeText(markdown);setStatus("Copied!");}catch{setStatus("Copy unavailable. Select the Markdown above.");}}}>Copy Markdown</button><span role="status" className="muted" style={{marginLeft:12}}>{status}</span></div>;
}
