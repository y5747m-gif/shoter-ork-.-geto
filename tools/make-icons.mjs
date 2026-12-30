#!/usr/bin/env node
/**
 * أدوات الأيقونات: يولّد أيقونات التطبيق (PNG) من assets/icon-source.svg
 * يحتاج حزمة @resvg/resvg-js:  npm i -D @resvg/resvg-js
 * التشغيل:  node tools/make-icons.mjs
 */
import { existsSync, readFileSync, writeFileSync, mkdirSync } from 'node:fs';
import { join, dirname, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

const ROOT = resolve(dirname(fileURLToPath(import.meta.url)), '..');
const svg = readFileSync(join(ROOT, 'assets/icon-source.svg'));

let Resvg;
try {
  ({ Resvg } = await import('@resvg/resvg-js'));
} catch {
  console.error('✖ ثبّت الحزمة أولاً:  npm i -D @resvg/resvg-js');
  process.exit(1);
}

const targets = [
  [1024, 'public/icons/icon-1024.png'],
  [512, 'public/icons/icon-512.png'],
  [192, 'public/icons/icon-192.png'],
  [192, 'android/app/src/main/res/mipmap-xxxhdpi/ic_launcher.png'],
  [192, 'android/app/src/main/res/mipmap-xxxhdpi/ic_launcher_round.png'],
  [144, 'android/app/src/main/res/mipmap-xxhdpi/ic_launcher.png'],
  [96, 'android/app/src/main/res/mipmap-xhdpi/ic_launcher.png'],
  [72, 'android/app/src/main/res/mipmap-hdpi/ic_launcher.png'],
  [48, 'android/app/src/main/res/mipmap-mdpi/ic_launcher.png']
];

for (const [size, out] of targets) {
  const p = join(ROOT, out);
  mkdirSync(dirname(p), { recursive: true });
  const png = new Resvg(svg, { fitTo: { mode: 'width', value: size } }).render().asPng();
  writeFileSync(p, png);
  console.log(`✔ ${out} (${size}×${size}) ${existsSync(p) ? '' : '✖'}`);
}

console.log('\nتم توليد كل الأيقونات من assets/icon-source.svg');
