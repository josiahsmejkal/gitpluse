import { getMilestone, getNextMilestone } from "./streak";

export function renderStreakBadge(current: number, longest: number, lastSync?: string) {
  const milestone = getMilestone(current);
  const next = getNextMilestone(current);
  const progress = next ? Math.min(100, Math.round(current / next.days * 100)) : 100;
  const updated = lastSync ? new Date(lastSync).toISOString().slice(0, 10) : "Live";
  return `<svg xmlns="http://www.w3.org/2000/svg" width="480" height="128" viewBox="0 0 480 128" role="img" aria-label="GitPulse ${current} day commit streak">
<defs><linearGradient id="s" x1="0" y1="0" x2="1" y2="1"><stop stop-color="#19251f"/><stop offset="1" stop-color="#10161c"/></linearGradient><linearGradient id="g" x1="0" y1="0" x2="1" y2="0"><stop stop-color="#238636"/><stop offset="1" stop-color="#56d364"/></linearGradient><filter id="glow"><feGaussianBlur stdDeviation="3" result="b"/><feMerge><feMergeNode in="b"/><feMergeNode in="SourceGraphic"/></feMerge></filter></defs>
<rect x="1" y="1" width="478" height="126" rx="16" fill="url(#s)" stroke="#34513c"/>
<circle cx="31" cy="31" r="14" fill="#20372a" stroke="#39d353"/><path d="M27 34c-5-7 2-11 4-15 1 5 7 6 7 13 0 5-3 8-7 8-3 0-6-2-7-5 1 1 2 1 3-1z" fill="#39d353" filter="url(#glow)"/>
<g font-family="Arial,Helvetica,sans-serif"><text x="53" y="29" fill="#e6edf3" font-size="16" font-weight="700">GitPulse</text><text x="53" y="47" fill="#8b949e" font-size="11">Commit streak · longest ${longest} days</text>
<text x="25" y="88" fill="#e6edf3" font-size="30" font-weight="800">${current}</text><text x="67" y="88" fill="#7ee787" font-size="17" font-weight="700">${current === 1 ? "Day" : "Days"} Streak</text>
<text x="425" y="86" fill="#e6edf3" font-size="22" text-anchor="end">${milestone.icon}</text><text x="25" y="111" fill="#8b949e" font-size="10">${milestone.label}${next ? ` · next ${next.label} at ${next.days}` : " · top milestone"} · updated ${updated}</text></g>
<rect x="25" y="117" width="430" height="3" rx="2" fill="#26352d"/><rect x="25" y="117" width="${Math.round(430 * progress / 100)}" height="3" rx="2" fill="url(#g)"/></svg>`;
}
