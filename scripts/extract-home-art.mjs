// One-off helper: copies the three mini service illustrations from the Night Shift
// concept into components/home-art.ts. Usage: node scripts/extract-home-art.mjs <night-shift.html>
import fs from "node:fs";

const src = fs.readFileSync(process.argv[2], "utf8");
const arts = [...src.matchAll(/<div class="seg-art">(<svg[\s\S]*?<\/svg>)<\/div>/g)].map((m) => m[1]);
if (arts.length !== 3) throw new Error(`expected 3 illustrations, found ${arts.length}`);
const names = ["junkArt", "roofArt", "washArt"];
const out =
  "// Mini illustrations for the home service cards (from the Night Shift concept).\n" +
  names.map((n, i) => `export const ${n} = ${JSON.stringify(arts[i])};\n`).join("");
fs.writeFileSync("components/home-art.ts", out);
console.log("wrote components/home-art.ts");
