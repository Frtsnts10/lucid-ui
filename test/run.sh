#!/usr/bin/env bash
# Installs the package into a throwaway Next.js app (ZIP method), builds it and clicks through it.
set -euo pipefail
root="$(cd "$(dirname "$0")/.." && pwd)"
app="$(mktemp -d)"
server=""
trap '[ -n "$server" ] && kill "$server" 2>/dev/null; rm -rf "$app"' EXIT
mkdir -p "$app/app" "$app/vendor/velune-ui" "$app/vendor/velune-motion"
cp -r "$root/motion/package.json" "$root/motion/dist" "$app/vendor/velune-motion/"
cp -r "$root/package.json" "$root/dist" "$root/styles.css" "$app/vendor/velune-ui/"
cp "$root/test/page.jsx" "$app/app/page.jsx"
cp "$root/docs/src/demos.jsx" "$app/app/demos.jsx"
mkdir -p "$app/public" && cp "$root/docs/logo.svg" "$app/public/"
cat > "$app/app/layout.jsx" <<'JS'
import "velune-ui/styles.css";
import { makeTheme, themeScript } from "velune-ui";
export default function L({ children }) { return <html lang="en" suppressHydrationWarning><head><script dangerouslySetInnerHTML={{ __html: themeScript }} /><style>{makeTheme({ color: "#ffae93" })}</style></head><body>{children}</body></html>; }
JS
cd "$app"
echo '{"name":"t","private":true}' > package.json
npm install --silent --no-audit --no-fund next@latest react@latest react-dom@latest ./vendor/velune-ui ./vendor/velune-motion
NEXT_TELEMETRY_DISABLED=1 npx next build
NEXT_TELEMETRY_DISABLED=1 node node_modules/next/dist/bin/next start -p 3999 > server.log &
server=$!
for _ in $(seq 60); do curl -sf localhost:3999 >/dev/null && break; sleep 0.5; done
node "$root/test/check.cjs"
