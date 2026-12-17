// Generates print-ready QR codes for the reception programme page.
// Usage: node scripts/make-programme-qr.mjs  → output/programme-qr.png, output/programme-qr.svg
import { mkdir, writeFile } from "node:fs/promises";
import { fileURLToPath } from "node:url";
import path from "node:path";
import QRCode from "qrcode";

const URL = "https://racheal-christian-invites.netlify.app/programme";
const outDir = path.join(path.dirname(fileURLToPath(import.meta.url)), "..", "output");

const options = {
  errorCorrectionLevel: "H",
  margin: 4, // standard 4-module quiet zone
  color: { dark: "#4B2A1EFF", light: "#FFFFFFFF" },
};

await mkdir(outDir, { recursive: true });

const pngPath = path.join(outDir, "programme-qr.png");
await QRCode.toFile(pngPath, URL, { ...options, type: "png", width: 2000 });

const svgPath = path.join(outDir, "programme-qr.svg");
const svg = await QRCode.toString(URL, { ...options, type: "svg", width: 2000 });
await writeFile(svgPath, svg);

console.log(`Encoded: ${URL}`);
console.log(`Wrote ${path.relative(process.cwd(), pngPath)}`);
console.log(`Wrote ${path.relative(process.cwd(), svgPath)}`);
