import fs from 'node:fs';
import path from 'node:path';
import sharp from 'sharp';

const root = process.cwd();
const outDir = path.join(root, 'public', 'assets', 'optimized');
fs.mkdirSync(outDir, { recursive: true });

const targets = [
  {
    src: 'public/assets/branding/ASME-BSACIST 1x1.jpg',
    name: 'asme-bsacist-square',
    maxWidth: 600,
  },
  {
    src: 'public/assets/events/industrix/industrix poster (2).png',
    name: 'asme-bsacist-logo',
    maxWidth: 640,
  },
  {
    src: 'public/assets/branding/crescent-logo.png',
    name: 'crescent-logo',
    maxWidth: 480,
  },
  {
    src: 'public/assets/branding/Untitled design (2).png',
    name: 'asme-crescent-lockup',
    maxWidth: 960,
  },
  {
    src: 'public/assets/campus/DEPARTMENT OF MECHANICAL ENGINEERING.png',
    name: 'mech-building',
    maxWidth: 1400,
  },
  {
    src: 'public/assets/events/industrix/industrix logo (1).png',
    name: 'industrix-wordmark',
    maxWidth: 1200,
  },
  {
    src: 'public/assets/events/industrix/industrix logo png.png',
    name: 'industrix-emblem',
    maxWidth: 900,
  },
];

async function run() {
  for (const item of targets) {
    const inputPath = path.join(root, item.src);
    if (!fs.existsSync(inputPath)) {
      console.warn(`Skipping missing asset: ${item.src}`);
      continue;
    }

    const base = sharp(inputPath).resize({
      width: item.maxWidth,
      withoutEnlargement: true,
    });

    await base.clone().webp({ quality: 86 }).toFile(path.join(outDir, `${item.name}.webp`));
    await base.clone().avif({ quality: 65 }).toFile(path.join(outDir, `${item.name}.avif`));
    const meta = await base.clone().metadata();
    console.log(`Optimized ${item.name} (${meta.width}x${meta.height})`);
  }

  // Generate crisp square favicons from the official ASME BSACIST 1x1 logo
  const squareLogo = path.join(root, 'public/assets/branding/ASME-BSACIST 1x1.jpg');
  if (fs.existsSync(squareLogo)) {
    const sizes = [
      { size: 32, dest: 'public/favicon-32x32.png' },
      { size: 192, dest: 'public/favicon-192x192.png' },
      { size: 180, dest: 'public/apple-touch-icon.png' },
    ];
    for (const { size, dest } of sizes) {
      await sharp(squareLogo)
        .resize(size, size, { fit: 'contain', background: { r: 255, g: 255, b: 255, alpha: 1 } })
        .png()
        .toFile(path.join(root, dest));
    }
    console.log('Generated favicons from ASME-BSACIST 1x1.jpg');
  }
}

run().catch((err) => {
  console.error(err);
  process.exit(1);
});
