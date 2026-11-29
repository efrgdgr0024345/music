import { createHash } from "node:crypto";
import { readFileSync, readdirSync, writeFileSync } from "node:fs";

const root = new URL("../", import.meta.url);
const assets = readdirSync(new URL("assets/", root)).map((name) => "assets/" + name);
const artists = readdirSync(new URL("artists/", root), { withFileTypes: true })
  .filter((entry) => entry.isDirectory())
  .flatMap((entry) => {
    const path = "artists/" + entry.name + "/";
    return readdirSync(new URL(path, root)).map((name) => path + name);
  });
const files = ["index.html", "why-choice-matters.html", ...assets, ...artists].sort();
const digest = (path) => createHash("sha256").update(readFileSync(new URL(path, root))).digest("hex");
const generated = JSON.stringify({
  schema: 1,
  loader_sha256: digest("loader.php"),
  files: Object.fromEntries(files.map((path) => [path, digest(path)])),
}, null, 2) + "\n";

const manifest = new URL("release-manifest.json", root);
if (process.argv.includes("--check")) {
  if (readFileSync(manifest, "utf8") !== generated) {
    console.error("The release manifest is stale. Run node tools/release-manifest.mjs.");
    process.exitCode = 1;
  }
} else {
  writeFileSync(manifest, generated);
}
