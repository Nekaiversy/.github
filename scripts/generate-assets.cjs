/** Original Nekaiversy vector geometry and deterministic PNG exports. */
'use strict';

const BRAND = Object.freeze({
  graphite: '#181716',
  graphiteRaised: '#22201E',
  border: '#3A3531',
  ink: '#E5E0D8',
  muted: '#AEA298',
  accent: '#B07764',
  font: "'Segoe UI', Inter, Arial, sans-serif",
  avatarSize: 512,
  bannerWidth: 1600,
  bannerHeight: 480,
});

const fs = require('node:fs');
const path = require('node:path');
const sharp = require('sharp');
const assets = path.resolve(__dirname, '..', 'assets');

function monogram() {
  return `<path fill="${BRAND.ink}" d="M128 128H192V384H144L128 368Z"/>
  <path fill="${BRAND.ink}" d="M320 128H368L384 144V384H320Z"/>
  <path fill="${BRAND.accent}" d="M176 128H240L336 384H272Z"/>`;
}

function svg(width, height, title, description, content) {
  return `<svg xmlns="http://www.w3.org/2000/svg" width="${width}" height="${height}" viewBox="0 0 ${width} ${height}" role="img" aria-labelledby="title desc">
<title id="title">${title}</title>
<desc id="desc">${description}</desc>
${content}
</svg>\n`;
}

async function main() {
  fs.mkdirSync(assets, { recursive: true });
  const logo = svg(512, 512, 'Nekaiversy monogram',
    'A geometric N with two warm ivory pillars and a muted rust diagonal. Transparent background.', monogram());
  const avatar = svg(512, 512, 'Nekaiversy',
    'A geometric N in warm ivory and muted rust on deep graphite, designed for a small circular avatar.',
    `<rect width="512" height="512" fill="${BRAND.graphite}"/>
<path d="M64 96V64H96M416 64H448V96M448 416V448H416M96 448H64V416" fill="none" stroke="${BRAND.border}" stroke-width="2"/>
${monogram()}`);
  const banner = svg(BRAND.bannerWidth, BRAND.bannerHeight, 'Nekaiversy — home of Abjection',
    'Nekaiversy. Home of Abjection. Medicine, physiology, survival. Minecraft and Fabric.',
    `<rect width="1600" height="480" fill="${BRAND.graphite}"/>
<path d="M1120 0H1600V480H1300L1060 240Z" fill="${BRAND.graphiteRaised}"/>
<path d="M1170 0L970 240L1170 480M1460 0L1260 240L1460 480" fill="none" stroke="${BRAND.border}" stroke-width="1"/>
<path d="M110 86H143" stroke="${BRAND.accent}" stroke-width="4"/>
<g font-family="${BRAND.font}">
  <text x="162" y="94" fill="${BRAND.accent}" font-size="22" font-weight="600" letter-spacing="3">MINECRAFT / FABRIC</text>
  <text x="104" y="214" fill="${BRAND.ink}" font-size="104" font-weight="700" letter-spacing="-3">Nekaiversy</text>
  <text x="110" y="280" fill="${BRAND.ink}" font-size="33" font-weight="400">Home of Abjection.</text>
  <text x="110" y="386" fill="${BRAND.muted}" font-size="24" font-weight="400" letter-spacing=".4">Medicine. Physiology. Survival.</text>
</g>
<g transform="translate(1072 -16) scale(1)">${monogram()}</g>
<path d="M110 430H1490" stroke="${BRAND.border}" stroke-width="1"/>
<path d="M110 430H190" stroke="${BRAND.accent}" stroke-width="2"/>`);

  const sources = { 'logo.svg': logo, 'avatar.svg': avatar, 'banner.svg': banner };
  for (const [name, source] of Object.entries(sources)) fs.writeFileSync(path.join(assets, name), source, 'utf8');
  for (const [name, source, width, height] of [
    ['avatar.png', avatar, BRAND.avatarSize, BRAND.avatarSize],
    ['banner.png', banner, BRAND.bannerWidth, BRAND.bannerHeight],
  ]) {
    await sharp(Buffer.from(source), { density: 192 }).resize(width, height)
      .png({ compressionLevel: 9, adaptiveFiltering: true }).toFile(path.join(assets, name));
  }
  const report = [];
  for (const name of Object.keys(sources).concat(['avatar.png', 'banner.png'])) {
    const file = path.join(assets, name);
    const metadata = name.endsWith('.png') ? await sharp(file).metadata() : null;
    report.push({ file: name, bytes: fs.statSync(file).size,
      ...(metadata ? { width: metadata.width, height: metadata.height, format: metadata.format } : {}) });
  }
  console.log(JSON.stringify({ sharpVersion: sharp.versions.sharp, files: report }, null, 2));
}

main().catch(error => { console.error(error); process.exitCode = 1; });
