import { getNextMilestone } from "./streak";
import { pulseMarkPixels } from "./pulse-mark";

export function renderStreakBadge(current: number, longest: number, lastSync?: string) {
  const days = Math.max(0, Math.floor(Number.isFinite(current) ? current : 0));
  const record = Math.max(days, Math.floor(Number.isFinite(longest) ? longest : 0));
  const next = getNextMilestone(days);
  const progress = next ? Math.min(100, Math.round(days / next.days * 100)) : 100;
  const date = lastSync ? new Date(lastSync) : null;
  const updated = date && Number.isFinite(date.getTime()) ? date.toISOString().slice(0, 10) : "not synced";
  const digits: Record<string, string[]> = {
    "0": ["01110", "10001", "10011", "10101", "11001", "10001", "01110"],
    "1": ["00100", "01100", "00100", "00100", "00100", "00100", "01110"],
    "2": ["01110", "10001", "00001", "00010", "00100", "01000", "11111"],
    "3": ["11110", "00001", "00001", "01110", "00001", "00001", "11110"],
    "4": ["00010", "00110", "01010", "10010", "11111", "00010", "00010"],
    "5": ["11111", "10000", "10000", "11110", "00001", "00001", "11110"],
    "6": ["01110", "10000", "10000", "11110", "10001", "10001", "01110"],
    "7": ["11111", "00001", "00010", "00100", "01000", "01000", "01000"],
    "8": ["01110", "10001", "10001", "01110", "10001", "10001", "01110"],
    "9": ["01110", "10001", "10001", "01111", "00001", "00001", "01110"],
  };
  const number = String(days).padStart(2, "0");
  const digitWidth = 6;
  const numberStart = 432 - number.length * digitWidth * 8;
  const cell = (x: number, y: number, fill = "#39d353", opacity = "1", delay?: number, flicker = false) => {
    const reveal = delay === undefined ? "" : `<set attributeName="opacity" to="0" begin="0s" fill="freeze"/><animate attributeName="opacity" values="0;0.55;${opacity}" keyTimes="0;.58;1" calcMode="spline" keySplines=".2 .7 .3 1;.2 .7 .3 1" dur=".42s" begin="${delay.toFixed(2)}s" fill="freeze"/>`;
    const glow = flicker && delay !== undefined
      ? `<animate attributeName="opacity" values=".76;1;.84;1" keyTimes="0;.32;.68;1" calcMode="spline" keySplines=".35 0 .65 1;.35 0 .65 1;.35 0 .65 1" dur="1.9s" begin="${(delay + 0.44).toFixed(2)}s" repeatCount="indefinite"/>`
      : "";
    return `<rect x="${x * 8 + 1}" y="${y * 8 + 1}" width="6" height="6" rx="1.4" fill="${fill}" opacity="${opacity}">${reveal}${glow}</rect>`;
  };
  const mark = pulseMarkPixels.map(([x, y], index) => cell(2 + x, 2 + y, "#39d353", "1", 0.08 + index * 0.035)).join("");
  const score = [...number].map((digit, digitIndex) => digits[digit]
    .flatMap((row, y) => [...row].map((bit, x) => bit === "1"
      ? cell(numberStart / 8 + digitIndex * digitWidth + x, 3 + y, "#39d353", "1", 0.78 + digitIndex * 0.14 + (y * 5 + x) * 0.012)
      : "")).join("")).join("");
  const bar = Array.from({ length: 20 }, (_, index) => {
    const active = index < Math.round(progress / 5);
    return cell(13 + index, 7, "#39d353", active ? "1" : ".2", active ? 0.32 + index * 0.026 : undefined);
  }).join("");
  const flameOuter = ["00100", "01110", "01110", "11111", "11011", "01110", "00100"];
  const flameInner = ["00000", "00000", "00100", "00100", "01110", "00100", "00000"];
  const fire = days > 0 ? flameOuter.flatMap((row, y) => [...row].map((bit, x) => {
    if (bit !== "1") return "";
    const isCore = flameInner[y][x] === "1";
    const delay = 1.18 + (x + y * 5) * 0.018;
    return cell(54 + x, 2 + y, isCore ? "#ffd166" : "#ff8a3d", "1", delay, true);
  })).join("") : "";

  return `<svg xmlns="http://www.w3.org/2000/svg" width="480" height="116" viewBox="0 0 480 116" role="img" aria-label="GitPluse ${days} day commit streak">
<defs>
  <pattern id="grid" width="8" height="8" patternUnits="userSpaceOnUse"><rect x="1" y="1" width="6" height="6" rx="1.4" fill="#34414a" opacity=".55"/></pattern>
  <clipPath id="frame"><rect x="1" y="1" width="478" height="114" rx="15"/></clipPath>
</defs>
<title>GitPluse ${days} day streak, last synced ${updated}</title>
<g clip-path="url(#frame)"><rect width="480" height="116" fill="#10161c"/><rect width="480" height="116" fill="url(#grid)"/></g>
<rect x="1" y="1" width="478" height="114" rx="15" fill="none" stroke="#34414a"/>
${mark}${bar}${fire}
<g font-family="Arial,Helvetica,sans-serif"><text x="105" y="42" fill="#e6edf3" font-size="18" font-weight="700">GitPluse</text>
<text x="105" y="82" fill="#aab7c4" font-size="13">Commit streak · record ${record} ${record === 1 ? "day" : "days"}</text>
<text x="435" y="84" fill="#aab7c4" font-size="13">days</text></g>
${score}
</svg>`;
}
