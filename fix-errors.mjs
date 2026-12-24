// Run from the project root:  node fix-errors.mjs
import fs from "node:fs";
import path from "node:path";

const FILE = "app/data/collegeShared.ts";
const src = fs.readFileSync(FILE, "utf8");
const broken = /export const campusPhoto =[^\n]*\r?\n[^\n]*document\.querySelectorAll[^\n]*/;

if (broken.test(src)) {
  if (!fs.existsSync(`${FILE}.bak`)) fs.writeFileSync(`${FILE}.bak`, src);
  const fixed =
    "export const campusPhoto = (slug: string, n: number = 1) =>\n" +
    "  `/images/paramedical-colleges/${slug}-0${n}.webp`;";
  fs.writeFileSync(FILE, src.replace(broken, () => fixed));
  console.log(`Fixed ${FILE} (backup: ${FILE}.bak)`);
} else {
  console.log(`Nothing changed: the broken campusPhoto was not found in ${FILE}`);
}

// Show which lines still point at /college-logos/
console.log("\nLines that use college-logos:");
const walk = (dir) => {
  if (!fs.existsSync(dir)) return;
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) walk(full);
    else if (/\.(tsx?|jsx?)$/.test(entry.name)) {
      fs.readFileSync(full, "utf8").split(/\r?\n/).forEach((line, i) => {
        if (line.includes("college-logos")) console.log(`${full}:${i + 1}  ${line.trim().slice(0, 200)}`);
      });
    }
  }
};
["app", "components", "src", "lib"].forEach(walk);