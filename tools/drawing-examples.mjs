// Renders the example pictures in docs/drawing-style.md into docs/drawing-style/, with English labels, so they stay
// in step with the drawings: re-run it after changing one of them.
//   node tools/drawing-examples.mjs
import { mkdir, writeFile } from "node:fs/promises";
import sharp from "sharp";
import { en, BOOKS } from "../src/content.js";
import { art, bookArt } from "../src/build/pictures.js";
import { problems } from "../src/build/checks.js";
import { renderStrip } from "../src/og.js";

// file name → its drawings, each [name, ...args] as in a stack.js; a book's drawings name the book first
const EXAMPLES = {
  "real-thing": [["skillFile"], ["ccHookJson"], ["table", 1]],
  "cast": [["agTool", "tools"], ["people"], ["readMore"]],
  "colours": [["agAllow"], ["agRules"]],
  "two-halves": [["skillDesc"], ["agPlug"]],
  "flows": [["agLoop", "tools"], ["mlLoop", ["train", "test"], true], ["mcpBuild"]],
  "build-up": [["errPlot", 1], ["errPlot", 2], ["errPlot", 3], ["errPlot", 4]],
  "verdicts": [["fitPlot", "over"], ["madeUp"], ["table", 4]],
  "books": [["outliers", "outPlanes"], ["outliers", "outBirthMonths"], ["outliers", "outHonor"]],
};

const OUT = new URL("../docs/drawing-style/", import.meta.url);
await mkdir(OUT, { recursive: true });
for (const [file, specs] of Object.entries(EXAMPLES)) {
  const drawings = specs.map(spec => {
    const book = BOOKS.find(b => b.slug === spec[0]);
    return book ? bookArt(en, book, spec.slice(1), file) : art(en, spec, file);
  });
  if (problems.length) { console.error(problems.join("\n")); process.exit(1); }
  const webp = await sharp(renderStrip(drawings)).webp({ quality: 80, effort: 6 }).toBuffer();
  await writeFile(new URL(`${file}.webp`, OUT), webp);
  console.log(`docs/drawing-style/${file}.webp  ${specs.length} drawings, ${Math.round(webp.length / 1024)} KB`);
}
