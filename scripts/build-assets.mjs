// Builds web copies of the ORIGINAL site assets (docs/source-audit/original-assets is never modified).
// - Photos  -> public/img/<slug>-1600.webp + <slug>-800.webp (never upscaled)
// - Video   -> public/video/hero-1920.mp4 + hero-1280.mp4 + poster
// - Logo    -> public/img/logo-mark-*.webp + src/app/icon.png
// - Fonts   -> src/fonts/*.woff2 (self-hosted, OFL)
// Writes src/data/images.json  { slug: { w, h, sizes: [800,1600] } }
import fs from 'node:fs';
import path from 'node:path';
import { execFileSync } from 'node:child_process';
import sharp from 'sharp';
import ffmpeg from 'ffmpeg-static';

const ROOT = process.cwd();
const SRC = path.join(ROOT, 'docs/source-audit/original-assets');
const OUT = path.join(ROOT, 'public/img');
const VID = path.join(ROOT, 'public/video');
fs.mkdirSync(OUT, { recursive: true });
fs.mkdirSync(VID, { recursive: true });
fs.mkdirSync(path.join(ROOT, 'src/data'), { recursive: true });
fs.mkdirSync(path.join(ROOT, 'src/fonts'), { recursive: true });

const FOLDERS = ['branch-ubud', 'branch-tropical', 'home-gallery', 'home-treatment-menu', 'healing-retreat', 'blog', 'awards', 'home-campaign'];
const SKIP = [/-mobile-832w/, /sangspa-.*-destination/, /sangspa-yoga-2025/, /e1771827850561/, /e1771827874161/, /e1771830616422/];

const slugOf = (folder, file) => {
  let s = file.replace(/\.(jpe?g|png|webp)(\.jpe?g)?$/i, '').replace(/\.jpg$/i, '').toLowerCase();
  s = s
    .replace(/^sang-spa-yoga-visual-serenity/, 'moment-')
    .replace(/^sang-spa-tropical-facilities-/, 'trop-fac-')
    .replace(/^sang-spa-tropical-menu-/, 'trop-menu-')
    .replace(/^sang-spa-yogadsc/, 'ubud-menu-dsc')
    .replace(/^sang-spa-yoga-/, 'ubud-menu-')
    .replace(/^sang-spa-/, '')
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '');
  const pre = { 'branch-ubud': 'ubud-', 'branch-tropical': 'trop-', 'home-gallery': 'gal-', 'home-treatment-menu': 'home-menu-', 'healing-retreat': 'retreat-', blog: 'blog-', awards: 'award-', 'home-campaign': 'offer-' }[folder];
  if (s.startsWith(pre) || s.startsWith('ubud-') || s.startsWith('trop-') || s.startsWith('moment-') || s.startsWith('award-')) {
    if (folder === 'branch-tropical' && s.startsWith('moment-')) return 'trop-' + s;
    if (folder === 'healing-retreat' && s.startsWith('moment-')) return 'retreat-' + s;
    if (folder === 'home-gallery' && s.startsWith('moment-')) return 'gal-' + s;
    return s;
  }
  return pre + s;
};

const manifest = {};
for (const folder of FOLDERS) {
  for (const file of fs.readdirSync(path.join(SRC, folder))) {
    if (!/\.(jpe?g|png|webp)$/i.test(file) || SKIP.some((r) => r.test(file))) continue;
    const slug = slugOf(folder, file);
    const input = path.join(SRC, folder, file);
    const meta = await sharp(input).rotate().metadata();
    const w = meta.autoOrient?.width ?? meta.width;
    const h = meta.autoOrient?.height ?? meta.height;
    const sizes = [];
    for (const target of [800, 1600]) {
      const width = Math.min(target, w);
      if (sizes.length && width === sizes[sizes.length - 1]) continue;
      const outFile = path.join(OUT, `${slug}-${target}.webp`);
      if (!fs.existsSync(outFile)) {
        await sharp(input).rotate().resize({ width, withoutEnlargement: true }).webp({ quality: target === 800 ? 74 : 78, effort: 5 }).toFile(outFile);
      }
      sizes.push(target);
      if (width < target) break;
    }
    manifest[slug] = { w, h, sizes, from: `${folder}/${file}` };
  }
}

// Logo mark (transparent) + favicon
await sharp(path.join(SRC, 'brand-logo/sang-spa-yoga-visual-serenity1774421774.png')).trim().resize({ width: 192 }).webp({ quality: 90 }).toFile(path.join(OUT, 'logo-mark-192.webp'));
await sharp(path.join(SRC, 'brand-logo/sang-spa-yoga-visual-serenity1774421774.png')).trim().resize({ width: 96 }).webp({ quality: 90 }).toFile(path.join(OUT, 'logo-mark-96.webp'));
await sharp(path.join(SRC, 'brand-logo/cropped-sang-spa-yoga-visual-serenitylogo-sangspa-gold-transparan2-e1771831007870.png')).resize({ width: 192 }).png().toFile(path.join(ROOT, 'src/app/icon.png'));
await sharp(path.join(SRC, 'brand-logo/sang-spa-yoga-visual-serenitylogo-sangspa-gold-transparan2.png')).trim().resize({ width: 600 }).webp({ quality: 90 }).toFile(path.join(OUT, 'logo-full-600.webp'));
// Enso ring = the logo's own brush circle with the stones erased (the site's one ornament)
{
  const src = path.join(SRC, 'brand-logo/sang-spa-yoga-visual-serenity1774421774.png');
  const meta = await sharp(src).metadata();
  const hole = Buffer.from(`<svg width="${meta.width}" height="${meta.height}"><circle cx="748" cy="742" r="428" fill="#000"/></svg>`);
  const cut = await sharp(src).ensureAlpha().composite([{ input: hole, blend: 'dest-out' }]).png().toBuffer();
  await sharp(cut).trim().resize({ width: 800 }).webp({ quality: 92 }).toFile(path.join(OUT, 'enso-ring-800.webp'));
}
const mark = await sharp(path.join(OUT, 'logo-mark-192.webp')).metadata();
manifest['logo-mark'] = { w: mark.width, h: mark.height, sizes: [96, 192], from: 'brand-logo' };

// Video: muted, faststart, two widths + poster
const heroIn = path.join(SRC, 'video/Hero-Section-2026.mp4');
const run = (args) => execFileSync(ffmpeg, ['-y', '-loglevel', 'error', ...args]);
if (!fs.existsSync(path.join(VID, 'hero-1920.mp4'))) {
  run(['-i', heroIn, '-an', '-c:v', 'libx264', '-preset', 'veryslow', '-crf', '28', '-pix_fmt', 'yuv420p', '-vf', 'scale=1920:-2', '-movflags', '+faststart', path.join(VID, 'hero-1920.mp4')]);
  run(['-i', heroIn, '-an', '-c:v', 'libx264', '-preset', 'veryslow', '-crf', '29', '-pix_fmt', 'yuv420p', '-vf', 'scale=1280:-2', '-movflags', '+faststart', path.join(VID, 'hero-1280.mp4')]);
}
const posterPng = path.join(VID, '_poster.png');
run(['-ss', '1.5', '-i', heroIn, '-frames:v', '1', posterPng]);
await sharp(posterPng).resize({ width: 1920 }).webp({ quality: 78 }).toFile(path.join(OUT, 'hero-poster-1920.webp'));
await sharp(posterPng).resize({ width: 960 }).webp({ quality: 74 }).toFile(path.join(OUT, 'hero-poster-960.webp'));
fs.unlinkSync(posterPng);

// Fonts (self-hosted)
for (const [from, to] of [
  ['@fontsource/berkshire-swash/files/berkshire-swash-latin-400-normal.woff2', 'berkshire-swash-400.woff2'],
  ['@fontsource/lato/files/lato-latin-400-normal.woff2', 'lato-400.woff2'],
  ['@fontsource/lato/files/lato-latin-700-normal.woff2', 'lato-700.woff2'],
]) fs.copyFileSync(path.join(ROOT, 'node_modules', from), path.join(ROOT, 'src/fonts', to));

fs.writeFileSync(path.join(ROOT, 'src/data/images.json'), JSON.stringify(manifest, null, 1));
const total = fs.readdirSync(OUT).reduce((a, f) => a + fs.statSync(path.join(OUT, f)).size, 0);
console.log(Object.keys(manifest).length, 'images,', (total / 1e6).toFixed(1), 'MB in public/img');
for (const f of fs.readdirSync(VID)) console.log('video', f, (fs.statSync(path.join(VID, f)).size / 1e6).toFixed(2), 'MB');
