"use client";

import { useState } from "react";
import { getMilestone, getNextMilestone } from "@/lib/streak";

type Props = {
  username: string;
  current: number;
  longest: number;
  lastSync: string | null;
  autoSync: boolean;
};

export function StreakCard({ username, current, longest, lastSync, autoSync }: Props) {
  const [enabled, setEnabled] = useState(autoSync);
  const [saving, setSaving] = useState(false);
  const milestone = getMilestone(current);
  const next = getNextMilestone(current);
  const progress = next ? Math.min(100, Math.round(current / next.days * 100)) : 100;
  async function toggle() {
    setSaving(true);
    const response = await fetch("/api/streak/auto-sync", {
      method: "POST", headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ enabled: !enabled }),
    });
    if (response.ok) {
      setEnabled(!enabled);
      window.location.reload();
    }
    setSaving(false);
  }
  return <section className="panel streak-card" id="streak">
    <p className="section-kicker">Commit streak</p><h2>{current} Days</h2>
    <div className="streak-metrics"><span>Longest <strong>{longest}</strong></span><span>Milestone <strong>{milestone.icon} {milestone.label}</strong></span></div>
    <p>Next milestone: <strong>{next ? `${next.icon} ${next.days} Days` : "Top milestone reached"}</strong></p>
    <div className="health-bar" aria-label={`${progress}% progress`}><span style={{ width: `${progress}%` }}/></div>
    <p>{current} / {next?.days ?? current} Days · {progress}%</p>
    {/* eslint-disable-next-line @next/next/no-img-element */}
    <img className="streak-preview" src={`/api/streak-badge/${username}`} alt={`GitPluse ${current} day streak badge`} />
    <p className="muted">Last sync: {lastSync ? new Date(lastSync).toLocaleString() : "Never"}</p>
    <button className="secondary" disabled={saving} onClick={toggle}>{saving ? "Saving…" : enabled ? "Disable Auto Sync" : "Enable Auto Sync"}</button>
  </section>;
}
