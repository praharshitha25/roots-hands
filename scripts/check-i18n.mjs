// Checks lib/translations.json: every entry has Telugu + Hindi with the same {placeholders},
// and every toast literal (translated at runtime, so tsc can't see it) has an entry.
import { readFileSync, readdirSync, statSync } from "node:fs";
import { join } from "node:path";

const dict = JSON.parse(readFileSync("lib/translations.json", "utf8"));
const placeholders = (s) => (s.match(/\{\w+\}/g) ?? []).sort().join(",");
const problems = [];

for (const [key, entry] of Object.entries(dict)) {
  for (const lang of ["te", "hi"]) {
    if (!entry[lang]?.trim()) problems.push(`missing ${lang}: ${key}`);
    else if (placeholders(entry[lang]) !== placeholders(key)) problems.push(`placeholder mismatch (${lang}): ${key}`);
  }
}

const files = (dir) => readdirSync(dir).flatMap((name) => {
  const path = join(dir, name);
  return statSync(path).isDirectory() ? files(path) : /\.tsx?$/.test(name) ? [path] : [];
});
for (const file of ["app", "components"].flatMap(files)) {
  const source = readFileSync(file, "utf8");
  // setToast( ... ) with up to one level of nested parentheses; every non-empty string literal inside must be a key.
  for (const call of source.matchAll(/setToast\(((?:[^()]|\([^()]*\))*)\)/g)) {
    for (const [, literal] of call[1].matchAll(/"([^"]+)"/g)) {
      if (!(literal in dict)) problems.push(`toast without translation in ${file}: ${literal}`);
    }
  }
}

if (problems.length) {
  console.error(problems.join("\n"));
  process.exit(1);
}
console.log(`i18n ok: ${Object.keys(dict).length} strings in English, Telugu and Hindi`);
