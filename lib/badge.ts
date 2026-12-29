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
  const pixel = (x: number, y: number, size: number, color: string) => {
    const delay = ((x + y * 2) / 1000).toFixed(3);
    return `<rect x="${x}" y="${y}" width="${size}" height="${size}" rx="1" fill="${color}"><animate attributeName="opacity" from=".15" to="1" dur=".3s" begin="${delay}s" fill="freeze"/></rect>`;
  };
  const mark = ["00000001", "00000010", "10000100", "01001000", "00110000"]
    .flatMap((row, y) => [...row].map((bit, x) => bit === "1" ? pixel(19 + x * 7, 41 + y * 7, 5.5, p.accent) : "")).join("");
  const scoreStart = 424 - number.length * 36;
  const scorePixels = [...number].map((digit, index) => digits[digit]
    .flatMap((row, y) => [...row].map((bit, x) => bit === "1"
      ? pixel(scoreStart + index * 36 + x * 6.5, 31 + y * 8, 5.5, p.accent) : "")).join("")).join("");
  const bar = Array.from({ length: 24 }, (_, index) =>
    `<g opacity="${index < Math.round(value / 100 * 24) ? 1 : .22}">${pixel(89 + index * 7, 56, 5.5, p.accent)}</g>`).join("");
  return `<svg xmlns="http://www.w3.org/2000/svg" width="480" height="116" viewBox="0 0 480 116" role="img" aria-label="GitPulse score ${value} out of 100">
<defs><pattern id="grid" width="9" height="9" patternUnits="userSpaceOnUse"><rect x="1" y="1" width="6" height="6" rx="1.4" fill="${p.border}" opacity=".42"/></pattern><clipPath id="frame"><rect x="1" y="1" width="478" height="114" rx="15"/></clipPath></defs>
<g clip-path="url(#frame)"><rect width="480" height="116" fill="${p.background}"/><rect width="480" height="116" fill="url(#grid)"/></g>
<rect x="1" y="1" width="478" height="114" rx="15" fill="none" stroke="${p.border}"/>
${mark}<g font-family="Arial,Helvetica,sans-serif"><text x="89" y="42" font-size="18" font-weight="bold" fill="${p.text}">GitPulse</text>
<text x="89" y="82" font-size="13" fill="${p.muted}">${p.label}</text>${bar}${scorePixels}
<text x="435" y="84" font-size="13" fill="${p.muted}">/100</text></g></svg>`;
}
