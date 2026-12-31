"use client";

import { useSyncExternalStore } from "react";

export type Theme = "dark" | "light" | "system";
const key = "gitpluse-theme";
const legacyKey = "gitpulse-theme";
const event = "gitpluse-theme-change";

function readTheme(): Theme {
  try {
    const value = localStorage.getItem(key) ?? localStorage.getItem(legacyKey);
    return value === "light" || value === "system" ? value : "dark";
  } catch { return "dark"; }
}

function applyTheme() {
  const theme = readTheme();
  const light = theme === "light" || (theme === "system" && matchMedia("(prefers-color-scheme: light)").matches);
  document.documentElement.dataset.theme = light ? "light" : "dark";
}

function subscribe(notify: () => void) {
  const media = matchMedia("(prefers-color-scheme: light)");
  const update = () => { applyTheme(); notify(); };
  update();
  window.addEventListener(event, update);
  window.addEventListener("storage", update);
  media.addEventListener("change", update);
  return () => {
    window.removeEventListener(event, update);
    window.removeEventListener("storage", update);
    media.removeEventListener("change", update);
  };
}

export function setTheme(theme: Theme) {
  try { localStorage.setItem(key, theme); } catch { return; }
  window.dispatchEvent(new Event(event));
}

export function useTheme() {
  return useSyncExternalStore(subscribe, readTheme, () => "dark" as Theme);
}

export function ThemeProvider() {
  useTheme();
  return null;
}
