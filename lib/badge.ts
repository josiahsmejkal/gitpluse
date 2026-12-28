export const badgeThemes = ["dark", "light", "github", "minimal", "neon", "developer"] as const;
export type BadgeTheme = typeof badgeThemes[number];

export function isBadgeTheme(value: string | null): value is BadgeTheme {
  return badgeThemes.some(theme => theme === value);
}
const palettes: Record<BadgeTheme, { background: string; border: string; text: string; muted: string; accent: string; label: string }> = {
  dark: { background: "#111827", border: "#344154", text: "#f1f5f9", muted: "#a5b4c7", accent: "#5eead4", label: "Public activity" },
  light: { background: "#ffffff", border: "#d0d7de", text: "#1f2328", muted: "#57606a", accent: "#167c36", label: "Public activity" },
  github: { background: "#0d1117", border: "#30363d", text: "#e6edf3", muted: "#8b949e", accent: "#3fb950", label: "GitHub activity" },
  minimal: { background: "#18181b", border: "#3f3f46", text: "#fafafa", muted: "#a1a1aa", accent: "#d4d4d8", label: "Score" },
  neon: { background: "#081c16", border: "#2ea043", text: "#eaffee", muted: "#9bcfa7", accent: "#39ff88", label: "Pulse score" },
  developer: { background: "#17241c", border: "#31583b", text: "#e6edf3", muted: "#a5c4ad", accent: "#7ee787", label: "Developer score" }
};
export function renderBadge(score: number, theme: BadgeTheme = "dark") {
  const p = palettes[theme];
  return `<svg xmlns="http://www.w3.org/2000/svg" width="280" height="64" viewBox="0 0 280 64" role="img" aria-label="GitPulse score ${score} out of 100"><rect x="1" y="1" width="278" height="62" rx="12" fill="${p.background}" stroke="${p.border}"/><path d="M12 34h10l5-13 7 23 6-15 4 5h8" fill="none" stroke="${p.accent}" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/><g font-family="Verdana,Arial,sans-serif"><text x="64" y="28" font-size="16" font-weight="bold" fill="${p.text}">GitPulse</text><text x="64" y="45" font-size="10" fill="${p.muted}">${p.label}</text><text x="263" y="36" text-anchor="end" font-size="18" font-weight="bold" fill="${p.accent}">${score}/100</text></g></svg>`;
}
