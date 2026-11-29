// Writes out/sw.js after `next build`: a service worker that precaches the whole static
// export (app shell, icons, every rulebook and common-calls file) so the app works offline.
// The cache name is a hash of every file, so each deploy with new code or new rule data
// installs a fresh cache and drops the old one.
import { createHash } from "node:crypto";
import { readdirSync, readFileSync, statSync, writeFileSync } from "node:fs";
import path from "node:path";

const OUT = "out";
const SKIP = new Set(["sw.js", "404.html", "404/index.html", ".nojekyll"]);

function walk(dir) {
  return readdirSync(dir).flatMap((name) => {
    const full = path.join(dir, name);
    return statSync(full).isDirectory() ? walk(full) : [full];
  });
}

const files = walk(OUT)
  .map((f) => path.relative(OUT, f).split(path.sep).join("/"))
  .filter((f) => !SKIP.has(f) && !f.endsWith(".map") && !f.startsWith("_not-found/"))
  .sort();

const hash = createHash("sha256");
for (const f of files) hash.update(f).update(readFileSync(path.join(OUT, f)));
const version = hash.digest("hex").slice(0, 12);

// URLs relative to sw.js, which sits at the site root (under the base path on GitHub Pages).
// "index.html" is also precached as "./" because that's what navigations request.
const urls = ["./", ...files.filter((f) => f !== "index.html")];

const template = readFileSync(new URL("./sw-template.js", import.meta.url), "utf8");
writeFileSync(
  path.join(OUT, "sw.js"),
  template.replace("__VERSION__", version).replace("__PRECACHE__", JSON.stringify(urls, null, 0)),
);
const bytes = files.reduce((n, f) => n + statSync(path.join(OUT, f)).size, 0);
console.log(`sw.js: precaching ${urls.length} files (${(bytes / 1e6).toFixed(1)} MB), version ${version}`);
