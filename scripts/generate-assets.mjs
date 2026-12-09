// Regenerates the Open Graph image and favicons from the brand SVGs and colors.
// Run with `npm run assets` after changing the logo or the colors below; commit the output.
import { readFile, writeFile } from 'node:fs/promises';
import sharp from 'sharp';

const BG = '#2B1D14'; // keep in sync with --bg (dark) in src/styles/tokens.css
const brand = new URL('../public/brand/', import.meta.url);
const out = new URL('../public/', import.meta.url);

/** Returns the inner markup and viewBox of a brand SVG, without its metadata. */
async function inner(name) {
  const svg = await readFile(new URL(name, brand), 'utf8');
  const [, x, y, w, h] = svg.match(/viewBox="([\d.]+) ([\d.]+) ([\d.]+) ([\d.]+)"/);
  const body = svg
    .replace(/<metadata>[\s\S]*?<\/metadata>/, '')
    .replace(/^[\s\S]*?<svg[^>]*>/, '')
    .replace(/<\/svg>\s*$/, '')
    .replace(/<title>[\s\S]*?<\/title>/, '');
  return { body, x: +x, y: +y, w: +w, h: +h };
}

// Open Graph image: the full logo centered on the espresso background.
const logo = await inner('guirioso-logo-dark.svg');
const scale = 2.1;
const og = `<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="630" viewBox="0 0 1200 630">
<rect width="1200" height="630" fill="${BG}"/>
<g transform="translate(${(1200 - logo.w * scale) / 2} ${(630 - logo.h * scale) / 2}) scale(${scale}) translate(${-logo.x} ${-logo.y})">${logo.body}</g>
</svg>`;
await sharp(Buffer.from(og)).png().toFile(new URL('og.png', out).pathname);

// Favicons: the mark on its rounded espresso tile.
const mark = await readFile(new URL('guirioso-mark-dark.svg', brand));
await writeFile(
  new URL('favicon.svg', out),
  (await readFile(new URL('guirioso-mark-dark.svg', brand), 'utf8'))
    .replace(/<metadata>[\s\S]*?<\/metadata>/, '')
    .replace(/ xmlns:c2pa="[^"]*"/, ''),
);
for (const [file, size] of [
  ['favicon-32.png', 32],
  ['apple-touch-icon.png', 180],
  ['icon-192.png', 192],
  ['icon-512.png', 512],
]) {
  await sharp(mark, { density: 300 }).resize(size, size).png().toFile(new URL(file, out).pathname);
}
console.log('assets written to public/');
