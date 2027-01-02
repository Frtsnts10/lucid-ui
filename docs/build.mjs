// Builds the website from the real components, so demos and shown code cannot drift.
import { readFileSync, writeFileSync } from "node:fs";
import { build } from "esbuild";

const at = (p) => new URL(p, import.meta.url);
const source = readFileSync(at("./src/demos.jsx"), "utf8");
const imported = (from) => source.match(new RegExp(`import \\{([^}]*)\\} from "${from}"`))[1].split(",").map((n) => n.trim()).filter(Boolean);
const packages = ["velune-ui", "velune-motion"].map((from) => [from, imported(from)]);

const demos = source.split("// @demo ").slice(1).map((block) => {
  const [head, ...body] = block.trim().split("\n");
  const [name, ...rest] = head.split(" | ");
  const code = body.join("\n").replace(/^export /, "");
  const imports = packages.map(([from, names]) => {
    const used = names.filter((n) => new RegExp(`(<|\\b)${n}\\b(?=[\\s/>(.])`).test(code));
    return used.length ? `import { ${used.join(", ")} } from "${from}";\n` : "";
  }).join("");
  const hooks = ["useRef", "useState"].filter((h) => code.includes(h));
  const react = hooks.length ? `import { ${hooks.join(", ")} } from "react";\n` : "";
  return {
    name, group: rest[0].split("|"), desc: rest[1].split("|"),
    fn: code.match(/^function (\w+)/)[1],
    code: `${react}${imports}\n${code}`,
  };
});

await build({
  entryPoints: [at("./src/app.jsx").pathname],
  outfile: at("./app.js").pathname,
  bundle: true,
  minify: true,
  jsx: "automatic",
  alias: { "velune-ui": at("../dist/index.js").pathname, "velune-motion": at("../motion/dist/index.js").pathname },
  define: { __DEMOS__: JSON.stringify(demos), "process.env.NODE_ENV": '"production"' },
  legalComments: "none",
});
writeFileSync(at("./app.css"), readFileSync(at("../styles.css"), "utf8") + readFileSync(at("./src/site.css"), "utf8"));
const releases = JSON.parse(readFileSync(at("./releases.json"), "utf8"));
const sections = { added: "Ditambah", updated: "Diperbarui", removed: "Dihapus" };
writeFileSync(at("../CHANGELOG.md"), "# Changelog\n" + releases.map((r) =>
  `\n## ${r.version} - ${r.date}\n` + Object.entries(sections).filter(([k]) => r[k]?.length)
    .map(([k, title]) => `\n### ${title}\n\n${r[k].map(([id]) => `- ${id}`).join("\n")}\n`).join("")).join(""));
console.log(`site built with ${demos.length} demos`);
