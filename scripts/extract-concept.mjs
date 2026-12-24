// One-off helper used to port the approved "Night" concept scenes into React.
// Reads the static concept HTML and writes the scene markup as TS string modules.
// Usage: node scripts/extract-concept.mjs <concept site folder>
import fs from "node:fs";
import path from "node:path";

const src = process.argv[2];
if (!src) throw new Error("Pass the concept site folder");
const outDir = path.join(process.cwd(), "components", "scenes", "markup");
fs.mkdirSync(outDir, { recursive: true });

const read = (f) => fs.readFileSync(path.join(src, f), "utf8");
const between = (html, startRe, endTag) => {
  const s = html.search(startRe);
  if (s < 0) throw new Error("start not found " + startRe);
  const e = html.indexOf(endTag, s);
  return html.slice(s, e + endTag.length);
};

function tidy(html) {
  return html
    .replace(/\r/g, "")
    // Intro heading becomes an h2 so each page keeps a single, SEO-focused h1 below the scene.
    .replace(/<h1>([\s\S]*?)<\/h1>/g, '<h2 class="intro-h">$1</h2>')
    .replace(/\s+xmlns="http:\/\/www\.w3\.org\/2000\/svg"/g, "")
    .replace(/  +/g, " ");
}

function emit(name, html) {
  const file = path.join(outDir, name + ".ts");
  const body = `// Generated from the approved concept by scripts/extract-concept.mjs. Edit with care.\nconst html = ${JSON.stringify(html)};\nexport default html;\n`;
  fs.writeFileSync(file, body);
  console.log(name, html.length);
}

for (const [page, name] of [
  ["junk-removal.html", "junk"],
  ["roof-moss.html", "roof"],
  ["pressure-washing.html", "wash"],
]) {
  const h = read(page);
  const scene = tidy(between(h, /<section class="scrolly"/, "</section>"));
  // inner of the scrolly section (we render the <section> in React)
  const inner = scene.replace(/^<section[^>]*>/, "").replace(/<\/section>$/, "");
  emit(name + "-scene", inner);
  const finale = tidy(between(h, /<section class="finale"/, "</section>"));
  const grid = between(finale, /<div class="wrap fin-grid">/, "</figure>\n</div>");
  emit(name + "-finale", grid);
}
