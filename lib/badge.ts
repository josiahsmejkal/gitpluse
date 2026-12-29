import { pulseMarkPixels } from "./pulse-mark";

export const badgeThemes = ["dark", "light", "github", "minimal", "neon", "developer"] as const;
export type BadgeTheme = typeof badgeThemes[number];

export function isBadgeTheme(value: string | null): value is BadgeTheme {
  return badgeThemes.some(theme => theme === value);
}
const palettes: Record<BadgeTheme, { background: string; border: string; text: string; muted: string; accent: string; label: string }> = {
  dark: { background: "#10161c", border: "#34414a", text: "#e6edf3", muted: "#aab7c4", accent: "#39d353", label: "Public activity" },
  light: { background: "#ffffff", border: "#d0d7de", text: "#1f2328", muted: "#57606a", accent: "#167c36", label: "Public activity" },
  github: { background: "#0d1117", border: "#30363d", text: "#e6edf3", muted: "#8b949e", accent: "#3fb950", label: "GitHub activity" },
  minimal: { background: "#18181b", border: "#3f3f46", text: "#fafafa", muted: "#a1a1aa", accent: "#d4d4d8", label: "Score" },
  neon: { background: "#081c16", border: "#2ea043", text: "#eaffee", muted: "#9bcfa7", accent: "#39ff88", label: "Pulse score" },
  developer: { background: "#17241c", border: "#31583b", text: "#e6edf3", muted: "#a5c4ad", accent: "#7ee787", label: "Developer score" }
};
const digits: Record<string, string[]> = {
  "0": ["01110", "10001", "10001", "10001", "10001", "10001", "01110"],
  "1": ["00100", "01100", "00100", "00100", "00100", "00100", "01110"],
  "2": ["01110", "10001", "00001", "00010", "00100", "01000", "11111"],
  "3": ["11110", "00001", "00001", "01110", "00001", "00001", "11110"],
  "4": ["00010", "00110", "01010", "10010", "11111", "00010", "00010"],
  "5": ["11111", "10000", "10000", "11110", "00001", "00001", "11110"],
  "6": ["01110", "10000", "10000", "11110", "10001", "10001", "01110"],
  "7": ["11111", "00001", "00010", "00100", "01000", "01000", "01000"],
  "8": ["01110", "10001", "10001", "01110", "10001", "10001", "01110"],
  "9": ["01110", "10001", "10001", "01111", "00001", "00001", "01110"]
};

export function renderBadge(score: number, theme: BadgeTheme = "dark") {
  const p = palettes[theme];
  const value = Math.max(0, Math.min(100, Math.round(Number.isFinite(score) ? score : 0)));
  const number = String(value);
  // Every illuminated square uses the same coordinates and shape as the grid.
  const cell = (column: number, row: number) => {
    const delay = ((column + row * 3) / 100).toFixed(2);
    return `<rect x="${column * 8 + 1}" y="${row * 8 + 1}" width="6" height="6" rx="1.4" fill="${p.accent}"><animate attributeName="opacity" from=".2" to="1" dur=".3s" begin="${delay}s" fill="freeze"/></rect>`;
  };
  const mark = pulseMarkPixels.map(([x, y]) => cell(2 + x, 4 + y)).join("");
  const scoreStart = 54 - number.length * 6;
  const scorePixels = [...number].map((digit, index) => digits[digit]
    .flatMap((row, y) => [...row].map((bit, x) => bit === "1"
      ? cell(scoreStart + index * 6 + x, 4 + y) : "")).join("")).join("");
  const filled = Math.round(value / 100 * 20);
  const bar = Array.from({ length: 20 }, (_, index) => index < filled
    ? cell(13 + index, 7)
    : `<rect x="${(13 + index) * 8 + 1}" y="57" width="6" height="6" rx="1.4" fill="${p.accent}" opacity=".18"/>`
  ).join("");
  return `<svg xmlns="http://www.w3.org/2000/svg" width="480" height="116" viewBox="0 0 480 116" role="img" aria-label="GitPulse score ${value} out of 100">
<defs><pattern id="grid" width="8" height="8" patternUnits="userSpaceOnUse"><rect x="1" y="1" width="6" height="6" rx="1.4" fill="${p.border}" opacity=".24"/></pattern><clipPath id="frame"><rect x="1" y="1" width="478" height="114" rx="15"/></clipPath><linearGradient id="surface" x1="0" y1="0" x2="1" y2="1"><stop stop-color="${p.background}"/><stop offset="1" stop-color="${p.border}" stop-opacity=".65"/></linearGradient></defs>
<g clip-path="url(#frame)"><rect width="480" height="116" fill="${p.background}"/><rect width="480" height="116" fill="url(#surface)" opacity=".35"/><rect width="480" height="116" fill="url(#grid)"/></g>
<rect x="1" y="1" width="478" height="114" rx="15" fill="none" stroke="${p.border}"/>
${mark}<g font-family="Arial,Helvetica,sans-serif"><text x="105" y="42" font-size="18" font-weight="bold" fill="${p.text}">GitPulse</text>
<text x="105" y="82" font-size="13" fill="${p.muted}">${p.label}</text>${bar}${scorePixels}
<text x="435" y="84" font-size="13" fill="${p.muted}">/100</text></g></svg>`;
}
