// Rebuild derivatives from retained, approved originals. No remote imagery.
import sharp from 'sharp';
import fs from 'node:fs/promises';
await fs.mkdir('public/icons', { recursive: true });
for (const name of ['hero-image', 'prosite-15-dumpster', 'prosite-20-dumpster']) {
  await sharp(`public/${name}.png`).webp({ lossless: true }).toFile(`public/${name}.webp`);
}
await sharp('public/prosite-dumpsters-logo.png').resize(480,320).webp({lossless:true}).toFile('public/logo-display.webp');
for (const size of [32,48,96,180]) await sharp('public/prosite-icon.png').resize(size,size).png().toFile(`public/icons/icon-${size}.png`);
const photo = await sharp('public/hero-image.png').resize(650,630,{fit:'cover',position:'right'}).toBuffer();
const logo = await sharp('public/prosite-dumpsters-logo.png').resize(500,333).toBuffer();
const text = Buffer.from('<svg width="1200" height="630"><rect width="550" height="630" fill="white"/><text x="35" y="400" fill="#0f2747" font-family="Arial" font-size="30" font-weight="bold">Dumpster Rentals</text><text x="35" y="443" fill="#0f2747" font-family="Arial" font-size="30" font-weight="bold">&amp; Junk Removal</text><text x="35" y="500" fill="#0f2747" font-family="Arial" font-size="26">Northwest Florida</text><text x="35" y="555" fill="#0f2747" font-family="Arial" font-size="26">850-990-DUMP</text></svg>');
await sharp({create:{width:1200,height:630,channels:3,background:'#0f2747'}}).composite([{input:photo,left:550,top:0},{input:text},{input:logo,left:25,top:25}]).jpeg({quality:92}).toFile('public/og-default.jpg');
