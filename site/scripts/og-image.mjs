// Image Open Graph 1200x630 (aperçus Facebook / WhatsApp) à partir d'une photo réelle du chantier.
import sharp from "sharp";
const W = 1200, H = 630;
const photo = await sharp("public/photos/progress-053.jpg").resize(620, H, { fit: "cover", position: "centre" }).toBuffer();
const bars = [0.62, 0.8, 1, 0.88, 0.7, 0.94, 0.56]
  .map((h, i) => `<rect x="${70 + i * 30}" y="${560 - 90 * h}" width="20" height="${90 * h}" fill="${i === 2 ? "#b8141d" : "#ffffff"}"/>`)
  .join("");
const svg = `<svg width="${W}" height="${H}" xmlns="http://www.w3.org/2000/svg">
  <rect width="580" height="${H}" fill="#101646"/>
  <text x="70" y="120" font-family="Arial, Helvetica, sans-serif" font-weight="700" font-size="44" fill="#ffffff" letter-spacing="3">SB PROM</text>
  <text x="70" y="158" font-family="Arial, Helvetica, sans-serif" font-size="22" fill="#b9c0e0">Promotion immobilière</text>
  <text x="70" y="270" font-family="Arial, Helvetica, sans-serif" font-weight="700" font-size="46" fill="#ffffff">Votre appartement</text>
  <text x="70" y="326" font-family="Arial, Helvetica, sans-serif" font-weight="700" font-size="46" fill="#ffffff">face à la Méditerranée</text>
  <text x="70" y="390" font-family="Arial, Helvetica, sans-serif" font-size="24" fill="#b9c0e0">Kharrouba, Mostaganem · Médiouni, Oran</text>
  ${bars}
  <line x1="70" y1="560" x2="510" y2="560" stroke="#ffffff" stroke-opacity="0.4"/>
</svg>`;
await sharp({ create: { width: W, height: H, channels: 3, background: "#101646" } })
  .composite([{ input: photo, left: 580, top: 0 }, { input: Buffer.from(svg), left: 0, top: 0 }])
  .jpeg({ quality: 85 })
  .toFile("public/og/sbprom-og.jpg");
console.log("ok");
