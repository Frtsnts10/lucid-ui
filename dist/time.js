import { jsx as _jsx, Fragment as _Fragment, jsxs as _jsxs } from "react/jsx-runtime";
// Shared by TimePicker and DateTimePicker; not part of the public API.
export const pad = (n) => String(n).padStart(2, "0");
export function timeColumns({ hour, minute, step, hourLabel, minuteLabel, onHour, onMinute, off }) {
    const by = Math.max(1, step);
    const column = (title, list, chosen, pick, disabled) => (_jsx("div", { role: "group", "aria-label": title, children: list.map((n) => _jsx("button", { type: "button", disabled: disabled?.(n), "aria-pressed": pad(n) === chosen, onClick: () => pick(pad(n)), children: pad(n) }, n)) }));
    return (_jsxs(_Fragment, { children: [column(hourLabel, Array.from({ length: 24 }, (_, i) => i), hour, onHour, off && ((h) => off(h))), column(minuteLabel, Array.from({ length: Math.ceil(60 / by) }, (_, i) => i * by), minute, onMinute, off && ((m) => off(Number(hour ?? 0), m)))] }));
}
