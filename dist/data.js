"use client";
import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import { useCallback, useEffect, useLayoutEffect, useRef, useState } from "react";
import { cx, Icon, zoom } from "./utils.js";
import { useDismiss, usePresence } from "./overlay.js";
const day = (y, m, d) => new Date(y, m, d);
const same = (a, b) => !!a && !!b && a.toDateString() === b.toDateString();
export function Calendar({ size, value, onChange, birthDate, min = birthDate ? day(1900, 0, 1) : new Date(), max = birthDate ? new Date() : undefined, monthLabel = "Month", yearLabel = "Year", locale = "id-ID", prevLabel = "Previous month", nextLabel = "Next month" }) {
    const [inner, setInner] = useState(null);
    const selected = value === undefined ? inner : value;
    const [focus, setFocus] = useState(() => {
        const now = new Date();
        return selected ?? (min > now ? min : max && max < now ? max : now);
    });
    const grid = useRef(null);
    const moved = useRef(false);
    const y = focus.getFullYear(), m = focus.getMonth();
    const days = day(y, m + 1, 0).getDate();
    const lead = day(y, m, 1).getDay();
    const first = day(min.getFullYear(), min.getMonth(), min.getDate());
    const off = (d) => d < first || (!!max && d > max);
    const go = (yy, mm) => setFocus(day(yy, mm, Math.min(focus.getDate(), day(yy, mm + 1, 0).getDate())));
    const month = (n) => go(y, m + n);
    const lastYear = (max ?? day(y + 10, 0, 1)).getFullYear();
    useEffect(() => {
        if (moved.current)
            grid.current?.querySelector('[tabindex="0"]')?.focus();
        moved.current = false;
    }, [focus]);
    return (_jsxs("div", { className: cx("lu-calendar", zoom(size)), children: [_jsxs("header", { children: [birthDate ? (_jsxs("strong", { children: [_jsx("select", { "aria-label": monthLabel, value: m, onChange: (e) => go(y, +e.target.value), children: Array.from({ length: 12 }, (_, i) => _jsx("option", { value: i, children: day(2023, i, 1).toLocaleDateString(locale, { month: "short" }) }, i)) }), _jsx("select", { "aria-label": yearLabel, value: y, onChange: (e) => go(+e.target.value, m), children: Array.from({ length: lastYear - min.getFullYear() + 1 }, (_, i) => _jsx("option", { value: lastYear - i, children: lastYear - i }, i)) })] })) : _jsx("strong", { "aria-live": "polite", children: focus.toLocaleDateString(locale, { month: "long", year: "numeric" }) }), _jsx("button", { type: "button", "aria-label": prevLabel, disabled: day(y, m, 0) < first, onClick: () => month(-1), children: _jsx(Icon, { name: "left" }) }), _jsx("button", { type: "button", "aria-label": nextLabel, disabled: !!max && day(y, m + 1, 1) > max, onClick: () => month(1), children: _jsx(Icon, { name: "right" }) })] }), _jsxs("div", { ref: grid, onKeyDown: (e) => {
                    const step = { ArrowLeft: -1, ArrowRight: 1, ArrowUp: -7, ArrowDown: 7 }[e.key];
                    if (!step)
                        return;
                    e.preventDefault();
                    moved.current = true;
                    setFocus(day(y, m, focus.getDate() + step));
                }, children: [Array.from({ length: 7 }, (_, i) => _jsx("small", { "aria-hidden": true, children: day(2023, 0, 1 + i).toLocaleDateString(locale, { weekday: "narrow" }) }, i)), Array.from({ length: lead }, (_, i) => _jsx("span", {}, `b${i}`)), Array.from({ length: days }, (_, i) => {
                        const d = day(y, m, i + 1);
                        return (_jsx("button", { type: "button", tabIndex: i + 1 === focus.getDate() ? 0 : -1, "aria-disabled": off(d) || undefined, "aria-label": d.toLocaleDateString(locale, { dateStyle: "long" }), "aria-pressed": same(d, selected), "aria-current": same(d, new Date()) ? "date" : undefined, onClick: () => { if (off(d))
                                return; setFocus(d); setInner(d); onChange?.(d); }, children: i + 1 }, i));
                    })] }, `${y}-${m}`)] }));
}
export function DatePicker({ label, placeholder = "-", value, onChange, size, ...calendar }) {
    const [inner, setInner] = useState(null);
    const selected = value === undefined ? inner : value;
    const [open, setOpen] = useState(false);
    const close = useCallback(() => setOpen(false), []);
    const ref = useDismiss(open, close);
    const pop = usePresence(open);
    return (_jsxs("div", { className: cx("lu-datepicker", zoom(size)), ref: ref, children: [_jsxs("button", { type: "button", className: "lu-glass lu-field lu-md", "aria-expanded": open, onClick: () => setOpen(!open), children: [_jsx("span", { children: label }), _jsxs("b", { children: [selected ? selected.toLocaleDateString(calendar.locale ?? "id-ID", { dateStyle: "medium" }) : placeholder, _jsx(Icon, { name: "calendar" })] })] }), pop.shown && (_jsx("div", { className: cx("lu-glass lu-pop", pop.leaving), onAnimationEnd: pop.done, children: _jsx(Calendar, { ...calendar, value: selected, onChange: (d) => { setInner(d); onChange?.(d); close(); ref.current?.querySelector("button")?.focus(); } }) }))] }));
}
export function compare(a, b) {
    if (a instanceof Date && b instanceof Date)
        return a.getTime() - b.getTime();
    if (typeof a === "number" && typeof b === "number")
        return a - b;
    return String(a).localeCompare(String(b), undefined, { numeric: true, sensitivity: "base" });
}
export function Table({ columns, rows, rowKey, caption, emptyText = "No data", size, variant = "lined" }) {
    const [sort, setSort] = useState();
    const body = useRef(null);
    const tops = useRef(new WeakMap());
    useLayoutEffect(() => {
        const still = matchMedia("(prefers-reduced-motion: reduce)").matches;
        for (const row of Array.from(body.current?.children ?? [])) {
            const was = tops.current.get(row), now = row.offsetTop;
            if (!still && was !== undefined && was !== now)
                row.animate([{ transform: `translateY(${was - now}px)` }, { transform: "none" }], { duration: 300, easing: "ease-out" });
            tops.current.set(row, now);
        }
    });
    // Empty values stay last in both directions.
    const sorted = !sort ? rows : [...rows].sort((a, b) => {
        const x = a[sort.key], y = b[sort.key];
        if (x == null || y == null)
            return x == null ? (y == null ? 0 : 1) : -1;
        return compare(x, y) * sort.dir;
    });
    return (_jsx("div", { className: cx("lu-glass lu-table", `lu-${variant}`, zoom(size)), children: _jsxs("table", { "aria-label": caption, children: [_jsx("thead", { children: _jsx("tr", { children: columns.map((c) => {
                            const on = sort?.key === c.key ? sort.dir : 0;
                            return (_jsx("th", { scope: "col", "aria-sort": on ? (on === 1 ? "ascending" : "descending") : undefined, children: c.sortable ? (_jsxs("button", { type: "button", onClick: () => setSort({ key: c.key, dir: on === 1 ? -1 : 1 }), children: [c.label, _jsx(Icon, { name: on ? (on === 1 ? "up" : "down") : "sort", size: 14 })] })) : c.label }, c.key));
                        }) }) }), _jsxs("tbody", { ref: body, children: [sorted.map((row) => (_jsx("tr", { children: columns.map((c) => _jsx("td", { children: c.render ? c.render(row) : String(row[c.key] ?? "-") }, c.key)) }, rowKey(row)))), !rows.length && _jsx("tr", { children: _jsx("td", { colSpan: columns.length, children: emptyText }) })] })] }) }));
}
export function Carousel({ size, slides, label, prevLabel = "Previous slide", nextLabel = "Next slide" }) {
    const track = useRef(null);
    const [index, setIndex] = useState(0);
    const go = (i) => track.current?.scrollTo({ left: i * track.current.clientWidth, behavior: matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth" });
    return (_jsxs("section", { className: cx("lu-carousel", zoom(size)), "aria-roledescription": "carousel", "aria-label": label, children: [_jsx("div", { ref: track, tabIndex: 0, onScroll: (e) => setIndex(Math.round(e.currentTarget.scrollLeft / e.currentTarget.clientWidth)), children: slides.map((s, i) => _jsx("div", { role: "group", "aria-label": `${i + 1} / ${slides.length}`, children: s }, i)) }), _jsx("button", { type: "button", className: "lu-glass lu-prev", "aria-label": prevLabel, disabled: index <= 0, onClick: () => go(index - 1), children: _jsx(Icon, { name: "left" }) }), _jsx("button", { type: "button", className: "lu-glass lu-next", "aria-label": nextLabel, disabled: index >= slides.length - 1, onClick: () => go(index + 1), children: _jsx(Icon, { name: "right" }) }), _jsx("span", { "aria-hidden": true, children: slides.map((_, i) => _jsx("i", { className: cx(i === index && "lu-on") }, i)) })] }));
}
export function Countdown({ until, labels = ["days", "hours", "min", "sec"], onDone, size, variant = "boxes" }) {
    const [left, setLeft] = useState(null); // null on the server, avoids hydration mismatch
    const done = useRef(onDone);
    done.current = onDone;
    const end = until.getTime();
    useEffect(() => {
        let timer;
        const tick = () => {
            const s = Math.max(0, Math.ceil((end - Date.now()) / 1000));
            setLeft(s);
            if (!s) {
                clearInterval(timer);
                done.current?.();
            }
        };
        if (end > Date.now())
            timer = setInterval(tick, 1000);
        tick();
        return () => clearInterval(timer);
    }, [end]);
    const s = left ?? 0;
    const parts = [Math.floor(s / 86400), Math.floor(s / 3600) % 24, Math.floor(s / 60) % 60, s % 60];
    return (_jsx("span", { className: cx("lu-countdown", zoom(size)), role: "timer", children: parts.map((n, i) => _jsxs("span", { children: [_jsx("b", { className: variant === "boxes" ? "lu-glass" : undefined, children: String(n).padStart(2, "0") }), _jsx("small", { children: labels[i] })] }, i)) }));
}
