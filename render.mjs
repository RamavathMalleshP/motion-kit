// Motion Kit CLI. Free, local, unlimited.
//   node render.mjs list
//   node render.mjs render <template> [--title "Hi"] [--brand mind-measured] [--transparent] [--out C:\path\clip.mp4]
// Any --key value becomes a template prop. --props file.json loads props from a file.
// Props ending in "Src" (e.g. --logoSrc C:\logo.png) are copied in automatically.
import {bundle} from "@remotion/bundler";
import {getCompositions, renderMedia, selectComposition} from "@remotion/renderer";
import fs from "node:fs";
import path from "node:path";
import crypto from "node:crypto";
import {fileURLToPath} from "node:url";

const root = path.dirname(fileURLToPath(import.meta.url));
const [cmd, templateId, ...rest] = process.argv.slice(2);

const parseFlags = (args) => {
  const o = {};
  for (let i = 0; i < args.length; i++) {
    if (!args[i].startsWith("--")) continue;
    const k = args[i].slice(2);
    const next = args[i + 1];
    if (next === undefined || next.startsWith("--")) o[k] = true;
    else {
      o[k] = next;
      i++;
    }
  }
  return o;
};

const help = () =>
  console.log(`Motion Kit
  node render.mjs list
  node render.mjs render <template> [--title "Text"] [--brand calm-fortress|mind-measured|deccan-web-studio]
                          [--durationSec 5] [--font LocalFontName] [--transparent] [--props file.json] [--out path]
  --transparent makes a .webm with alpha (for overlays on top of your video).`);

if (!cmd || cmd === "help") {
  help();
  process.exit(0);
}

const fontsDir = path.join(root, "public", "fonts-local");
const indexFonts = () => {
  fs.mkdirSync(fontsDir, {recursive: true});
  const files = fs.readdirSync(fontsDir).filter((f) => /\.(ttf|otf|woff2?)$/i.test(f));
  fs.writeFileSync(path.join(fontsDir, "index.json"), JSON.stringify(files));
  return files;
};

if (cmd === "fonts") {
  const files = indexFonts();
  console.log(files.length ? files.map((f) => f.replace(/\.(ttf|otf|woff2?)$/i, "")).join("\n") : "No fonts yet. Copy font files into public\\fonts-local");
  process.exit(0);
}

const bundleIt = () => {
  indexFonts();
  return bundle({entryPoint: path.join(root, "src", "index.ts"), publicDir: path.join(root, "public")});
};

if (cmd === "list") {
  const serveUrl = await bundleIt();
  const comps = await getCompositions(serveUrl);
  for (const c of comps) {
    console.log(`\n${c.id}  (${c.width}x${c.height}, ${c.fps}fps, ${(c.durationInFrames / c.fps).toFixed(1)}s)`);
    console.log("  default props:", JSON.stringify(c.defaultProps));
  }
  console.log("\nBrands: calm-fortress, mind-measured, deccan-web-studio (edit src/brands.ts)");
  process.exit(0);
}

if (cmd !== "render" || !templateId) {
  help();
  process.exit(1);
}

const flags = parseFlags(rest);
let props = {};
if (flags.props) props = JSON.parse(fs.readFileSync(String(flags.props), "utf8"));
const reserved = new Set(["props", "out"]);
for (const [k, v] of Object.entries(flags)) {
  if (reserved.has(k)) continue;
  props[k] = k === "durationSec" ? Number(v) : v;
}

// Copy local media into public/_user so the renderer can load it.
for (const [k, v] of Object.entries(props)) {
  if (k.endsWith("Src") && typeof v === "string" && fs.existsSync(v)) {
    const ext = path.extname(v).toLowerCase();
    if (![".png", ".jpg", ".jpeg", ".webp", ".mp4"].includes(ext)) {
      console.error(`Unsupported file type for ${k}: ${ext}`);
      process.exit(1);
    }
    const name = `${crypto.createHash("md5").update(fs.readFileSync(v)).digest("hex").slice(0, 10)}${ext}`;
    fs.mkdirSync(path.join(root, "public", "_user"), {recursive: true});
    fs.copyFileSync(v, path.join(root, "public", "_user", name));
    props[k] = `_user/${name}`;
  }
}

const transparent = props.transparent === true || props.transparent === "true";
props.transparent = transparent;

const serveUrl = await bundleIt();
const composition = await selectComposition({serveUrl, id: templateId, inputProps: props});
const stamp = new Date().toISOString().replace(/[:.]/g, "-").slice(0, 19);
const ext = transparent ? "webm" : "mp4";
let out = flags.out ? String(flags.out) : path.join(root, "out", `${templateId}-${stamp}.${ext}`);
if (transparent && !/\.webm$/i.test(out)) {
  out = out.replace(/\.[a-z0-9]+$/i, "") + ".webm";
  console.log("Transparent clips are saved as .webm");
}
if (!transparent && !/\.(mp4|mov|mkv)$/i.test(out)) out = out.replace(/\.[a-z0-9]+$/i, "") + ".mp4";
fs.mkdirSync(path.dirname(out), {recursive: true});

let last = -1;
await renderMedia({
  composition,
  serveUrl,
  outputLocation: out,
  inputProps: props,
  ...(transparent
    ? {codec: "vp8", pixelFormat: "yuva420p", imageFormat: "png"}
    : {codec: "h264"}),
  onProgress: ({progress}) => {
    const pct = Math.floor(progress * 100);
    if (pct !== last && pct % 10 === 0) {
      last = pct;
      console.log(`  ${pct}%`);
    }
  },
});
console.log(`Done: ${out}`);
