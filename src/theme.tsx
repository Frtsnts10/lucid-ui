"use client";
import { useEffect, useState } from "react";
import { Tabs } from "./nav.js";
import { IconButton } from "./basic.js";
import { Icon, type Size } from "./utils.js";

export type ThemeMode = "light" | "dark" | "system";
const KEY = "velune-theme", EVENT = "velune-theme";

/** The chosen mode, saved for next time and shared by every toggle on the page. */
export function useThemeMode(): [ThemeMode, (m: ThemeMode) => void] {
  const [mode, setMode] = useState<ThemeMode>("system");
  useEffect(() => {
    const read = () => (document.documentElement.dataset.theme as ThemeMode) || "system";
    try {
      const saved = localStorage.getItem(KEY);
      if (saved === "light" || saved === "dark") document.documentElement.dataset.theme = saved;
    } catch {}
    setMode(read());
    const sync = () => setMode(read());
    addEventListener(EVENT, sync);
    return () => removeEventListener(EVENT, sync);
  }, []);
  const set = (next: ThemeMode) => {
    if (next === "system") delete document.documentElement.dataset.theme;
    else document.documentElement.dataset.theme = next;
    try { localStorage.setItem(KEY, next); } catch {}
    dispatchEvent(new Event(EVENT));
  };
  return [mode, set];
}

export function ThemeToggle({ variant = "tabs", label = "Theme", labels = { light: "Light", dark: "Dark", system: "System" }, size }:
  { variant?: "tabs" | "button"; label?: string; labels?: Record<ThemeMode, string>; size?: Size }) {
  const [mode, setMode] = useThemeMode();
  const modes: ThemeMode[] = ["light", "dark", "system"];
  const icon = { light: "sun", dark: "moon", system: "monitor" } as const;
  if (variant === "button") {
    return (
      <IconButton size={size} label={`${label}: ${labels[mode]}`} onClick={() => setMode(modes[(modes.indexOf(mode) + 1) % 3])}>
        <Icon name={icon[mode]} />
      </IconButton>
    );
  }
  return <Tabs size={size} label={label} value={mode} onChange={(v) => setMode(v as ThemeMode)} items={modes.map((m) => ({ value: m, label: labels[m] }))} />;
}
