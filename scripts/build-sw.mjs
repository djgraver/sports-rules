// Writes out/sw.js after `next build`: a service worker that precaches the whole static
// export (app shell, icons, every rulebook and common-calls file) so the app works offline.
// The cache name is a hash of every file, so each deploy with new code or new rule data
// installs a fresh cache and drops the old one.
import { createHash } from "node:crypto";
import { existsSync, readdirSync, readFileSync, statSync, writeFileSync } from "node:fs";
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
// Cache name is app-v<package version>-<content hash>, e.g. app-v2.8.0-08c7ed699860.
const pkg = JSON.parse(readFileSync("package.json", "utf8"));
const version = `${pkg.version}-${hash.digest("hex").slice(0, 12)}`;

// URLs relative to sw.js, which sits at the site root (under the base path on GitHub Pages).
// index.html is also precached as "./": the manifest's start_url, and what every navigation gets.
const urls = ["./", ...files];

// One missing file makes the whole install fail, so check that every file the app shell and the
// manifest point at is in the list (and exists on disk) before writing sw.js.
const basePath = process.env.NEXT_PUBLIC_BASE_PATH ?? "";
const html = readFileSync(path.join(OUT, "index.html"), "utf8");
const manifest = JSON.parse(readFileSync(path.join(OUT, "manifest.webmanifest"), "utf8"));
const problems = [];
const refs = [...html.matchAll(/(?:href|src)="([^"]+)"/g)].map((m) => m[1]);
for (const ref of refs) {
  if (/^(?:[a-z]+:)?\/\//i.test(ref) || ref.startsWith("data:") || ref.startsWith("#")) {
    problems.push(`index.html loads ${ref} from another origin; self-host it.`);
    continue;
  }
  let rel = ref.split(/[?#]/)[0];
  if (basePath && rel.startsWith(basePath + "/")) rel = rel.slice(basePath.length);
  rel = rel.replace(/^\.?\//, "");
  if (rel === "") continue; // "./" is precached
  if (!files.includes(rel)) problems.push(`index.html references ${ref}, which isn't precached.`);
}
if (manifest.start_url !== "./" || manifest.scope !== "./") problems.push('manifest start_url and scope must both be "./".');
for (const icon of manifest.icons ?? []) {
  if (!files.includes(icon.src.replace(/^\.\//, ""))) problems.push(`manifest icon ${icon.src} isn't precached.`);
}
for (const u of urls) if (u !== "./" && !existsSync(path.join(OUT, u))) problems.push(`${u} doesn't exist.`);
if (problems.length) {
  console.error(`sw.js not written:\n  ${problems.join("\n  ")}`);
  process.exit(1);
}

const template = readFileSync(new URL("./sw-template.js", import.meta.url), "utf8");
writeFileSync(
  path.join(OUT, "sw.js"),
  template.replace("__VERSION__", version).replace("__PRECACHE__", JSON.stringify(urls, null, 0)),
);
const bytes = files.reduce((n, f) => n + statSync(path.join(OUT, f)).size, 0);
console.log(`sw.js: precaching ${urls.length} files (${(bytes / 1e6).toFixed(1)} MB), version ${version}`);
