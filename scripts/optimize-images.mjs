// Generuje zoptymalizowane obrazy WebP z oryginałów w images-src/ do public/images/.
// Uruchom: npm run images
import sharp from "sharp";
import { mkdirSync } from "node:fs";

const SRC = "images-src";
const OUT = "public/images";
mkdirSync(OUT, { recursive: true });

const jobs = [
  // [plik źródłowy, nazwa wyjściowa, szerokości, opcje resize]
  ["trainer.jpeg", "trainer", [480, 900]],
  ["about-bg.jpg", "hero", [960, 1920]],
  ["ex1.jpg", "stretching", [640, 1200]],
  ["ex2.jpg", "strength", [640, 1200]],
  ["ex3.jpg", "core", [640, 1200]],
  ["ex4.jpg", "cardio", [640, 1200]],
  ["exercises-bg.jpg", "exercises-bg", [1600]],
  ["pricing-bg.jpg", "pricing-bg", [1600]],
  ["contact-bg.jpg", "contact-bg", [1600]],
];

for (const [file, name, widths] of jobs) {
  for (const w of widths) {
    const out = `${OUT}/${name}-${w}.webp`;
    const info = await sharp(`${SRC}/${file}`)
      .rotate()
      .resize({ width: w, withoutEnlargement: true })
      .webp({ quality: name.endsWith("-bg") ? 55 : 72 })
      .toFile(out);
    console.log(out, Math.round(info.size / 1024) + " KB");
  }
}

// Obrazek do udostępniania (Facebook, Messenger, WhatsApp, LinkedIn) 1200x630
const og = await sharp(`${SRC}/trainer.jpeg`)
  .rotate()
  .resize(1200, 630, { fit: "cover", position: "attention" })
  .jpeg({ quality: 80, mozjpeg: true })
  .toFile(`${OUT}/og-image.jpg`);
console.log(`${OUT}/og-image.jpg`, Math.round(og.size / 1024) + " KB");
