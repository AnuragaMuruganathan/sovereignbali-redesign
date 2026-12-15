// Converts the client's original assets (downloaded to a raw folder) into compressed WebP for /public/img.
// Usage: node scripts/optimize-images.mjs <rawDir>
import sharp from 'sharp'; import fs from 'fs'; import path from 'path';
const raw = process.argv[2]; const out = 'public/img'; fs.mkdirSync(out, { recursive: true });
// [source file, output name, max width, quality]
const map = [
  ['2023_02_Hotel-Tampak-Depan-scaled.jpg','hero-facade',1920,70],
  ['2023_02_11.jpg','lounge',1200,72],['2023_02_18-1-1024x683-1.jpg','skypool-sunset',1024,74],
  ['2023_02_28.jpg','room-city',900,74],
  ['2023_02_deluxe-double-1.jpg','deluxe-double',800,76],['2023_02_deluxe-twin-2.jpg','deluxe-twin',800,76],
  ['2023_02_grand-deluxe-double-bed-2.jpg','club-double',800,76],['2023_02_Grand-Deluxe-Double-Bed-1.jpg','club-bed',800,76],['2023_02_Grand-Deluxe-Bathroom-2.jpg','club-bath',800,76],
  ['2023_02_Junior-Suite-2.jpg','junior-room',800,76],['2023_02_Junior-Suite-1-e1675558362629.jpg','junior-desk',800,76],['2023_02_Junior-Suite-Bathroom-1.jpg','junior-bath',800,76],
  ['2023_02_Executive-Suite-4.jpg','exec-room',1024,76],['2023_02_6.-executive-Suite-Photo-1024x589-1.jpg','exec-living',1024,76],['2023_02_Executive-Suite-Bathroom.jpg','exec-bath',800,76],
  ['2023_02_maisa.png','maisa',1600,72],['2023_02_RESTO-1024x576-2.jpg','meliwis',1024,74],['2023_02_22-1.jpg','owlstone',1000,74],
  ['2023_02_1-1024x663-1.jpg','skypool-dinner',1024,74],['2023_02_10.jpg','skypool-night',960,74],
  ['2023_02_4-1024x683-1.jpg','spa-petals',1024,74],
  ['2023_02_Avalon-Jacuzzi-resize-1024x683-1.jpg','jacuzzi',1024,74],['2023_02_Fitness-Center.jpg','fitness',1024,74],
  ['2023_02_Ballroom.jpg','ballroom',960,74],['2023_02_meeting-room.jpg','ballroom-gala',1024,74],['2023_02_DSC06898Resized-1024x576-1.jpg','event-banquet',1024,74],
  ['2023_02_ubud.jpg','dest-ubud',900,72],['2023_02_souvenir-center.jpg','dest-souvenir',900,72],['2023_02_jimbaran-seafood.jpg','dest-jimbaran',900,72],
  ['2023_02_GWK.jpg','dest-gwk',900,72],['2023_02_bali-airport.jpg','dest-airport',900,72],['2023_02_kuta-beach-1024x683-1.jpg','dest-kuta',900,72],
  ['2023_02_WATER-SPORT-TANJUNG-BENOA.jpg','dest-benoa',900,72],['2023_02_uluwatu-temple-1024x884-1.jpg','dest-uluwatu',900,72],['2023_02_sanur.jpg','dest-sanur',900,72],
  ['2023_02_beach-sunset-kuta-beach-5111606-1024x585-1.jpg','kuta-sunset',1024,74],
];
let total = 0;
for (const [src, name, w, q] of map) {
  const p = path.join(raw, src); const o = path.join(out, name + '.webp');
  const info = await sharp(p).rotate().resize({ width: w, withoutEnlargement: true }).webp({ quality: q, effort: 6 }).toFile(o);
  total += info.size; console.log(name.padEnd(16), `${info.width}x${info.height}`.padEnd(10), (info.size / 1024 | 0) + 'KB');
}
// The hero's portrait crops (hero-*-sm.webp) were cut by hand for the arch frame: do not regenerate them here.
// logo: trim transparent padding, keep the original artwork
const logo = await sharp(path.join(raw, '2024_03_cropped-souverign-logo.png')).trim().resize({ width: 640, withoutEnlargement: true }).png({ compressionLevel: 9, palette: true }).toFile('public/logo.png');
console.log('logo', logo.width + 'x' + logo.height, (logo.size / 1024 | 0) + 'KB');
const chse = await sharp(path.join(raw, '2023_02_HNB-CHSE-Certificate-300x169-1.png')).webp({ quality: 85 }).toFile(path.join(out, 'chse.webp'));
console.log('chse', chse.width + 'x' + chse.height);
console.log('TOTAL images', (total / 1024 / 1024).toFixed(2) + ' MB');
