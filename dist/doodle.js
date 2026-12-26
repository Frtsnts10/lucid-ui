/** Each subpath of an SVG path as a polyline. */
function flatten(d) {
    let i = 0, cmd = "", x = 0, y = 0, sx = 0, sy = 0, cx2 = 0, cy2 = 0, prev = "";
    const out = [];
    const skip = () => { while (" ,".includes(d[i] || "?"))
        i++; };
    const num = () => {
        skip();
        const re = /-?(\d*\.\d+|\d+)/y;
        re.lastIndex = i;
        const m = re.exec(d)[0];
        i += m.length;
        return +m;
    };
    const flag = () => { skip(); return d[i++] === "1"; };
    const to = (px, py) => { out[out.length - 1].push([px, py]); x = px; y = py; };
    const curve = (at) => { for (let k = 1; k <= 16; k++)
        to(...at(k / 16)); };
    while (skip(), i < d.length) {
        if (/[a-z]/i.test(d[i]))
            cmd = d[i++];
        const c = cmd.toLowerCase(), rel = cmd === c, ox = rel ? x : 0, oy = rel ? y : 0;
        if (c === "m") {
            x = sx = ox + num();
            y = sy = oy + num();
            out.push([[x, y]]);
            cmd = rel ? "l" : "L";
        }
        else if (c === "z")
            to(sx, sy);
        else if (c === "l")
            to(ox + num(), oy + num());
        else if (c === "h")
            to(ox + num(), y);
        else if (c === "v")
            to(x, oy + num());
        else if (c === "c" || c === "s") {
            const x0 = x, y0 = y, smooth = c === "s", had = prev === "c" || prev === "s";
            const x1 = smooth ? (had ? 2 * x - cx2 : x) : ox + num(), y1 = smooth ? (had ? 2 * y - cy2 : y) : oy + num();
            const x2 = ox + num(), y2 = oy + num(), x3 = ox + num(), y3 = oy + num();
            cx2 = x2;
            cy2 = y2;
            curve((t) => { const u = 1 - t, a = u * u * u, b = 3 * u * u * t, e = 3 * u * t * t, f = t * t * t; return [a * x0 + b * x1 + e * x2 + f * x3, a * y0 + b * y1 + e * y2 + f * y3]; });
        }
        else { // arc, converted to centre form as in the SVG spec
            let rx = num(), ry = num();
            const phi = (num() * Math.PI) / 180, large = flag(), sweep = flag(), x2 = ox + num(), y2 = oy + num();
            const cos = Math.cos(phi), sin = Math.sin(phi), dx = (x - x2) / 2, dy = (y - y2) / 2;
            const px = cos * dx + sin * dy, py = cos * dy - sin * dx;
            const grow = Math.max(1, Math.sqrt((px * px) / (rx * rx) + (py * py) / (ry * ry)));
            rx *= grow;
            ry *= grow;
            const den = rx * rx * py * py + ry * ry * px * px;
            const k = (large === sweep ? -1 : 1) * Math.sqrt(Math.max(0, (rx * rx * ry * ry - den) / den));
            const qx = (k * rx * py) / ry, qy = (-k * ry * px) / rx;
            const mx = cos * qx - sin * qy + (x + x2) / 2, my = sin * qx + cos * qy + (y + y2) / 2;
            const a0 = Math.atan2((py - qy) / ry, (px - qx) / rx);
            let da = Math.atan2((-py - qy) / ry, (-px - qx) / rx) - a0;
            if (sweep && da < 0)
                da += 2 * Math.PI;
            if (!sweep && da > 0)
                da -= 2 * Math.PI;
            curve((t) => { const a = a0 + da * t; return [mx + rx * Math.cos(a) * cos - ry * Math.sin(a) * sin, my + rx * Math.cos(a) * sin + ry * Math.sin(a) * cos]; });
        }
        prev = c;
    }
    return out;
}
/** Points about one unit apart along a polyline. */
function resample(pts) {
    const at = [0];
    for (let k = 1; k < pts.length; k++)
        at.push(at[k - 1] + Math.hypot(pts[k][0] - pts[k - 1][0], pts[k][1] - pts[k - 1][1]));
    const len = at[at.length - 1], n = Math.max(1, Math.ceil(len));
    let j = 1;
    return Array.from({ length: n + 1 }, (_, k) => {
        const s = (len * k) / n;
        while (j < pts.length - 1 && at[j] < s)
            j++;
        const t = (s - at[j - 1]) / (at[j] - at[j - 1] || 1);
        return [pts[j - 1][0] + (pts[j][0] - pts[j - 1][0]) * t, pts[j - 1][1] + (pts[j][1] - pts[j - 1][1]) * t];
    });
}
const cache = new Map();
/** `d` redrawn by hand: `amp` is the shake, `over` how far the pen overshoots the end. */
export function doodle(d, amp, seed, over = 0) {
    const key = `${amp} ${seed} ${over} ${d}`;
    let made = cache.get(key);
    if (made === undefined) {
        made = flatten(d).map((stroke, k) => {
            const f = seed * 1.7 + k * 2.3, pts = resample(stroke);
            // dots (.01 long) stay dots
            const a = pts.length > 2 ? amp : 0;
            const shaken = pts.map(([x, y], i) => [
                x + a * (Math.sin(i * 0.44 + f) + 0.5 * Math.sin(i * 1.1 + f * 3)),
                y + a * (Math.cos(i * 0.38 + f * 2) + 0.5 * Math.cos(i * 0.94 + f)),
            ]);
            if (over && a) {
                const end = shaken[shaken.length - 1], back = shaken[shaken.length - 3];
                shaken.push([end[0] + (end[0] - back[0]) * over * 0.75, end[1] + (end[1] - back[1]) * over * 0.75]);
            }
            return "M" + shaken.map(([x, y]) => `${x.toFixed(1)} ${y.toFixed(1)}`).join("L");
        }).join("");
        cache.set(key, made);
    }
    return made;
}
