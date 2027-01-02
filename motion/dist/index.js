"use client";
import { jsx as _jsx, Fragment as _Fragment } from "react/jsx-runtime";
import { Children, createContext, createElement, forwardRef, isValidElement, useContext, useEffect, useLayoutEffect, useRef, useState, } from "react";
import { spring } from "./spring.js";
export { spring };
const reduced = () => typeof matchMedia === "function" && matchMedia("(prefers-reduced-motion: reduce)").matches;
const px = (v) => (typeof v === "number" ? `${v}px` : v);
const deg = (v) => (typeof v === "number" ? `${v}deg` : v);
// x, y, scale and rotate use their own CSS properties, which leaves `transform` free for layout animation
function toStyle({ x, y, scale, rotate, ...rest }) {
    const style = { ...rest };
    if (x !== undefined || y !== undefined)
        style.translate = `${px(x ?? 0)} ${px(y ?? 0)}`;
    if (scale !== undefined)
        style.scale = String(scale);
    if (rotate !== undefined)
        style.rotate = deg(rotate);
    return style;
}
const cssName = (key) => (key.startsWith("--") ? key : key.replace(/[A-Z]/g, (c) => `-${c.toLowerCase()}`));
const unitless = /^(opacity|scale|z-index|flex|flex-grow|flex-shrink|order|font-weight|line-height|--.*)$/;
const write = (el, key, value) => {
    const name = cssName(key);
    if (value === undefined || value === "")
        el.style.removeProperty(name);
    else
        el.style.setProperty(name, typeof value === "number" && !unitless.test(name) ? `${value}px` : String(value));
};
const canLinear = () => typeof CSS !== "undefined" && CSS.supports("animation-timing-function", "linear(0, 1)");
function timing(t = {}, extraDelay = 0) {
    if (reduced())
        return { duration: 0 };
    const delay = ((t.delay ?? 0) + extraDelay) * 1000;
    const useSpring = t.type ? t.type === "spring" : t.duration === undefined && t.ease === undefined;
    if (useSpring) {
        const s = spring(t);
        return { delay, duration: s.duration, easing: canLinear() ? s.easing : "cubic-bezier(.2, .9, .3, 1.2)" };
    }
    return { delay, duration: (t.duration ?? 0.3) * 1000, easing: t.ease ?? "cubic-bezier(.22, 1, .36, 1)" };
}
/** Sets the element to `style` and animates there from wherever it is now, so an interrupted animation never jumps. */
function morph(el, running, style, keys, options) {
    const names = [...keys].map(cssName);
    const read = () => { const c = getComputedStyle(el); return Object.fromEntries(names.map((n) => [n, c.getPropertyValue(n)])); };
    const from = read();
    running.current?.cancel();
    for (const key of keys)
        write(el, key, style[key]);
    const to = read();
    // computed values of "none" cannot be interpolated with lengths
    const rest = { translate: "0px 0px", scale: "1", rotate: "0deg" };
    const frame = (v) => Object.fromEntries(names.map((n) => [n.startsWith("--") ? n : n.replace(/-([a-z])/g, (_, c) => c.toUpperCase()), v[n] === "none" && rest[n] ? rest[n] : v[n]]));
    running.current = el.animate([frame(from), frame(to)], { ...options, fill: "backwards" });
    return running.current;
}
const PresenceContext = createContext(null);
const DelayContext = createContext(0);
function useMotion(props) {
    const { initial, animate, exit, transition, whileHover, whileTap, whileInView, viewportOnce = true, layout, drag, dragConstraints, dragElastic = 0.2, dragMomentum = true, dragSnapToOrigin, onDragStart, onDragEnd } = props;
    const presence = useContext(PresenceContext);
    const stagger = useContext(DelayContext);
    const node = useRef(null);
    const running = useRef(null);
    const moving = useRef(null);
    const place = useRef(null);
    const keys = useRef(new Set());
    const pose = useRef({ x: 0, y: 0 });
    const [hover, setHover] = useState(false);
    const [tap, setTap] = useState(false);
    const [seen, setSeen] = useState(false);
    const present = presence?.present ?? true;
    const target = !present && exit ? exit
        : { ...animate, ...(seen ? whileInView : {}), ...(hover ? whileHover : {}), ...(tap ? whileTap : {}) };
    const [first] = useState(() => toStyle(initial === false ? { ...animate } : { ...animate, ...initial }));
    const mounted = useRef(false);
    const signature = JSON.stringify(target) + present;
    const hasExit = !!exit;
    useLayoutEffect(() => (hasExit ? presence?.register() : undefined), [hasExit]);
    useLayoutEffect(() => {
        const el = node.current;
        if (!el)
            return;
        const style = toStyle(target);
        // a dragged element keeps where the finger left it unless the target says otherwise
        if (target.x === undefined && target.y === undefined && (pose.current.x || pose.current.y))
            style.translate = `${pose.current.x}px ${pose.current.y}px`;
        const all = new Set([...keys.current, ...Object.keys(mounted.current ? {} : first), ...Object.keys(style)]);
        keys.current = new Set(Object.keys(style));
        const skip = !mounted.current && initial === false;
        mounted.current = true;
        if (!all.size) {
            if (!present)
                presence?.done();
            return;
        }
        const animation = morph(el, running, style, all, skip ? { duration: 0 } : timing(transition, present ? stagger : 0));
        if (!present) {
            el.style.pointerEvents = "none";
            if (exit)
                animation.finished.then(() => presence?.done(), () => { });
        }
        else
            el.style.removeProperty("pointer-events");
    }, [signature]);
    useLayoutEffect(() => {
        const el = node.current;
        if (!el || !layout)
            return;
        // offsets ignore transforms and scrolling, so only a real layout change is seen
        const now = { x: el.offsetLeft, y: el.offsetTop, w: el.offsetWidth, h: el.offsetHeight };
        const before = place.current;
        place.current = now;
        if (!before || !now.w || !now.h)
            return;
        if (before.x === now.x && before.y === now.y && before.w === now.w && before.h === now.h)
            return;
        const current = getComputedStyle(el).transform;
        const m = current === "none" ? { a: 1, d: 1, e: 0, f: 0 } : new DOMMatrixReadOnly(current);
        moving.current?.cancel();
        moving.current = el.animate([
            { transformOrigin: "0 0", transform: `translate(${before.x - now.x + m.e}px, ${before.y - now.y + m.f}px) scale(${(before.w / now.w) * m.a}, ${(before.h / now.h) * m.d})` },
            { transformOrigin: "0 0", transform: "none" },
        ], timing(transition));
    });
    useEffect(() => {
        const el = node.current;
        if (!el || !whileInView)
            return;
        if (typeof IntersectionObserver === "undefined")
            return setSeen(true);
        const observer = new IntersectionObserver(([entry]) => {
            if (entry.isIntersecting) {
                setSeen(true);
                if (viewportOnce)
                    observer.disconnect();
            }
            else if (!viewportOnce)
                setSeen(false);
        });
        observer.observe(el);
        return () => observer.disconnect();
    }, [!!whileInView, viewportOnce]);
    useEffect(() => {
        const el = node.current;
        if (!el || (!whileHover && !whileTap))
            return;
        // touch fires pointerenter too, and the hover look would then stick after the finger lifts
        const enter = (e) => { if (e.pointerType === "mouse")
            setHover(true); };
        const leave = () => { setHover(false); setTap(false); };
        const down = () => setTap(true), up = () => setTap(false);
        const key = (e) => { if (e.key === "Enter" || e.key === " ")
            setTap(e.type === "keydown"); };
        const on = [["pointerenter", enter], ["pointerleave", leave], ["pointerdown", down], ["pointerup", up], ["pointercancel", up], ["keydown", key], ["keyup", key], ["blur", up]];
        for (const [name, fn] of on)
            el.addEventListener(name, fn);
        return () => { for (const [name, fn] of on)
            el.removeEventListener(name, fn); };
    }, [!!whileHover, !!whileTap]);
    useEffect(() => {
        const el = node.current;
        if (!el || !drag)
            return;
        const axisX = drag !== "y", axisY = drag !== "x";
        el.style.touchAction = drag === "x" ? "pan-y" : drag === "y" ? "pan-x" : "none";
        el.style.userSelect = "none";
        if (!el.hasAttribute("tabindex"))
            el.tabIndex = 0;
        let start = null;
        let trail = [];
        const bounds = () => {
            const c = dragConstraints;
            if (!c)
                return {};
            if (!("current" in c))
                return c;
            if (!c.current)
                return {};
            const box = c.current.getBoundingClientRect(), own = el.getBoundingClientRect();
            // measured from the centre with the unscaled size, so a whileTap scale does not shift the limits
            const midX = own.left + own.width / 2, midY = own.top + own.height / 2, w = el.offsetWidth / 2, h = el.offsetHeight / 2;
            return { left: pose.current.x + box.left - (midX - w), right: pose.current.x + box.right - (midX + w),
                top: pose.current.y + box.top - (midY - h), bottom: pose.current.y + box.bottom - (midY + h) };
        };
        const limit = (v, min = -Infinity, max = Infinity, give = 0) => (v < min ? min + (v - min) * give : v > max ? max + (v - max) * give : v);
        const set = (x, y) => { pose.current = { x, y }; el.style.translate = `${x}px ${y}px`; };
        const grab = () => {
            // pick it up where it is drawn, even in the middle of an animation
            const [x = 0, y = 0] = getComputedStyle(el).translate.split(" ").map((n) => parseFloat(n) || 0);
            running.current?.cancel();
            set(x, y);
            keys.current.add("translate");
        };
        const settle = (x, y) => {
            const before = getComputedStyle(el).translate;
            running.current?.cancel();
            set(x, y);
            running.current = el.animate([{ translate: before }, { translate: `${x}px ${y}px` }], timing({ stiffness: 260, damping: 30 }));
        };
        const down = (e) => {
            if (e.button !== 0 || e.target.closest("input, textarea, select, [contenteditable]"))
                return;
            grab();
            start = { px: e.clientX, py: e.clientY, ...pose.current, bounds: bounds(), id: e.pointerId, moved: false };
            trail = [{ ...pose.current, t: e.timeStamp }];
        };
        const move = (e) => {
            if (!start || e.pointerId !== start.id)
                return;
            if (!start.moved) {
                // a press that stays put is a click: capturing now would take it from a button inside
                if (e.buttons === 0) {
                    start = null;
                    return;
                }
                if (Math.hypot(e.clientX - start.px, e.clientY - start.py) < 4)
                    return;
                start.moved = true;
                el.setPointerCapture(e.pointerId);
                onDragStart?.();
            }
            const b = start.bounds;
            const x = axisX ? limit(start.x + e.clientX - start.px, b.left, b.right, dragElastic) : start.x;
            const y = axisY ? limit(start.y + e.clientY - start.py, b.top, b.bottom, dragElastic) : start.y;
            set(x, y);
            trail = [...trail.filter((p) => e.timeStamp - p.t < 100), { x, y, t: e.timeStamp }];
        };
        const release = (e) => {
            if (!start || e.pointerId !== start.id)
                return;
            const b = start.bounds, from = trail[0], now = pose.current;
            const dt = Math.max(16, e.timeStamp - from.t) / 1000;
            const velocityX = (now.x - from.x) / dt, velocityY = (now.y - from.y) / dt;
            const moved = start.moved;
            start = null;
            if (!moved) {
                settle(limit(now.x, b.left, b.right), limit(now.y, b.top, b.bottom));
                return;
            }
            const push = dragMomentum && e.type === "pointerup" && !reduced() ? 0.15 : 0;
            settle(dragSnapToOrigin ? 0 : limit(now.x + (axisX ? velocityX * push : 0), b.left, b.right), dragSnapToOrigin ? 0 : limit(now.y + (axisY ? velocityY * push : 0), b.top, b.bottom));
            onDragEnd?.({ x: now.x, y: now.y, velocityX, velocityY });
        };
        const key = (e) => {
            const step = e.shiftKey ? 40 : 10;
            const by = { ArrowLeft: [-step, 0], ArrowRight: [step, 0], ArrowUp: [0, -step], ArrowDown: [0, step] }[e.key];
            if (!by || e.target !== el || (by[0] && !axisX) || (by[1] && !axisY))
                return;
            e.preventDefault();
            grab();
            const b = bounds();
            onDragStart?.();
            set(limit(pose.current.x + by[0], b.left, b.right), limit(pose.current.y + by[1], b.top, b.bottom));
            onDragEnd?.({ ...pose.current, velocityX: 0, velocityY: 0 });
        };
        el.addEventListener("pointerdown", down);
        // on the window: a fast pointer leaves the element before it is captured
        window.addEventListener("pointermove", move);
        window.addEventListener("pointerup", release);
        window.addEventListener("pointercancel", release);
        el.addEventListener("keydown", key);
        return () => {
            el.removeEventListener("pointerdown", down);
            window.removeEventListener("pointermove", move);
            window.removeEventListener("pointerup", release);
            window.removeEventListener("pointercancel", release);
            el.removeEventListener("keydown", key);
        };
    }, [drag, dragConstraints, dragElastic, dragMomentum, dragSnapToOrigin, onDragStart, onDragEnd]);
    return { node, first };
}
const cache = new Map();
function component(tag) {
    const Component = forwardRef((props, outer) => {
        const { initial, animate, exit, transition, whileHover, whileTap, whileInView, viewportOnce, layout, drag, dragConstraints, dragElastic, dragMomentum, dragSnapToOrigin, onDragStart, onDragEnd, style, ...rest } = props;
        const { node, first } = useMotion(props);
        return createElement(tag, {
            ...rest,
            style: { ...style, ...first },
            ref: (el) => {
                node.current = el;
                if (typeof outer === "function")
                    outer(el);
                else if (outer)
                    outer.current = el;
            },
        });
    });
    Component.displayName = `motion.${tag}`;
    return Component;
}
/** `motion.div`, `motion.li`, `motion.button` and any other tag. */
export const motion = new Proxy({}, {
    get: (_, tag) => cache.get(tag) ?? (cache.set(tag, component(tag)), cache.get(tag)),
});
function PresenceChild({ present, onGone, children }) {
    const waiting = useRef(0);
    const finished = useRef(0);
    const latest = useRef(onGone);
    latest.current = onGone;
    // a new object on every render, so motion elements below re-measure for layout animation
    const value = {
        present,
        register: () => { waiting.current++; return () => { waiting.current--; }; },
        done: () => { if (++finished.current >= waiting.current)
            latest.current(); },
    };
    useLayoutEffect(() => {
        if (present)
            finished.current = 0;
        // nothing inside has an exit animation, so there is nothing to wait for
        else if (!waiting.current)
            latest.current();
    }, [present]);
    return _jsx(PresenceContext.Provider, { value: value, children: children });
}
/** Keeps a removed child on screen until its `exit` animation ends. Every child needs a `key`. */
export function Presence({ children }) {
    const list = Children.toArray(children).filter(isValidElement);
    const shown = useRef([]);
    const [, redraw] = useState(0);
    const keys = new Set(list.map((c) => c.key));
    const next = list.map((el) => ({ el, present: true }));
    shown.current.forEach((old, i) => { if (!keys.has(old.el.key))
        next.splice(Math.min(i, next.length), 0, { el: old.el, present: false }); });
    shown.current = next;
    return (_jsx(_Fragment, { children: next.map(({ el, present }) => (_jsx(PresenceChild, { present: present, onGone: () => { shown.current = shown.current.filter((c) => c.el.key !== el.key); redraw((n) => n + 1); }, children: el }, el.key))) }));
}
/** Each child starts its animation `each` seconds after the one before it. */
export function Stagger({ each = 0.06, delay = 0, children }) {
    return _jsx(_Fragment, { children: Children.map(children, (child, i) => _jsx(DelayContext.Provider, { value: delay + i * each, children: child })) });
}
