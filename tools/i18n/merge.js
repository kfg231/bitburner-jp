/**
 * Validates translator output and merges it into src/i18n/ja.json.
 * Usage: node tools/i18n/merge.js
 * Reads .i18n-work/chunks/NNN.json and .i18n-work/out/NNN.json ({ "<id>": "<japanese>" }).
 * Rejected or missing entries are listed per chunk and stay English.
 */
const fs = require("fs");
const path = require("path");

const root = path.resolve(__dirname, "../..");
const work = path.join(root, ".i18n-work");
const target = path.join(root, "src/i18n/ja.json");
const dictionary = JSON.parse(fs.readFileSync(target, "utf8"));

const placeholders = (s) => (s.match(/\{\d+\}/g) || []).sort().join();

let merged = 0;
const problems = [];
for (const name of fs.readdirSync(path.join(work, "chunks")).sort()) {
  const entries = JSON.parse(fs.readFileSync(path.join(work, "chunks", name), "utf8"));
  let out;
  try {
    out = JSON.parse(fs.readFileSync(path.join(work, "out", name), "utf8"));
  } catch (error) {
    problems.push(`${name}: unreadable output (${error.message.slice(0, 120)})`);
    continue;
  }
  const bad = [];
  for (const { id, en } of entries) {
    const ja = out[id];
    if (typeof ja !== "string" || !ja.trim() || placeholders(ja) !== placeholders(en)) bad.push(id);
    else {
      dictionary[en] = ja.trim();
      merged++;
    }
  }
  if (bad.length) problems.push(`${name}: ${bad.length} bad/missing ids: ${bad.slice(0, 30).join(",")}`);
}

const sorted = Object.fromEntries(Object.entries(dictionary).sort(([a], [b]) => a.localeCompare(b)));
fs.writeFileSync(target, JSON.stringify(sorted, null, 1) + "\n");
console.log(`merged ${merged}, dictionary size ${Object.keys(sorted).length}`);
console.log(problems.join("\n") || "no problems");
