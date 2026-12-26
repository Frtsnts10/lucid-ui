# Lucid UI

Komponen UI bergaya glass untuk Next.js: light/dark, tanpa library tambahan selain React.

[Changelog](CHANGELOG.md)

- Glass blur, light/dark otomatis, warna aksen bisa diganti
- 9 komponen, cukup React 18 ke atas

## Kebutuhan

Project Next.js (atau React) dan Node.js dengan npm.

## Pasang lewat command

```bash
npm install github:Frtsnts10/lucid-ui
```

## Pasang lewat ZIP

1. [Download ZIP](https://github.com/Frtsnts10/lucid-ui/archive/refs/heads/master.zip) (atau tombol **Code → Download ZIP**).
2. Ekstrak ke dalam project sebagai `vendor/lucid-ui`.
3. Jalankan `npm install ./vendor/lucid-ui`.

## Pakai

`app/layout.tsx`:

```tsx
import "lucid-ui/styles.css";
import "./globals.css";

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="id">
      <body style={{ background: "var(--lucid-bg)", color: "var(--lucid-text)" }}>{children}</body>
    </html>
  );
}
```

Halaman yang memakai event (`onClick`, state) harus client component:

```tsx
"use client";
import { useState } from "react";
import { Button, Card, Modal } from "lucid-ui";

export default function Page() {
  const [open, setOpen] = useState(false);
  return (
    <Card>
      <Button variant="primary" onClick={() => setOpen(true)}>Publish</Button>
      <Modal open={open} onClose={() => setOpen(false)} title="Publish?">
        <Button onClick={() => setOpen(false)}>Tutup</Button>
      </Modal>
    </Card>
  );
}
```

## Komponen

| Komponen | Props utama |
|---|---|
| `Button` | `variant="glass" \| "primary"`, `loading` |
| `Card` | props `div` |
| `Input` | `label`, `error` |
| `Toggle` | `label`, `checked`, `onChange` |
| `Tabs` | `label`, `items`, `value`, `onChange` |
| `Modal` | `open`, `onClose`, `title` |
| `Menu` | `label`, `items[{ label, onSelect, danger }]` |
| `Chip` | `onRemove`, `removeLabel` |
| `Progress` | `label`, `value` (0–100) |

## Tema per project

Di `globals.css`, di-import setelah `lucid-ui/styles.css`:

```css
:root:root { --lucid-accent: #ffae93; --lucid-accent-2: #ffcf8a; --lucid-on-accent: #14162a; }
```

- Paksa mode: `<html data-theme="light">` atau `"dark"`. Tanpa atribut, ikut setting perangkat.
- Matikan blur (HP lambat): `<html data-lucid-blur="off">`.

## Develop

`npm install`, ubah `src/`, lalu `npm run build`. Folder `dist/` ikut di-commit supaya ZIP langsung bisa dipakai.
Website ada di `docs/`: ubah `docs/build.cjs`, lalu `npm run site`. Catat tiap perubahan di `CHANGELOG.md` dan naikkan `version` di `package.json`.

`npm test` memasang package ke app Next.js kosong dan mengetesnya di browser (perlu Playwright).
