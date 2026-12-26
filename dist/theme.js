"use client";
import { jsx as _jsx } from "react/jsx-runtime";
import { useEffect, useState } from "react";
import { Tabs } from "./nav.js";
import { IconButton } from "./basic.js";
import { Icon } from "./utils.js";
const KEY = "velune-theme", EVENT = "velune-theme";
/** The chosen mode, saved for next time and shared by every toggle on the page. */
export function useThemeMode() {
    const [mode, setMode] = useState("system");
    useEffect(() => {
        const read = () => document.documentElement.dataset.theme || "system";
        try {
            const saved = localStorage.getItem(KEY);
            if (saved === "light" || saved === "dark")
                document.documentElement.dataset.theme = saved;
        }
        catch { }
        setMode(read());
        const sync = () => setMode(read());
        addEventListener(EVENT, sync);
        return () => removeEventListener(EVENT, sync);
    }, []);
    const set = (next) => {
        if (next === "system")
            delete document.documentElement.dataset.theme;
        else
            document.documentElement.dataset.theme = next;
        try {
            localStorage.setItem(KEY, next);
        }
        catch { }
        dispatchEvent(new Event(EVENT));
    };
    return [mode, set];
}
export function ThemeToggle({ variant = "tabs", label = "Theme", labels = { light: "Light", dark: "Dark", system: "System" }, size }) {
    const [mode, setMode] = useThemeMode();
    const modes = ["light", "dark", "system"];
    const icon = { light: "sun", dark: "moon", system: "monitor" };
    if (variant === "button") {
        return (_jsx(IconButton, { size: size, label: `${label}: ${labels[mode]}`, onClick: () => setMode(modes[(modes.indexOf(mode) + 1) % 3]), children: _jsx(Icon, { name: icon[mode] }) }));
    }
    return _jsx(Tabs, { size: size, label: label, value: mode, onChange: (v) => setMode(v), items: modes.map((m) => ({ value: m, label: labels[m] })) });
}
