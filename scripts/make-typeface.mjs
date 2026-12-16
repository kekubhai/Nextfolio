// Converts a font file into the JSON "typeface" format used by three.js FontLoader.
// Usage: node scripts/make-typeface.mjs <font.woff|ttf|otf> <out.json> [chars]
import fs from "node:fs";
import opentype from "opentype.js";

const [src, out, chars = "ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789!?&.-"] = process.argv.slice(2);
const buf = fs.readFileSync(src);
const font = opentype.parse(buf.buffer.slice(buf.byteOffset, buf.byteOffset + buf.byteLength));
const r = (n) => Math.round(n);

const glyphs = {};
for (const ch of chars) {
  const g = font.charToGlyph(ch);
  const path = g.getPath(0, 0, font.unitsPerEm);
  // opentype paths are y-down; three expects font units with y-up
  const o = path.commands
    .map((c) => {
      switch (c.type) {
        case "M": return `m ${r(c.x)} ${r(-c.y)}`;
        case "L": return `l ${r(c.x)} ${r(-c.y)}`;
        case "Q": return `q ${r(c.x)} ${r(-c.y)} ${r(c.x1)} ${r(-c.y1)}`;
        case "C": return `b ${r(c.x)} ${r(-c.y)} ${r(c.x1)} ${r(-c.y1)} ${r(c.x2)} ${r(-c.y2)}`;
        case "Z": return "z";
        default: return "";
      }
    })
    .join(" ");
  const bb = g.getBoundingBox();
  glyphs[ch] = { ha: r(g.advanceWidth), x_min: r(bb.x1), x_max: r(bb.x2), o };
}

const json = {
  glyphs,
  familyName: font.names.fontFamily?.en ?? "Font",
  ascender: font.ascender,
  descender: font.descender,
  underlinePosition: font.tables.post?.underlinePosition ?? -100,
  underlineThickness: font.tables.post?.underlineThickness ?? 50,
  boundingBox: { xMin: font.tables.head.xMin, yMin: font.tables.head.yMin, xMax: font.tables.head.xMax, yMax: font.tables.head.yMax },
  resolution: font.unitsPerEm,
  original_font_information: { format: 0, copyright: font.names.copyright?.en ?? "" },
};
fs.writeFileSync(out, JSON.stringify(json));
console.log(`wrote ${out} (${Object.keys(glyphs).length} glyphs, ${fs.statSync(out).size} bytes)`);
