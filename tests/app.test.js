#!/usr/bin/env node
/**
 * اختبارات التطبيق — بدون أي اعتماديات خارجية
 * node tests/app.test.js
 */
import { existsSync, readFileSync, statSync, readdirSync } from 'node:fs';
import { join, dirname, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

const ROOT = resolve(dirname(fileURLToPath(import.meta.url)), '..');
const PUB = join(ROOT, 'public');
let pass = 0, fail = 0;

function check(name, cond, extra = '') {
  if (cond) { pass++; console.log(`✅ ${name}`); }
  else { fail++; console.log(`❌ ${name}${extra ? ' — ' + extra : ''}`); }
}
const read = (p) => readFileSync(join(ROOT, p), 'utf8');

/* ---------------------------- ملفات أساسية ---------------------------- */
const required = [
  'public/index.html', 'public/css/motion.css', 'public/css/fonts.css',
  'public/js/app.js', 'public/js/data.js', 'public/js/icons.js',
  'public/manifest.webmanifest', 'public/sw.js',
  'public/icons/icon-192.png', 'public/icons/icon-512.png',
  'public/media/preview-city.jpg', 'public/media/tpl-intro.jpg', 'public/media/tpl-info.jpg',
  'server/index.js', 'tools/build-apk.mjs',
  'android/app/src/main/AndroidManifest.xml',
  'android/app/src/main/java/com/motionpro/app/MainActivity.java'
];
required.forEach((f) => check('ملف موجود: ' + f, existsSync(join(ROOT, f))));

/* ------------------------- مراجع الأصول داخل HTML --------------------- */
const html = read('public/index.html');
const refs = [...html.matchAll(/(?:src|href)="([^"h][^"]*)"/g)].map((m) => m[1])
  .filter((r) => !r.startsWith('#'));
refs.forEach((r) => check('مرجع صحيح: ' + r, existsSync(join(PUB, r))));

/* ------------------------------ الهوية -------------------------------- */
check('العنوان عربي موشن PRO', /موشن/.test(html) && /PRO MOTION/.test(html));
check('اتجاه RTL', /dir="rtl"/.test(html));
check('لا آثار لأورك زون', !/ORK ZONE|أورك زون/.test(html + read('public/css/motion.css')));

/* ----------------------------- الأيقونات ------------------------------ */
const data = read('public/js/data.js');
const iconBlock = data.slice(data.indexOf('iconSet:'), data.indexOf('featured:'));
const iconKeys = [...iconBlock.matchAll(/key:\s*'([^']+)'/g)].map((m) => m[1]);
check('24 أيقونة في شيت الأيقونات', iconKeys.length === 24, String(iconKeys.length));

const iconsJs = read('public/js/icons.js');
const missing = iconKeys.filter((k) => !new RegExp(`\\b${k}:\\s*function`).test(iconsJs));
check('كل أيقونة لها تنفيذ SVG', missing.length === 0, missing.join(','));

const labels = [...iconBlock.matchAll(/en:\s*'([^']+)'/g)].map((m) => m[1]);
check('24 اسم إنجليزي', labels.length === 24, String(labels.length));

/* ------------------------------ الشاشات ------------------------------- */
const app = read('public/js/app.js');
['viewHome', 'viewTemplates', 'editorHTML', 'exportHTML', 'viewProjects', 'viewSettings', 'viewProfile', 'viewIcons']
  .forEach((fn) => check('شاشة منفّذة: ' + fn, new RegExp('function ' + fn).test(app)));
check('تايم لاين متعدد المسارات', /track-side v1/.test(app) && /track-side a1/.test(app) && /track-side fx/.test(app));
check('أدوات المحرر 8', (app.match(/id: '(cut|text|overlay|effects|filters|audio|speed|adjust)'/g) || []).length === 8);
check('التصدير 3 جودات', /id: 'ultra'/.test(app) && /id: 'high'/.test(app) && /id: 'medium'/.test(app));
check('حفظ في التخزين المحلي', /localStorage/.test(app));

/* -------------------------------- CSS --------------------------------- */
const css = read('public/css/motion.css');
check('متغيرات الثيم', /--purple:/.test(css) && /--cyan:/.test(css));
check('خطوط محلية بدون CDN', !/https?:\/\//.test(read('public/css/fonts.css')));
check('لا مسارات مطلقة للخطوط (تعمل داخل APK)', !/url\('\/fonts\//.test(read('public/css/fonts.css')));
check('تأثيرات RTL منطقية', /inset-inline/.test(css));

/* ------------------------------ الـ APK -------------------------------- */
const apk = join(PUB, 'download', 'motion-pro.apk');
if (existsSync(apk)) {
  const size = statSync(apk).size;
  check('APK موجود وحجمه منطقي', size > 1024 * 1024, (size / 1024).toFixed(0) + ' KB');
} else {
  check('APK موجود (شغّل npm run apk)', false);
}

/* --------------------------- هيكل الأندرويد --------------------------- */
const manifest = read('android/app/src/main/AndroidManifest.xml');
check('حزمة التطبيق', /com\.motionpro\.app/.test(manifest));
check('نشاط رئيسي', /MainActivity/.test(manifest) && /LAUNCHER/.test(manifest));
check('دعم RTL', /supportsRtl="true"/.test(manifest));
const mips = ['mdpi', 'hdpi', 'xhdpi', 'xxhdpi', 'xxxhdpi'];
mips.forEach((d) => check('أيقونة mipmap-' + d, existsSync(join(ROOT, `android/app/src/main/res/mipmap-${d}/ic_launcher.png`))));
check('أصول الويب مضمّنة في APK assets', existsSync(join(ROOT, 'android/assets/web/index.html')));

/* ------------------------------ النتيجة ------------------------------- */
console.log(`\n${fail === 0 ? '✅' : '❌'} ${pass} ناجح • ${fail} فاشل\n`);
process.exit(fail === 0 ? 0 : 1);
