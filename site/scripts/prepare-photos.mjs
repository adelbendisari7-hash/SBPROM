// Prépare les photos du site à partir des originaux (sources/facebook/originals) :
// recadre le bas des photos 4:3 prises au téléphone (filigrane « Redmi Note 8T »),
// limite la taille à 2000 px et régénère src/content/photos.ts.
import sharp from "sharp";
import fs from "node:fs";
import path from "node:path";

const SRC = path.resolve("../sources/facebook/originals");
const OUT = path.resolve("public/photos");
const entries = [];
for (const file of fs.readdirSync(SRC).filter((f) => f.endsWith(".jpg")).sort()) {
  const img = sharp(path.join(SRC, file));
  const { width, height } = await img.metadata();
  const phone = (width === 2048 && height === 1536) || (width === 1536 && height === 2048);
  const crop = phone ? Math.round(Math.min(width, height) * 0.12) : 0; // filigrane : ~11 % du petit côté depuis le bas
  let pipe = sharp(path.join(SRC, file)).extract({ left: 0, top: 0, width, height: height - crop });
  pipe = pipe.resize({ width: 2000, height: 2000, fit: "inside", withoutEnlargement: true });
  const { info } = await pipe.jpeg({ quality: 82, mozjpeg: true }).toFile(path.join(OUT, file)).then((info) => ({ info }));
  entries.push({ name: file.replace(/\.jpg$/, ""), w: info.width, h: info.height });
}
const body = entries.map((e) => `  "${e.name}": { src: "/photos/${e.name}.jpg", width: ${e.w}, height: ${e.h} },`).join("\n");
fs.writeFileSync(
  "src/content/photos.ts",
  `// Généré par scripts/prepare-photos.mjs. Photos réelles issues de la page Facebook SB Prom.\nexport type Photo = { src: string; width: number; height: number };\n\nexport const photos = {\n${body}\n} satisfies Record<string, Photo>;\n\nexport type PhotoKey = keyof typeof photos;\n`,
);
console.log(entries.length, "photos");
