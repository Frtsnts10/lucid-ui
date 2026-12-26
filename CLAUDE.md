# Velune UI

- Changelog: satu entri per rilis fitur, bukan per commit atau push. Perbaikan kecil selama entri itu belum dirilis tidak dicatat terpisah.
- Satu entri berisi `added`, `updated`, `removed` (yang kosong boleh tidak ditulis), dalam ID dan EN.
- Edit hanya `docs/releases.json`; `CHANGELOG.md` dan halaman website dibuat oleh `npm run site`. Samakan `version` di `package.json`.
- `dist/`, `docs/app.js`, dan `docs/app.css` ikut di-commit.
- `npm test` sebelum push.
