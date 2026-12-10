/**
 * Collects every translatable string and splits the untranslated ones into chunks for translators.
 * Usage: node tools/i18n/extract.js
 * Output: .i18n-work/chunks/NNN.json  [{ "id", "en", "hint"? }]
 */
const fs = require("fs");
const path = require("path");
const babel = require("@babel/core");

const root = path.resolve(__dirname, "../..");
const src = path.join(root, "src");
const work = path.join(root, ".i18n-work");
const CHUNK_CHARS = 9000;

const dictionary = JSON.parse(fs.readFileSync(path.join(src, "i18n/ja.json"), "utf8"));
const found = new Map();
const collect = (key, hint, file) => {
  if (!found.has(key)) found.set(key, { en: key, hint, file: path.relative(src, file).replace(/\\/g, "/") });
};

function* walk(dir) {
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) yield* walk(full);
    else if (/\.tsx?$/.test(entry.name) && !entry.name.endsWith(".d.ts")) yield full;
  }
}

for (const file of walk(src)) {
  babel.transformSync(fs.readFileSync(file, "utf8"), {
    filename: file,
    babelrc: false,
    configFile: false,
    code: false,
    parserOpts: { plugins: file.endsWith(".tsx") ? ["jsx", "typescript"] : ["typescript"] },
    plugins: [[require.resolve("./babel-plugin"), { collect }]],
  });
}

// Strings that are not visible to the AST pass: JSON data and enum values shown as labels.
for (const a of Object.values(require(path.join(src, "Achievements/AchievementData.json")).achievements)) {
  if (a.Description) collect(a.Description, "", path.join(src, "Achievements/AchievementData.json"));
}
const extra = path.join(__dirname, "extra-strings.json");
for (const s of JSON.parse(fs.readFileSync(extra, "utf8"))) collect(s, "menu label", extra);

const pending = [...found.values()].filter((e) => !(e.en in dictionary)).sort((a, b) => a.file.localeCompare(b.file));

fs.rmSync(path.join(work, "chunks"), { recursive: true, force: true });
fs.mkdirSync(path.join(work, "chunks"), { recursive: true });
fs.mkdirSync(path.join(work, "out"), { recursive: true });

let chunk = [];
let size = 0;
let count = 0;
let id = 0;
const flush = () => {
  if (!chunk.length) return;
  const name = String(++count).padStart(3, "0");
  fs.writeFileSync(path.join(work, "chunks", `${name}.json`), JSON.stringify(chunk, null, 1));
  chunk = [];
  size = 0;
};
for (const e of pending) {
  chunk.push({ id: ++id, en: e.en, ...(e.hint ? { hint: e.hint } : {}) });
  size += e.en.length + e.hint.length + 20;
  if (size >= CHUNK_CHARS) flush();
}
flush();
const chars = pending.reduce((n, e) => n + e.en.length, 0);
console.log(`found ${found.size}, pending ${pending.length} (${chars} chars), chunks ${count}`);
