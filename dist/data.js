"use client";
import { jsx as _jsx, jsxs as _jsxs, Fragment as _Fragment } from "react/jsx-runtime";
import { useCallback, useEffect, useLayoutEffect, useRef, useState } from "react";
import { cx, Icon, zoom } from "./utils.js";
import { useDismiss, usePresence } from "./overlay.js";
import { Card, Skeleton } from "./basic.js";
import { Checkbox, Search, Select } from "./form.js";
import { Pagination } from "./nav.js";
const day = (y, m, d) => new Date(y, m, d);
const same = (a, b) => !!a && !!b && a.toDateString() === b.toDateString();
export function Calendar({ range, size, value, onChange, birthDate, min = birthDate ? day(1900, 0, 1) : new Date(), max = birthDate ? new Date() : undefined, monthLabel = "Month", yearLabel = "Year", locale = "id-ID", prevLabel = "Previous month", nextLabel = "Next month" }) {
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
    return (_jsxs("div", { className: cx("vl-calendar", zoom(size)), children: [_jsxs("header", { children: [birthDate ? (_jsxs("strong", { children: [_jsx(Select, { label: monthLabel, value: String(m), onChange: (e) => go(y, +e.target.value), options: Array.from({ length: 12 }, (_, i) => ({ value: String(i), label: day(2023, i, 1).toLocaleDateString(locale, { month: "short" }) })) }), _jsx(Select, { label: yearLabel, value: String(y), onChange: (e) => go(+e.target.value, m), options: Array.from({ length: lastYear - min.getFullYear() + 1 }, (_, i) => ({ value: String(lastYear - i), label: String(lastYear - i) })) })] })) : _jsx("strong", { "aria-live": "polite", children: focus.toLocaleDateString(locale, { month: "long", year: "numeric" }) }), _jsx("button", { type: "button", "aria-label": prevLabel, disabled: day(y, m, 0) < first, onClick: () => month(-1), children: _jsx(Icon, { name: "left" }) }), _jsx("button", { type: "button", "aria-label": nextLabel, disabled: !!max && day(y, m + 1, 1) > max, onClick: () => month(1), children: _jsx(Icon, { name: "right" }) })] }), _jsxs("div", { ref: grid, onKeyDown: (e) => {
                    const step = { ArrowLeft: -1, ArrowRight: 1, ArrowUp: -7, ArrowDown: 7 }[e.key];
                    if (!step)
                        return;
                    e.preventDefault();
                    moved.current = true;
                    setFocus(day(y, m, focus.getDate() + step));
                }, children: [Array.from({ length: 7 }, (_, i) => _jsx("small", { "aria-hidden": true, children: day(2023, 0, 1 + i).toLocaleDateString(locale, { weekday: "narrow" }) }, i)), Array.from({ length: lead }, (_, i) => _jsx("span", {}, `b${i}`)), Array.from({ length: days }, (_, i) => {
                        const d = day(y, m, i + 1);
                        return (_jsx("button", { type: "button", tabIndex: i + 1 === focus.getDate() ? 0 : -1, "aria-disabled": off(d) || undefined, "aria-label": d.toLocaleDateString(locale, { dateStyle: "long" }), "aria-pressed": range ? same(d, range.from) || same(d, range.to) : same(d, selected), "data-in": (range?.from && range.to && d > range.from && d < range.to) || undefined, "aria-current": same(d, new Date()) ? "date" : undefined, onClick: () => { if (off(d))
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
    return (_jsxs("div", { className: cx("vl-datepicker", zoom(size)), ref: ref, children: [_jsxs("button", { type: "button", className: "vl-glass vl-field vl-md", "aria-expanded": open, onClick: () => setOpen(!open), children: [_jsx("span", { children: label }), _jsxs("b", { children: [selected ? selected.toLocaleDateString(calendar.locale ?? "id-ID", { dateStyle: "medium" }) : placeholder, _jsx(Icon, { name: "calendar" })] })] }), pop.shown && (_jsx("div", { className: cx("vl-glass vl-pop", pop.leaving), onAnimationEnd: pop.done, children: _jsx(Calendar, { ...calendar, value: selected, onChange: (d) => { setInner(d); onChange?.(d); close(); ref.current?.querySelector("button")?.focus(); } }) }))] }));
}
export function DateRangePicker({ label, placeholder = "-", value, onChange, size, ...calendar }) {
    const [inner, setInner] = useState({ from: null, to: null });
    const range = value ?? inner;
    const [open, setOpen] = useState(false);
    const close = useCallback(() => setOpen(false), []);
    const ref = useDismiss(open, close);
    const pop = usePresence(open);
    const show = (d) => d.toLocaleDateString(calendar.locale ?? "id-ID", { dateStyle: "medium" });
    // First click starts a range, the second ends it. An earlier second click starts over.
    const pick = (d) => {
        const ends = !!range.from && !range.to && d >= range.from;
        const next = ends ? { from: range.from, to: d } : { from: d, to: null };
        setInner(next);
        onChange?.(next);
        if (ends) {
            close();
            ref.current?.querySelector("button")?.focus();
        }
    };
    return (_jsxs("div", { className: cx("vl-datepicker", zoom(size)), ref: ref, children: [_jsxs("button", { type: "button", className: "vl-glass vl-field vl-md", "aria-expanded": open, onClick: () => setOpen(!open), children: [_jsx("span", { children: label }), _jsxs("b", { children: [range.from ? `${show(range.from)} – ${range.to ? show(range.to) : "…"}` : placeholder, _jsx(Icon, { name: "calendar" })] })] }), pop.shown && (_jsx("div", { className: cx("vl-glass vl-pop", pop.leaving), onAnimationEnd: pop.done, children: _jsx(Calendar, { ...calendar, value: range.from, range: range, onChange: pick }) }))] }));
}
export function StatCard({ label, value, change, hint, icon, size }) {
    return (_jsxs(Card, { className: cx("vl-stat", zoom(size)), children: [_jsxs("span", { children: [label, icon && _jsx(Icon, { name: icon })] }), _jsx("strong", { children: value }), (change !== undefined || hint) && (_jsxs("small", { children: [change !== undefined && (_jsxs("b", { className: change < 0 ? "vl-tone-danger" : "vl-tone-success", children: [_jsx(Icon, { name: change < 0 ? "arrowDown" : "arrowUp", size: 14 }), change > 0 && "+", change, "%"] })), hint] }))] }));
}
export function List({ items, label, size }) {
    return (_jsx("ul", { className: cx("vl-glass vl-list", zoom(size)), "aria-label": label, children: items.map((item, i) => {
            const body = (_jsxs(_Fragment, { children: [item.leading, _jsxs("span", { children: [_jsx("strong", { children: item.title }), item.description && _jsx("small", { children: item.description })] }), item.trailing] }));
            return (_jsx("li", { children: item.href ? _jsx("a", { href: item.href, onClick: item.onClick, children: body })
                    : item.onClick ? _jsx("button", { type: "button", onClick: item.onClick, children: body }) : _jsx("div", { children: body }) }, item.key ?? i));
        }) }));
}
export function compare(a, b) {
    if (a instanceof Date && b instanceof Date)
        return a.getTime() - b.getTime();
    if (typeof a === "number" && typeof b === "number")
        return a - b;
    return String(a).localeCompare(String(b), undefined, { numeric: true, sensitivity: "base" });
}
export function Table({ columns, rows, rowKey, caption, emptyText = "No data", size, variant = "lined", searchable, searchLabel = "Search", pageSize, selectable, selected, onSelect, selectLabel = "Select row", selectAllLabel = "Select all", actions, actionsLabel = "Actions", onRowClick, rowClassName, loading, empty }) {
    const width = columns.length + (selectable ? 1 : 0) + (actions ? 1 : 0);
    // A click or key on a control inside the row belongs to that control.
    const fromControl = (target, row) => {
        const hit = target.closest("button, a, input, label, select, textarea, [role=button]");
        return !!hit && row.contains(hit);
    };
    const [sort, setSort] = useState();
    // Empty values stay last in both directions.
    const sorted = !sort ? rows : [...rows].sort((a, b) => {
        const x = a[sort.key], y = b[sort.key];
        if (x == null || y == null)
            return x == null ? (y == null ? 0 : 1) : -1;
        return compare(x, y) * sort.dir;
    });
    const [query, setQuery] = useState("");
    const [page, setPage] = useState(1);
    const [inner, setInner] = useState([]);
    const picked = selected ?? inner;
    const pick = (keys) => { setInner(keys); onSelect?.(keys); };
    const q = query.trim().toLowerCase();
    const found = q ? sorted.filter((row) => columns.some((c) => String(row[c.key] ?? "").toLowerCase().includes(q))) : sorted;
    const pages = pageSize ? Math.max(1, Math.ceil(found.length / pageSize)) : 1;
    const at = Math.min(page, pages);
    const shown = pageSize ? found.slice((at - 1) * pageSize, at * pageSize) : found;
    // "Select all" covers every row that matches the search, on all pages.
    const keys = found.map(rowKey);
    const all = keys.length > 0 && keys.every((k) => picked.includes(k));
    // Motion: sorted rows glide, a new page slides in, and the height eases when the row count changes.
    const body = useRef(null);
    const tops = useRef(new WeakMap());
    const before = useRef({ page: at, height: 0 });
    useLayoutEffect(() => {
        const tbody = body.current;
        if (!tbody)
            return;
        const still = matchMedia("(prefers-reduced-motion: reduce)").matches;
        const box = tbody.closest(".vl-table");
        const was = before.current, height = box.offsetHeight;
        const turn = Math.sign(at - was.page);
        before.current = { page: at, height };
        for (const row of Array.from(tbody.children)) {
            const top = tops.current.get(row), now = row.offsetTop;
            tops.current.set(row, now);
            if (still)
                continue;
            if (turn)
                row.animate([{ opacity: 0, transform: `translateX(${turn * 24}px)` }, { opacity: 1, transform: "none" }], { duration: 300, easing: "ease-out" });
            else if (top !== undefined && top !== now)
                row.animate([{ transform: `translateY(${top - now}px)` }, { transform: "none" }], { duration: 300, easing: "ease-out" });
        }
        if (!still && was.height && was.height !== height)
            box.animate([{ height: `${was.height}px`, overflowY: "hidden" }, { height: `${height}px`, overflowY: "hidden" }], { duration: 300, easing: "ease-out" });
    });
    const table = (_jsx("div", { className: cx("vl-glass vl-table", `vl-${variant}`, zoom(size)), children: _jsxs("table", { "aria-label": caption, children: [_jsx("thead", { children: _jsxs("tr", { children: [selectable && (_jsx("th", { scope: "col", children: _jsx(Checkbox, { label: _jsx("span", { className: "vl-sr", children: selectAllLabel }), checked: all, onChange: () => pick(all ? picked.filter((k) => !keys.includes(k)) : [...new Set([...picked, ...keys])]) }) })), columns.map((c) => {
                                const on = sort?.key === c.key ? sort.dir : 0;
                                return (_jsx("th", { scope: "col", "aria-sort": on ? (on === 1 ? "ascending" : "descending") : undefined, children: c.sortable ? (_jsxs("button", { type: "button", onClick: () => setSort({ key: c.key, dir: on === 1 ? -1 : 1 }), children: [c.label, _jsx(Icon, { name: on ? (on === 1 ? "up" : "down") : "sort", size: 14 })] })) : c.label }, c.key));
                            }), actions && _jsx("th", { scope: "col", className: "vl-actions-cell", children: _jsx("span", { className: "vl-sr", children: actionsLabel }) })] }) }), _jsxs("tbody", { ref: body, "aria-busy": loading || undefined, children: [loading && Array.from({ length: pageSize || 3 }, (_, i) => (_jsx("tr", { children: Array.from({ length: width }, (_, c) => _jsx("td", { children: _jsx(Skeleton, {}) }, c)) }, `loading-${i}`))), !loading && shown.map((row) => {
                            const key = rowKey(row);
                            return (_jsxs("tr", { className: cx(picked.includes(key) && "vl-picked", onRowClick && "vl-clickable", typeof rowClassName === "function" ? rowClassName(row) : rowClassName), tabIndex: onRowClick ? 0 : undefined, onClick: onRowClick && ((e) => { if (!fromControl(e.target, e.currentTarget))
                                    onRowClick(row); }), onKeyDown: onRowClick && ((e) => { if (e.key === "Enter" && e.target === e.currentTarget)
                                    onRowClick(row); }), children: [selectable && (_jsx("td", { children: _jsx(Checkbox, { label: _jsxs("span", { className: "vl-sr", children: [selectLabel, " ", key] }), checked: picked.includes(key), onChange: () => pick(picked.includes(key) ? picked.filter((k) => k !== key) : [...picked, key]) }) })), columns.map((c) => _jsx("td", { children: c.render ? c.render(row) : String(row[c.key] ?? "-") }, c.key)), actions && _jsx("td", { className: "vl-actions-cell", children: actions(row) })] }, key));
                        }), !loading && !found.length && _jsx("tr", { children: _jsx("td", { colSpan: width, children: empty ?? emptyText }) })] })] }) }));
    if (!searchable && !pageSize)
        return table;
    return (_jsxs("div", { className: "vl-datatable", children: [searchable && _jsx(Search, { label: searchLabel, value: query, onChange: (e) => { setQuery(e.target.value); setPage(1); } }), table, pages > 1 && _jsx(Pagination, { page: at, count: pages, onChange: setPage })] }));
}
export function Carousel({ size, slides, label, prevLabel = "Previous slide", nextLabel = "Next slide", autoPlay, pauseLabel = "Pause", playLabel = "Play" }) {
    const track = useRef(null);
    const [index, setIndex] = useState(0);
    const go = (i) => track.current?.scrollTo({ left: i * track.current.clientWidth, behavior: matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth" });
    const [paused, setPaused] = useState(false);
    const [held, setHeld] = useState(false); // pointer or keyboard is on the carousel
    useEffect(() => setPaused(matchMedia("(prefers-reduced-motion: reduce)").matches), []);
    useEffect(() => {
        if (!autoPlay || paused || held || slides.length < 2)
            return;
        const t = setTimeout(() => { if (!document.hidden)
            go((index + 1) % slides.length); }, autoPlay);
        return () => clearTimeout(t);
    }, [autoPlay, paused, held, index, slides.length]);
    return (_jsxs("section", { className: cx("vl-carousel", zoom(size)), "aria-roledescription": "carousel", "aria-label": label, onMouseEnter: () => setHeld(true), onMouseLeave: () => setHeld(false), onFocus: (e) => setHeld(e.target.matches(":focus-visible")), onBlur: () => setHeld(false), children: [_jsx("div", { ref: track, tabIndex: 0, onScroll: (e) => setIndex(Math.round(e.currentTarget.scrollLeft / e.currentTarget.clientWidth)), children: slides.map((s, i) => _jsx("div", { role: "group", "aria-label": `${i + 1} / ${slides.length}`, children: s }, i)) }), _jsx("button", { type: "button", className: "vl-glass vl-prev", "aria-label": prevLabel, disabled: index <= 0, onClick: () => go(index - 1), children: _jsx(Icon, { name: "left" }) }), _jsx("button", { type: "button", className: "vl-glass vl-next", "aria-label": nextLabel, disabled: index >= slides.length - 1, onClick: () => go(index + 1), children: _jsx(Icon, { name: "right" }) }), !!autoPlay && _jsx("button", { type: "button", className: "vl-glass vl-play", "aria-label": paused ? playLabel : pauseLabel, onClick: () => setPaused(!paused), children: _jsx(Icon, { name: paused ? "play" : "pause", size: 16 }) }), _jsx("span", { "aria-hidden": true, children: slides.map((_, i) => _jsx("i", { className: cx(i === index && "vl-on") }, i)) })] }));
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
    return (_jsx("span", { className: cx("vl-countdown", zoom(size)), role: "timer", children: parts.map((n, i) => _jsxs("span", { children: [_jsx("b", { className: variant === "boxes" ? "vl-glass" : undefined, children: String(n).padStart(2, "0") }), _jsx("small", { children: labels[i] })] }, i)) }));
}
