import { getMilestone, getNextMilestone } from "./streak";

const flame = `<path d="M18 2c2 8 12 12 12 23a13 13 0 0 1-26 0c0-6 4-12 9-16-1 6 1 9 3 11 3-6 4-12 2-18Z"/>`;

function milestoneGraphic(label: string) {
  if (label === "Fire") return `<g transform="translate(515 65) scale(1.15)" fill="#ff7138">${flame}<path d="M18 17c1 5 7 8 7 15a8 8 0 0 1-16 0c0-4 3-8 6-11 0 4 1 6 3 7 2-4 2-8 0-11Z" fill="#ffc857"/></g>`;
  if (label === "Lightning") return `<path d="M547 65 520 94h17l-5 20 28-32h-18z" fill="#f6c453" stroke="#ffe39a" stroke-linejoin="round"/>`;
  if (label === "Crown" || label === "Trophy" || label === "Century") {
    return `<path d="m518 80 10 10 12-16 12 16 10-10-5 27h-34z" fill="#e9b949" stroke="#ffe39a" stroke-linejoin="round"/>`;
  }
  return `<circle cx="540" cy="91" r="14" fill="#39d353" opacity=".8"/><circle cx="535" cy="86" r="4" fill="#a4f5b1"/>`;
}

export function renderStreakBadge(current: number, longest: number, lastSync?: string) {
  const days = Math.max(0, Math.floor(Number.isFinite(current) ? current : 0));
  const record = Math.max(days, Math.floor(Number.isFinite(longest) ? longest : 0));
  const milestone = getMilestone(days);
  const next = getNextMilestone(days);
  const progress = next ? Math.min(100, Math.round(days / next.days * 100)) : 100;
  const date = lastSync ? new Date(lastSync) : null;
  const updated = date && Number.isFinite(date.getTime()) ? date.toISOString().slice(0, 10) : "Not synced";
  const nextLabel = next ? `next ${next.label} at ${next.days}` : "top milestone reached";

  return `<svg xmlns="http://www.w3.org/2000/svg" width="600" height="160" viewBox="0 0 600 160" role="img" aria-label="GitPulse ${days} day commit streak">
<defs>
  <linearGradient id="surface" x1="0" y1="0" x2="1" y2="1"><stop stop-color="#1b2922"/><stop offset="1" stop-color="#10161c"/></linearGradient>
  <linearGradient id="progress" x1="0" y1="0" x2="1" y2="0"><stop stop-color="#238636"/><stop offset="1" stop-color="#56d364"/></linearGradient>
  <pattern id="texture" width="4" height="4" patternUnits="userSpaceOnUse"><path d="M0 3h4" stroke="#7ee787" stroke-opacity=".07"/></pattern>
  <clipPath id="frame"><rect x="1" y="1" width="598" height="158" rx="21"/></clipPath>
</defs>
<g clip-path="url(#frame)"><rect width="600" height="160" fill="url(#surface)"/><rect width="600" height="160" fill="url(#texture)"/></g>
<rect x="1" y="1" width="598" height="158" rx="21" fill="none" stroke="#41634b"/>
<circle cx="37" cy="36" r="18" fill="#203a2a" stroke="#39d353"/>
<g transform="translate(26 22) scale(.7)" fill="#39d353">${flame}</g>
<g font-family="Arial,Helvetica,sans-serif">
  <text x="65" y="36" fill="#e6edf3" font-size="20" font-weight="700">GitPulse</text>
  <text x="65" y="57" fill="#aab7c4" font-size="13">Commit streak · longest ${record} ${record === 1 ? "day" : "days"}</text>
  <text x="30" y="111" fill="#e6edf3" font-size="42" font-weight="800">${days}<tspan dx="4" fill="#7ee787" font-size="20" font-weight="700">${days === 1 ? "Day" : "Days"} Streak</tspan></text>
  <text x="30" y="138" fill="#aab7c4" font-size="12">${milestone.label} · ${nextLabel} · updated ${updated}</text>
</g>
${milestoneGraphic(milestone.label)}
<rect x="30" y="145" width="538" height="5" rx="2.5" fill="#293a30"/>
<rect x="30" y="145" width="${(538 * progress / 100).toFixed(1)}" height="5" rx="2.5" fill="url(#progress)"/>
</svg>`;
}
