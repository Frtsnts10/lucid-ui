<p align="center"><img src="docs/logo.svg" width="128" alt="Velune UI logo"></p>

<h1 align="center">Velune UI</h1>

<p align="center">Glass-style UI components for <b>Next.js</b> and <b>Flutter</b>: one design, light and dark, no extra UI library.</p>

<p align="center"><a href="https://velune-ui.vercel.app">Website</a> · <a href="https://velune-ui.vercel.app/#/preview">Example page</a> · <a href="CHANGELOG.md">Changelog</a></p>

- 60+ components with frosted glass blur
- `Veil`, a Velune original: sensitive content behind frosted glass, peeked at through a moving "moon" lens
- Light and dark follow the device setting
- Theme each project: color, corners, density, font and blur
- Works with React 18 or later, and Flutter 3.27 or later

| Platform | Package | Docs |
|---|---|---|
| Next.js and React | [`velune-ui`](https://www.npmjs.com/package/velune-ui) | this page |
| Flutter (Android, iOS) | `velune_ui` | [`flutter/README.md`](flutter/README.md) |

The Flutter edition is newer and has fewer components than the web one.

## Motion

Animation lives in its own package, [`velune-motion`](motion/README.md): springs, enter and exit, gestures, drag and layout animation.

## Requirements

A Next.js (or React) project, and Node.js with npm.

## Install with a command

```bash
npm install velune-ui
```

## Install from a ZIP

1. [Download the ZIP](https://github.com/Frtsnts10/velune-ui/archive/refs/heads/master.zip) (or use **Code → Download ZIP**).
2. Extract it into your project as `vendor/velune-ui`.
3. Run `npm install ./vendor/velune-ui`.

## Usage

`app/layout.tsx`:

```tsx
import "velune-ui/styles.css";
import "./globals.css";

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body style={{ background: "var(--velune-bg)", color: "var(--velune-text)" }}>{children}</body>
    </html>
  );
}
```

Pages that use events (`onClick`, state) must be client components:

```tsx
"use client";
import { useState } from "react";
import { Button, Card, Modal } from "velune-ui";

export default function Page() {
  const [open, setOpen] = useState(false);
  return (
    <Card>
      <Button variant="primary" onClick={() => setOpen(true)}>Publish</Button>
      <Modal open={open} onClose={() => setOpen(false)} title="Publish?">
        <Button onClick={() => setOpen(false)}>Close</Button>
      </Modal>
    </Card>
  );
}
```

## Light, dark and the second accent

Light and dark follow the device setting. There is nothing to wire up.

`Button variant="accent"` and `Badge tone="accent"` use the second accent. Set the colour and the text on it together:

```css
:root:root {
  --velune-accent-2: #3eecac;
  --velune-on-accent-2: #14162a;
}
```

## Components

| Group | Components |
|---|---|
| Buttons | `CopyButton`, `Button` (`variant`: glass, primary, danger, ghost, outline, accent; `fullWidth`, `leftIcon`, `rightIcon`; `size`: sm, md, lg; `loading`), `IconButton` (`label` required), `LinkButton`, `IconLinkButton` |
| Forms | `Input`, `Textarea`, `Search`, `Select`, `Combobox`, `Checkbox`, `RadioGroup`, `Toggle`, `Slider`, `Stepper`, `OtpInput`, `Upload`, `CurrencyInput`, `TimePicker`, `MultiSelect`, `Rating`, `TagInput`, `ColorPicker`, `PhoneInput`, `FeatureListInput`, `ImageField`, `StatusToggleRow`, `FormSection`, `DateTimePicker`, `ImagePositioner` |
| Overlays | `Modal`, `ConfirmDialog`, `Sheet`, `Menu`, `Tooltip`, `Popover`, `ContextMenu`, `CommandPalette` |
| Feedback | `ToastProvider` + `useToast`, `Alert`, `Spinner`, `Skeleton`, `EmptyState`, `Progress`, `CircularProgress`, `UploadList`, `NotificationBell`, `AnnouncementBar`, `LogoLoader` |
| Navigation | `Navbar`, `BottomBar`, `Sidebar`, `Tabs`, `Breadcrumb`, `Pagination`, `Pager`, `Steps`, `Accordion` |
| Theme | `ThemeToggle`, `useThemeMode`, `makeTheme`, `themeScript` |
| Data | `Calendar`, `DatePicker`, `DateRangePicker`, `Table` (search, row selection, pages), `StatCard`, `List`, `Timeline`, `Tree`, `BarChart`, `LineChart`, `DonutChart` |
| Display | `Card`, `Avatar`, `AvatarGroup`, `Badge`, `Chip`, `Carousel`, `Countdown`, `Icon`, `Lightbox`, `ChatBubble`, `Divider`, `Kbd`, `Veil`, `SectionHeader`, `Reveal`, `Logo`, `MetaBadge`, `ProductCard`, `ServiceCard`, `WorkCard`, `CtaBanner`, `Footer`, `HeroBanner` |

Every component takes `size="sm" | "md" | "lg"`, except `Skeleton`, which takes `width` and `height`. Variants:

| Component | `variant` |
| --- | --- |
| `Button`, `IconButton` | `glass`, `primary`, `danger`, `ghost`, `outline`, `accent` |
| `Spinner` | `ring`, `dots`, `bars`, `pulse` |
| `Progress` | `bar`, `striped`, `segmented` (no `value` means indeterminate) |
| `CircularProgress` | `ring`, `gauge` |
| `Card` | `glass`, `solid`, `outline`, `tint` |
| `Chip` | `glass`, `solid`, `outline` |
| `Badge` | `soft`, `solid`, `outline` |
| `Alert` | `accent`, `solid`, `outline` |
| `Tabs` | `pill`, `underline` |
| `Accordion` | `grouped`, `separated` |
| `Steps` | `numbers`, `dots` |
| `Table` | `lined`, `striped` |
| `Countdown` | `boxes`, `plain` |
| `LineChart` | `area`, `line` |
| `Divider` | `solid`, `dashed` |

`Avatar` and `AvatarGroup` also take `shape="circle" | "square"`.

### Veil

```tsx
<Veil>
  <h2>Rp 48.250.000</h2>
</Veil>
```

Drag over it to peek, or press Show. It guards against someone looking over your shoulder; the content is still in the page, so it is not a security control.

### Theme

```ts
import { makeTheme, ThemeToggle, themeScript } from "velune-ui";

const css = makeTheme({ color: "#ffae93", shape: "round", density: "compact", font: "Georgia, serif", blur: 20 });
// Render it once: <style>{css}</style>
```

Light and dark accents are worked out from one color so text on them stays readable. `<ThemeToggle />` switches light, dark and system and remembers the choice (`variant="switch"` is a sliding sun and moon, `"button"` a single icon); put `themeScript` in a `<script>` in `<head>` to avoid a flash on load.

### Links, lists and site blocks

```jsx
import Link from "next/link";

<LinkButton as={Link} href="/order" variant="primary">Order</LinkButton>
<TextLink as={Link} href="/terms">terms</TextLink>
<FilterChips label="Category" options={[{ value: "web", label: "Website", count: 8 }]} />
<SortableList label="Works" items={works} onChange={setWorks} />
<SiteNavbar logo={<Logo src="/logo.svg" text="Studio" />} links={links} current={pathname} linkAs={Link} />
<AppSidebar label="Admin" groups={[{ label: "Content", items: links }]} current={pathname} linkAs={Link} />
```

`Modal` and `Sheet` take `header` and `footer` (they stay put while the content scrolls), `padded={false}` and `className`. `ConfirmDialog` shows a spinner while `onConfirm`'s promise runs and stays open if it rejects. `Textarea` has `showCount`; `Upload` and `ImageField` have `disabled`, `loading` and `actions`; `FormSection` has `action`.

### Theme options and locked areas

`makeTheme` also takes `bg`, `glass`, `pop`, a `font` with `var(--name)`, and `dark: { color, color2, bg, glass, pop }`. Put `data-theme="dark"` or `data-theme="light"` on any element to keep that area in one mode.

### Icons

The pack's own icons, drawn on a 24px grid. They follow the text colour.

Social media icons (`socialIconNames`: `instagram`, `whatsapp`, `linkedin`, `threads`, `xSocial` and more) are drawn without the touch so the marks stay recognisable. The marks belong to their owners: use them to link to or name that service, and check the owner's brand rules before restyling one.

```tsx
<Icon name="home" size={24} />
<Icon name="alert" label="Warning" />
<Icon name="home" size={32} variant="duotone" />
<Icon name="home" weight="bold" />
```

`weight` is `regular` (default), `medium`, `bold` or `heavy`. `variant="duotone"` adds a tinted glass layer in the accent color (best from 24px). `variant="doodle"` (a shaky hand line), `"sketch"` (two pencil lines) and `"marker"` (a line over a loose peach fill) draw any icon by hand; the last two read best from 24px. `--velune-marker` sets the marker color. `iconNames` lists them all; the website's Icons page lets you search and copy them.

Icons carry the Velune touch. `touch="glass"` (a gradient glass shard, the default), `"print"` (an offset shadow), `"both"` or `"none"`. It is off by default on `duotone` and `marker`. Colors: `--velune-shard-from`, `--velune-shard-to`, `--velune-touch`.

Dates cannot be in the past by default. Use `<DatePicker birthDate />` (or `<Input type="date" autoComplete="bday" />`) for a date of birth, and pass `min` if you need earlier dates elsewhere.

The website's Components page has a live demo and code for each one. TypeScript types list all props.

Built-in labels (such as the calendar's previous-month button) are English and can be changed through props. Dates default to `locale="id-ID"`; pass `locale="en-US"` for English.

## Theming per project

Use `makeTheme` above, or set the variables yourself in `globals.css`, imported after `velune-ui/styles.css`:

```css
:root:root { --velune-accent: #ffae93; --velune-accent-2: #ffcf8a; --velune-on-accent: #14162a; }
```

- Force a mode: `<html data-theme="light">` or `"dark"`. Without the attribute it follows the device.
- Turn blur off (slow phones): `<html data-velune-blur="off">`.

## Development

Run `npm install`, edit `src/`, then `npm run build`. `dist/` is committed so the ZIP works as is.

The website lives in `docs/`: edit `docs/src/`, then `npm run site`. Add a changelog entry per feature release in `docs/releases.json` (not per push).

`npm test` checks the website in a browser and installs the package into an empty Next.js app (needs Playwright).

## Flutter

```bash
flutter pub add velune_ui --git-url=https://github.com/Frtsnts10/velune-ui.git --git-path=flutter
```

Usage and the component list are in [`flutter/README.md`](flutter/README.md).

## License

[MIT](LICENSE)
