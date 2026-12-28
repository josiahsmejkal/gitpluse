"use client";

import { setTheme, useTheme, type Theme } from "./theme-provider";

const choices: { value: Theme; label: string; description: string }[] = [
  { value: "dark", label: "Dark", description: "Deep charcoal surfaces" },
  { value: "light", label: "Light", description: "Bright, clean surfaces" },
  { value: "system", label: "System", description: "Follow your device preference" }
];

export function ThemeSelector() {
  const theme = useTheme();
  return <fieldset className="theme-options">
    <legend>Appearance</legend>
    {choices.map(({ value, label, description }) => <label key={value} className="theme-choice">
      <input type="radio" name="theme" value={value} checked={theme === value} onChange={() => setTheme(value)}/>
      <span className={`theme-swatch ${value}`} aria-hidden="true"/>
      <span><strong>{label}</strong><small>{description}</small></span>
    </label>)}
  </fieldset>;
}
