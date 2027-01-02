import { useEffect, useLayoutEffect, useRef, useState } from "react";
import { createRoot } from "react-dom/client";
import { makeTheme, ThemeToggle, Slider, Select, Progress, Input, Chip, Alert, iconNames, Icon, Modal, Badge, Button, Card, EmptyState, Search, Skeleton, Tabs, socialIconNames, ToastProvider, Toggle, IconButton, useDismiss } from "velune-ui";
import * as demos from "./demos.jsx";
import { Preview } from "./preview.jsx";
import { PageSkeleton } from "./skeletons.jsx";
import releases from "../releases.json";

const REPO = "https://github.com/Frtsnts10/velune-ui";
const INSTALL = "npm install velune-ui";
// from GitHub until velune_ui is on pub.dev
const FLUTTER_INSTALL = `flutter pub add velune_ui --git-url=${REPO}.git --git-path=flutter`;
const PLATFORMS = [{ value: "next", label: "Next.js" }, { value: "flutter", label: "Flutter" }];
const store = {
  get: (k) => { try { return localStorage.getItem(k); } catch { return null; } },
  set: (k, v) => { try { localStorage.setItem(k, v); } catch {} },
};

function Copy({ text, t }) {
  const [state, setState] = useState("");
  const copy = () => navigator.clipboard.writeText(text)
    .then(() => setState(<Icon name="check" size={14} />), () => setState(t("Gagal", "Failed")))
    .finally(() => setTimeout(() => setState(""), 1500));
  return <Button size="sm" onClick={copy}>{state || t("Salin", "Copy")}</Button>;
}

const Code = ({ text, t }) => <div className="code"><Copy text={text} t={t} /><pre tabIndex={0}>{text}</pre></div>;

// Code opens in a popup, so it never pushes the other cards down.
function CodeButton({ name, text, t }) {
  const [open, setOpen] = useState(false);
  return (
    <>
      <Button size="sm" className="code-open" aria-haspopup="dialog" onClick={() => setOpen(true)}>{t("Kode", "Code")}</Button>
      <Modal open={open} onClose={() => setOpen(false)} title={name} size="lg" closeLabel={t("Tutup", "Close")}>
        <Code text={text} t={t} />
      </Modal>
    </>
  );
}

// Mounts its children only when they are about to scroll into view.
function Lazy({ children, zoom }) {
  const ref = useRef(null);
  const [seen, setSeen] = useState(!("IntersectionObserver" in window));
  useEffect(() => {
    if (seen) return;
    const observer = new IntersectionObserver(([entry]) => entry.isIntersecting && setSeen(true), { rootMargin: "120px" });
    observer.observe(ref.current);
    return () => observer.disconnect();
  }, [seen]);
  return <div className="stage" ref={ref}>{seen ? <div className={`appear vl-z-${zoom}`}>{children}</div> : <Skeleton height={60} />}</div>;
}

function Home({ t, platform, setPlatform }) {
  const install = platform === "flutter" ? FLUTTER_INSTALL : INSTALL;
  return (
    <>
      <section className="hero">
        <Badge>v{releases[0].version} · Next.js & Flutter</Badge>
        <h1>{t("Jernih di mata,", "Clear to the eye,")}<br />{t("ringan di kode.", "light in code.")}</h1>
        <p>{t("Komponen glass untuk web dan mobile. Satu desain, light dan dark, tanpa library UI tambahan.",
          "Glass components for web and mobile. One design, light and dark, no extra UI libraries.")}</p>
        <div className="demo-row center">
          <a className="vl-glass vl-button vl-primary vl-md" href="#/components">{t("Lihat komponen", "See components")}</a>
          <a className="vl-glass vl-button vl-md" href={REPO} target="_blank" rel="noopener">GitHub <Icon name="external" size={14} /></a>
        </div>
        <div className="home-platform"><Tabs label="Platform" value={platform} onChange={setPlatform} items={PLATFORMS} /></div>
        <div className="vl-glass cmd"><span>{platform === "flutter" ? FLUTTER_INSTALL : "npm i velune-ui"}</span><Copy text={install} t={t} /></div>
      </section>
    </>
  );
}

function Icons({ t }) {
  const [query, setQuery] = useState("");
  const [copied, setCopied] = useState(null); // { name, ok }
  useEffect(() => {
    if (!copied) return;
    const timer = setTimeout(() => setCopied(null), 2500);
    return () => clearTimeout(timer);
  }, [copied]);
  const [px, setPx] = useState("24");
  const [variant, setVariant] = useState("outline");
  const [weight, setWeight] = useState("regular");
  const [touch, setTouch] = useState("glass");
  const code = (n) => `<Icon name="${n}"${variant === "outline" ? "" : ` variant="${variant}"`}${weight === "regular" ? "" : ` weight="${weight}"`}${touch === "glass" ? "" : ` touch="${touch}"`} />`;
  const found = iconNames.filter((n) => n.toLowerCase().includes(query.trim().toLowerCase()));
  const copy = (n) => navigator.clipboard.writeText(code(n)).then(() => setCopied({ text: code(n), ok: true }), () => setCopied({ text: code(n), ok: false }));
  return (
    <>
      <h1>{t("Icon", "Icons")}</h1>
      <p>{iconNames.length} {t("icon bawaan Velune UI. Klik untuk menyalin kodenya.", "built-in Velune UI icons. Click one to copy its code.")}</p>
      <Search label={t("Cari icon", "Search icons")} value={query} onChange={(e) => setQuery(e.target.value)} />
      <div className="icon-picks">
        {[
          [t("Ukuran", "Size"), px, setPx, ["16", "24", "32"].map((v) => [v, `${v}px`])],
          [t("Gaya", "Style"), variant, setVariant, [["outline", "Outline"], ["duotone", "Duotone"], ["doodle", "Doodle"], ["sketch", "Sketch"], ["marker", "Marker"]]],
          [t("Tebal", "Weight"), weight, setWeight, [["regular", "Regular"], ["medium", "Medium"], ["bold", "Bold"], ["heavy", "Heavy"]]],
          [t("Sentuhan", "Touch"), touch, setTouch, [["glass", t("Kaca", "Glass")], ["print", t("Cetak", "Print")], ["both", t("Gabungan", "Both")], ["none", t("Polos", "Plain")]]],
        ].map(([label, value, set, options], i) => {
          const items = options.map(([v, name]) => ({ value: v, label: name }));
          // tabs from tablet up, a dropdown on a phone: CSS shows one of the two
          return (
            <div key={i}>
              <Tabs label={label} value={value} onChange={set} items={items} />
              <Select label={label} value={value} onChange={(e) => set(e.target.value)} options={items} />
            </div>
          );
        })}
      </div>
      {/* fixed, so it shows wherever you are in the grid */}
      <div className="copy-alert" aria-live="polite">
        {copied && (
          <Alert tone={copied.ok ? "success" : "danger"} title={copied.ok ? t("Tersalin", "Copied") : t("Gagal menyalin, salin manual:", "Copy failed, copy it by hand:")}>
            {copied.text}
          </Alert>
        )}
      </div>
      <div className="icon-grid">
        {found.map((n) => (
          <button type="button" key={n} className="vl-glass" onClick={() => copy(n)}>
            <Icon name={n} size={+px} variant={variant} weight={weight} touch={touch === "glass" && socialIconNames.includes(n) ? undefined : touch} /><small>{n}</small>
          </button>
        ))}
      </div>
      {!found.length && <EmptyState title={t("Tidak ditemukan", "Nothing found")} />}
    </>
  );
}

function Install({ t, platform, setPlatform }) {
  const flutter = platform === "flutter";
  const steps = flutter
    ? [["1 · Install", FLUTTER_INSTALL],
      [t("2 · Tema", "2 · Theme"), "import 'package:velune_ui/velune_ui.dart';\n\nMaterialApp(\n  theme: veluneTheme(),\n  darkTheme: veluneTheme(\n    brightness: Brightness.dark,\n  ),\n  home: const Home(),\n);"],
      [t("3 · Pakai", "3 · Use it"), "VeluneButton(\n  label: 'Publish',\n  variant: VeluneButtonVariant.primary,\n  onPressed: publish,\n)"]]
    : [["1 · Install", INSTALL], ["2 · Style", 'import "velune-ui/styles.css";'],
      [t("3 · Pakai", "3 · Use it"), 'import { Button } from "velune-ui";\n\n<Button variant="primary">\n  Publish\n</Button>']];
  return (
    <>
      <h1>{t("Pasang dalam 3 langkah", "Install in 3 steps")}</h1>
      <div className="platform-row"><Tabs label="Platform" value={platform} onChange={setPlatform} items={PLATFORMS} /></div>
      <div className="grid">
        {steps.map(([title, text]) => <Card key={platform + title}><small>{title}</small><Code text={text} t={t} /></Card>)}
      </div>
      {flutter && <p>{t("Demo di halaman Komponen adalah versi web. Daftar komponen Flutter ada di ", "The demos on the Components page are the web version. The Flutter components are listed in the ")}
        <a href={`${REPO}/tree/master/flutter#readme`} target="_blank" rel="noopener">{t("README Flutter", "Flutter README")}</a>.</p>}
      <p className="demo-row center">
        <a className="vl-glass vl-button vl-primary vl-md" href={REPO} target="_blank" rel="noopener">{t("Buka repo GitHub", "Open GitHub repo")} <Icon name="external" size={14} /></a>
        <a className="vl-glass vl-button vl-md" href={`${REPO}/archive/refs/heads/master.zip`}>Download ZIP</a>
      </p>
    </>
  );
}

function Components({ t }) {
  const [query, setQuery] = useState("");
  const [size, setSize] = useState("md");
  const found = __DEMOS__.filter((d) => `${d.name} ${d.group.join(" ")} ${d.desc.join(" ")}`.toLowerCase().includes(query.toLowerCase()));
  const groups = [...new Set(found.map((d) => d.group[0]))];
  return (
    <>
      <h1>{t("Komponen", "Components")}</h1>
      <div className="find-row">
        <Search label={t("Cari komponen", "Search components")} value={query} onChange={(e) => setQuery(e.target.value)} />
        <Tabs label={t("Ukuran", "Size")} value={size} onChange={setSize}
          items={[["sm", "Small"], ["md", "Medium"], ["lg", "Large"]].map(([value, label]) => ({ value, label }))} />
      </div>
      <small>{t('Di kode: size="sm" atau size="lg".', 'In code: size="sm" or size="lg".')}</small>
      {groups.map((g) => (
        <section key={g}>
          <h2>{t(...found.find((d) => d.group[0] === g).group)}</h2>
          <div className="grid">
            {found.filter((d) => d.group[0] === g).map((d) => {
              const Demo = demos[d.fn];
              return (
                <Card key={d.name} id={d.name}>
                  <h3>{d.name}</h3>
                  <small>{t(...d.desc)}</small>
                  <Lazy zoom={size}><Demo /></Lazy>
                  <CodeButton name={d.name} text={d.code} t={t} />
                </Card>
              );
            })}
          </div>
        </section>
      ))}
      {!found.length && <EmptyState title={t("Tidak ditemukan", "Nothing found")} />}
    </>
  );
}

const PRESETS = [["Peach", "#ffae93", "#ffcf8a"], ["Sky", "#7cc8ff", "#8fe3f5"], ["Lilac", "#bba7ff", "#e0b0ff"], ["Mint", "#0f7a5f", "#12876a"], ["Rose", "#c2255c", "#a61e4d"]];
const FONTS = [["", "System"], ["Georgia, serif", "Serif"], ["ui-rounded, 'Nunito', 'Segoe UI', sans-serif", "Rounded"], ["ui-monospace, monospace", "Mono"]];

function Theme({ t, theme, setTheme, blur, setBlur }) {
  const set = (patch) => setTheme({ ...theme, ...patch });
  const css = makeTheme(theme) || t("/* tampilan dasar, tidak perlu CSS */", "/* default look, no CSS needed */");
  const pick = (key, label, items) => (
    <div>
      <small>{label}</small>
      <Tabs label={label} value={theme[key] ?? items[1][0]} onChange={(v) => set({ [key]: v })} items={items.map(([value, name]) => ({ value, label: name }))} />
    </div>
  );
  return (
    <>
      <h1>{t("Tema", "Theme")}</h1>
      <p>{t("Atur sekali, seluruh website ikut berubah. Salin CSS-nya ke project kamu.", "Set it once and this whole site follows. Copy the CSS into your project.")}</p>
      <div className="theme-grid">
        <div className="theme-col">
        <Card>
          <h3>{t("Warna", "Color")}</h3>
          <div className="demo-row">
            {PRESETS.map(([name, color, color2]) => (
              <Button key={name} size="sm" onClick={() => set({ color, color2 })}><i className="dot" style={{ background: `linear-gradient(135deg,${color},${color2})` }} />{name}</Button>
            ))}
            <Button size="sm" variant="ghost" onClick={() => setTheme({})}>{t("Reset", "Reset")}</Button>
          </div>
          <label className="demo-row">{t("Warna sendiri", "Your color")} <input type="color" value={theme.color ?? "#777b88"} onChange={(e) => set({ color: e.target.value, color2: undefined })} /></label>
          <small>{t("Versi terang dan gelap dihitung otomatis agar teks tetap terbaca.", "Light and dark versions are worked out so text stays readable.")}</small>
          <div><small>Mode</small><ThemeToggle label="Mode" labels={{ light: t("Terang", "Light"), dark: t("Gelap", "Dark"), system: t("Sistem", "System") }} /></div>
        </Card>
        <Card>
          <h3>{t("Bentuk", "Shape")}</h3>
          {pick("shape", t("Sudut", "Corners"), [["sharp", t("Tegas", "Sharp")], ["soft", t("Lembut", "Soft")], ["round", t("Bulat", "Round")]])}
          {pick("density", t("Kepadatan", "Density"), [["compact", t("Rapat", "Compact")], ["normal", "Normal"], ["cozy", t("Lega", "Cozy")]])}
          <Select label="Font" value={theme.font ?? ""} onChange={(e) => set({ font: e.target.value })} options={FONTS.map(([value, label]) => ({ value, label }))} />
          <Slider label={t("Tebal blur", "Blur strength")} min={0} max={32} value={theme.blur ?? 16} onChange={(v) => set({ blur: v })} format={(v) => `${v}px`} />
          <Toggle label="Glass blur" checked={blur} onChange={(e) => setBlur(e.target.checked)} />
        </Card>
        </div>
        <div className="theme-col">
        <Card className="pv-stack">
          <div className="demo-row"><Button variant="primary">Publish</Button><Button>Cancel</Button><Badge tone="success">Active</Badge><Chip>Chip</Chip></div>
          <Input label="Email" type="email" placeholder="hi@velune.app" />
          <Progress label="Upload" value={64} />
          <a className="vl-glass vl-button vl-md" href="#/preview">{t("Lihat di halaman contoh", "See it on the example page")} <Icon name="arrowRight" size={14} /></a>
        </Card>
        <Card>
          <Code text={css} t={t} />
          <small>{t("Atau dari JavaScript: makeTheme({ color, shape, density, font, blur }).", "Or from JavaScript: makeTheme({ color, shape, density, font, blur }).")}</small>
        </Card>
        </div>
      </div>
    </>
  );
}

const Changelog = ({ t }) => (
  <>
    <h1>Changelog</h1>
    {releases.map((r) => (
      <Card key={r.version} className="release">
        <h2>{r.version}</h2><small>{r.date}</small>
        {[["added", t("Ditambah", "Added")], ["updated", t("Diperbarui", "Updated")], ["removed", t("Dihapus", "Removed")]]
          .filter(([key]) => r[key]?.length)
          .map(([key, title]) => (
            <section key={key}>
              <h3>{title}</h3>
              <ul>{r[key].map((i) => <li key={i[1]}>{t(...i)}</li>)}</ul>
            </section>
          ))}
      </Card>
    ))}
  </>
);

function App() {
  const [lang, setLang] = useState(store.get("lang") === "en" ? "en" : "id");
  const [route, setRoute] = useState(location.hash);
  const [platform, setPlatform] = useState("next");
  const [theme, setTheme] = useState(() => { try { return JSON.parse(store.get("theme-options")) ?? {}; } catch { return {}; } });
  const [blur, setBlur] = useState(true);
  const t = (id, en) => (lang === "id" ? id : en);
  const root = document.documentElement;

  useEffect(() => {
    const change = () => { setRoute(location.hash); scrollTo(0, 0); };
    addEventListener("hashchange", change);
    return () => removeEventListener("hashchange", change);
  }, []);
  // phones: pages and light/dark live behind one menu button
  const [menu, setMenu] = useState(false);
  const menuRef = useDismiss(menu, () => setMenu(false));
  useEffect(() => setMenu(false), [route]);
  const modeLabels = { light: t("Terang", "Light"), dark: t("Gelap", "Dark"), system: t("Sistem", "System") };
  useEffect(() => { root.lang = lang; store.set("lang", lang); }, [lang]);
  useEffect(() => { if (blur) delete root.dataset.veluneBlur; else root.dataset.veluneBlur = "off"; }, [blur]);
  useEffect(() => { store.set("theme-options", JSON.stringify(theme)); }, [theme]);

  // the next page comes in after a short loading state; no wait for people who turned motion off
  const [shown, setShown] = useState(route);
  useEffect(() => {
    if (shown === route) return;
    const timer = setTimeout(() => setShown(route), matchMedia("(prefers-reduced-motion: reduce)").matches ? 0 : 400);
    return () => clearTimeout(timer);
  }, [route, shown]);
  // the menu highlight slides to the current link, whatever its width or row
  const navRef = useRef(null);
  useLayoutEffect(() => {
    const nav = navRef.current, mark = nav.firstChild;
    const put = () => {
      const a = nav.querySelector("[aria-current]");
      mark.style.opacity = a ? 1 : 0;
      if (a) Object.assign(mark.style, { width: `${a.offsetWidth}px`, height: `${a.offsetHeight}px`, transform: `translate(${a.offsetLeft}px, ${a.offsetTop}px)` });
    };
    put();
    const watch = new ResizeObserver(put);
    watch.observe(nav);
    return () => watch.disconnect();
  }, [route, lang]);

  const Page = { "#/components": Components, "#/install": Install, "#/icons": Icons, "#/preview": Preview, "#/theme": Theme, "#/changelog": Changelog }[shown] ?? Home;

  return (
    <ToastProvider>
      <div className="bg" aria-hidden><i /><i /><i /></div>
      <style>{makeTheme(theme)}</style>
      <main className={Page === Home ? "home" : undefined}>
        <header className="vl-glass top">
          <a className="brand" href="#/"><img src="logo.svg" alt="" width="28" height="28" />Velune UI</a>
          <span className="langs" role="group" aria-label="Language">
            <i aria-hidden style={{ transform: `translateX(${lang === "en" ? 100 : 0}%)` }} />
            {["id", "en"].map((l) => <button key={l} aria-pressed={lang === l} onClick={() => setLang(l)}>{l.toUpperCase()}</button>)}
          </span>
          <div className="menu-wrap" ref={menuRef}>
            <IconButton size="sm" className="menu-button" label="Menu" aria-expanded={menu} onClick={() => setMenu(!menu)}>
              <Icon name={menu ? "x" : "menu"} />
            </IconButton>
            <div className="menu-panel" data-open={menu || undefined}>
              <div>
                <nav ref={navRef}>
                  <i aria-hidden />
                  {[["#/components", t("Komponen", "Components")], ["#/icons", t("Icon", "Icons")], ["#/preview", t("Contoh", "Example")], ["#/theme", t("Tema", "Theme")], ["#/install", t("Pasang", "Install")], ["#/changelog", "Changelog"]]
                    .map(([href, label]) => <a key={href} href={href} onClick={() => setMenu(false)} aria-current={route === href ? "page" : undefined}>{label}</a>)}
                </nav>
                <div className="menu-mode"><ThemeToggle label="Mode" labels={modeLabels} /></div>
              </div>
            </div>
          </div>
          <span className="mode-button"><ThemeToggle variant="button" size="sm" label="Mode" /></span>
        </header>
        {shown !== route
          ? <PageSkeleton route={route} label={t("Memuat", "Loading")} />
          : <div className="page" key={shown}><Page {...{ t, theme, setTheme, blur, setBlur, platform, setPlatform }} /></div>}
        <footer>Velune UI · <a href={REPO}>GitHub</a> · <a href="#/changelog">Changelog</a></footer>
      </main>
    </ToastProvider>
  );
}

createRoot(document.getElementById("root")).render(<App />);
