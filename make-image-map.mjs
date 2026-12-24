// Run from the project root:  node rename-management-images.mjs
// Copies each college photo to <slug>-01.webp (originals are kept)
import fs from "node:fs";
import path from "node:path";

const FOLDER = "public/images/Management-Colleges";
const DATA = "app/data/managementColleges.ts";

// File name (without -bangalore-01) -> college slug. Add a line here for any unmatched file.
const ALIASES = {
  "abbs": "acharya-bangalore-b-school-abbs",
  "acharya-bangalore-b-school": "acharya-bangalore-b-school-abbs",
  "acharya-inst-of-managemnt-and-sciences": "acharya-institute-of-management-and-sciences",
  "acharya-institute-of-graduate-studies-aigs": "acharya-institute-of-graduate-studies",
  "cmr-university-city-campus-hrbr-layout": "cmr-university",
  "cmr-institute-of-management-studies-autonomous-cmrims": "cmr-institute-of-management-studies-cmrims",
  "jain-deemed-to-be-university": "jain-university",
  "kristu-jayanti": "kristu-jayanti-college",
  "kristu-jayanti-university": "kristu-jayanti-college",
  "mount-carmel-college-autonomous": "mount-carmel-college",
  "rims": "ramaiah-institute-of-management-rims",
  "ramaiah-inst-of-management": "ramaiah-institute-of-management-rims",
  "ramaiah-college-of-arts-science-and-commerce-rcasc": "ms-ramaiah-college-of-arts-science-and-commerce-rcasc",
  "ms-ramiah-college-of-arts-science-and-commerce": "ms-ramaiah-college-of-arts-science-and-commerce-rcasc",
  "ms-ramaiah-university-of-applied-sciences-msruas": "ms-ramaiah-university-of-applied-sciences",
  "narsee-monjee-institute-of-management-studies-nmims-university": "narsee-monjee-institute-of-management-studies-nmims",
  "symbiosis": "symbiosis-international-university",
  "symbiosis-international-university-siu": "symbiosis-international-university",
  "st-joseph-university": "st-josephs-university",
  "ifim": "ifim-institutions",
  "regiional-college-of-management": "regional-college-of-management",
  "rr-gropup-of-institutions": "rr-group-of-institutions",
};

const norm = (s) => s.toLowerCase().replace(/&/g, "and").replace(/[^a-z0-9]/g, "");

const data = fs.readFileSync(DATA, "utf8");
const colleges = [...data.matchAll(/name:\s*"([^"]+)",\s*slug:\s*"([^"]+)"/g)];
const keys = new Map();
for (const [, name, slug] of colleges) {
  keys.set(norm(name.replace(/\(.*?\)/g, "")), slug); // name without the short form
  keys.set(norm(name), slug);
}
for (const [, , slug] of colleges) keys.set(norm(slug), slug);
for (const [file, slug] of Object.entries(ALIASES)) keys.set(norm(file), slug);

const done = new Set();
const unmatched = [];
for (const file of fs.readdirSync(FOLDER).sort()) {
  if (!/\.webp$/i.test(file)) continue;
  const name = path.parse(file).name;
  if (/^\d+$/.test(name)) continue; // 1.webp ... 27.webp stay as they are
  const base = name.replace(/[-_ ]?0\d$/, "").replace(/[-_ ](bangalore|bengaluru)$/i, "");
  const slug = keys.get(norm(base));
  if (!slug) {
    unmatched.push(file);
    continue;
  }
  const target = `${slug}-01.webp`;
  if (!fs.existsSync(path.join(FOLDER, target))) {
    fs.copyFileSync(path.join(FOLDER, file), path.join(FOLDER, target));
  }
  done.add(slug);
}

// Update the NO_PHOTO list in the data file to match the folder
const noPhoto = colleges.filter(([, , s], i) => i >= 27 && !fs.existsSync(path.join(FOLDER, `${s}-01.webp`)));
const eol = data.includes("\r\n") ? "\r\n" : "\n";
const list = noPhoto.map(([, , s]) => `${eol}  "${s}",`).join("");
const block = /const NO_PHOTO = new Set(?:<string>)?\(\[[\s\S]*?\]\);/;
if (block.test(data)) {
  fs.writeFileSync(DATA, data.replace(block, () => `const NO_PHOTO = new Set<string>([${list}${eol}]);`));
}

const notWebp = fs.readdirSync(FOLDER).filter((f) => {
  if (!/\.(jpe?g|png|avif|bmp)$/i.test(f)) return false;
  const slug = keys.get(norm(path.parse(f).name.replace(/[-_ ]?0\d$/, "").replace(/[-_ ](bangalore|bengaluru)$/i, "")));
  return noPhoto.some(([, , s]) => s === slug);
});

console.log(`Colleges with an image: ${done.size}`);
console.log("\nConvert these to .webp, then run again:\n" + (notWebp.join("\n") || "none"));
console.log("\nStill missing (add a file with this name):\n" + (noPhoto.map(([, n, s]) => `${n}  ->  ${s}-01.webp`).join("\n") || "none"));