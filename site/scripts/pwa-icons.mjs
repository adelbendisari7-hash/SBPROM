// Icônes de l'application installable, générées depuis le logo (src/app/icon.svg).
import sharp from "sharp";
import fs from "node:fs";

const mark = `<defs><linearGradient id="n" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#0b0d33"/><stop offset="1" stop-color="#2a2fd0"/></linearGradient><linearGradient id="w" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#56c8ef"/><stop offset="1" stop-color="#1d6fd0"/></linearGradient></defs><polygon points="52,0 108,0 128,40 0,218" fill="#b8141d"/><polygon points="114,0 250,0 250,250 133,41" fill="url(#n)"/><g fill="url(#w)"><rect x="86" y="140" width="28" height="31"/><rect x="125" y="140" width="28" height="31"/><rect x="86" y="184" width="28" height="31"/><rect x="125" y="184" width="28" height="31"/></g>`;
// pad = marge autour du logo (viewBox 250 + 2 × pad)
const svg = (pad, radius) =>
  Buffer.from(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="${-pad} ${-pad} ${250 + 2 * pad} ${250 + 2 * pad}"><rect x="${-pad}" y="${-pad}" width="${250 + 2 * pad}" height="${250 + 2 * pad}" rx="${radius}" fill="#ffffff"/>${mark}</svg>`);

const out = [
  ["public/icon-192.png", 192, svg(40, 0)],
  ["public/icon-512.png", 512, svg(40, 0)],
  ["public/icon-maskable-512.png", 512, svg(110, 0)], // zone de sécurité pour les masques ronds
  ["src/app/apple-icon.png", 180, svg(36, 0)],
];
for (const [file, size, buf] of out) {
  await sharp(buf, { density: 300 }).resize(size, size).png().toFile(file);
  console.log(file, fs.statSync(file).size);
}
