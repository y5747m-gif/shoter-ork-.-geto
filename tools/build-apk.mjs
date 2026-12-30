#!/usr/bin/env node
/**
 * موشن PRO MOTION — بناء ملف APK موقّع من مشروع الويب نفسه
 *
 * لا يحتاج Android Studio ولا Gradle. يستخدم:
 *   aapt2 (ترجمة الموارد + ربط) • ecj (ترجمة جافا) • d8 (تحويل dex)
 *   apksigner (توقيع v1+v2) • android.jar (SDK platform)
 *
 * التشغيل:  node tools/build-apk.mjs
 * متغيرات اختيارية: APK_JAVA, APK_AAPT2, APK_ANDROID_JAR, APK_D8, APK_ECJ,
 *                   APK_APKSIGNER, APK_KEYTOOL, APK_KEYSTORE_PASS
 */
import { execFileSync } from 'node:child_process';
import { cpSync, existsSync, mkdirSync, readdirSync, rmSync, statSync, writeFileSync, copyFileSync } from 'node:fs';
import { join, resolve, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';

const ROOT = resolve(dirname(fileURLToPath(import.meta.url)), '..');
const ANDROID = join(ROOT, 'android');
const BUILD = join(ANDROID, 'build');
const APP = join(ANDROID, 'app', 'src', 'main');
const PUBLIC = join(ROOT, 'public');
const ASSETS = join(ANDROID, 'assets');

const CANDIDATES = {
  java: [process.env.APK_JAVA, '/tmp/jdk4py/jdk4py/java-runtime/bin/java', '/tmp/apktools/jre/package/jre/bin/java', '/usr/bin/java'],
  keytool: [process.env.APK_KEYTOOL, '/tmp/jdk4py/jdk4py/java-runtime/bin/keytool', '/tmp/apktools/jre/package/jre/bin/keytool', '/usr/bin/keytool'],
  aapt2: ['/tmp/apktools/aapt/package/bin/x64/linux/aapt2', process.env.APK_AAPT2, '/usr/bin/aapt2'],
  androidJar: ['/tmp/apktools/minapk/package/tools/android.jar', process.env.APK_ANDROID_JAR],
  d8: ['/tmp/apktools/minapk/package/tools/d8.jar', process.env.APK_D8],
  ecj: ['/tmp/apktools/minapk/package/tools/ecj-3.45.0.jar', process.env.APK_ECJ],
  apksigner: ['/tmp/apktools/minapk/package/tools/apksigner.jar', process.env.APK_APKSIGNER]
};

function pick(list, label) {
  for (const p of list) if (p && existsSync(p)) return p;
  throw new Error(`لم يتم العثور على ${label}. عيّن المسار عبر متغير بيئة.`);
}

const T = {
  java: pick(CANDIDATES.java, 'java'),
  keytool: pick(CANDIDATES.keytool, 'keytool'),
  aapt2: pick(CANDIDATES.aapt2, 'aapt2'),
  androidJar: pick(CANDIDATES.androidJar, 'android.jar'),
  d8: pick(CANDIDATES.d8, 'd8.jar'),
  ecj: pick(CANDIDATES.ecj, 'ecj.jar'),
  apksigner: pick(CANDIDATES.apksigner, 'apksigner.jar')
};

const KEYSTORE = join(ANDROID, 'keystore', 'motion-pro.keystore');
const KS_PASS = process.env.APK_KEYSTORE_PASS || 'motionpro2026';
const KS_ALIAS = 'motionpro';

const run = (cmd, args, opts = {}) => {
  process.stdout.write(`\n$ ${cmd.split('/').pop()} ${args.slice(0, 6).join(' ')}${args.length > 6 ? ' …' : ''}\n`);
  return execFileSync(cmd, args, { stdio: 'inherit', ...opts });
};
const jar = (j, args) => run(T.java, ['-jar', j, ...args]);
const step = (t) => console.log(`\n\x1b[35m▶ ${t}\x1b[0m`);

/* 1) تنظيف */
step('تنظيف مخرجات البناء');
rmSync(BUILD, { recursive: true, force: true });
for (const d of ['res', 'gen', 'classes', 'dex', 'assets']) mkdirSync(join(BUILD, d), { recursive: true });

/* 2) نسخ تطبيق الويب داخل assets */
step('تجهيز أصول التطبيق (assets/web)');
rmSync(ASSETS, { recursive: true, force: true });
mkdirSync(join(ASSETS, 'web'), { recursive: true });
for (const entry of readdirSync(PUBLIC)) {
  if (entry === 'download') continue; // الـ APK لا يحتوى على نفسه
  cpSync(join(PUBLIC, entry), join(ASSETS, 'web', entry), { recursive: true });
}

/* 3) ترجمة الموارد */
step('ترجمة الموارد (aapt2 compile)');
const resZip = join(BUILD, 'res.zip');
run(T.aapt2, ['compile', '--dir', join(APP, 'res'), '-o', resZip]);

/* 4) ربط الموارد + البيان + الأصول */
step('ربط الموارد والبيان (aapt2 link)');
const baseApk = join(BUILD, 'base.apk');
run(T.aapt2, [
  'link', '-o', baseApk,
  '-I', T.androidJar,
  '--manifest', join(APP, 'AndroidManifest.xml'),
  '-A', ASSETS,
  '--java', join(BUILD, 'gen'),
  '--min-sdk-version', '24',
  '--target-sdk-version', '29',
  '--version-code', '2',
  '--version-name', '2.0.0',
  '--auto-add-overlay',
  resZip
]);

/* 5) ترجمة جافا */
step('ترجمة كود جافا (ecj)');
const javaSources = [];
(function walk(dir) {
  for (const f of readdirSync(dir)) {
    const p = join(dir, f);
    if (statSync(p).isDirectory()) walk(p);
    else if (f.endsWith('.java')) javaSources.push(p);
  }
})(join(APP, 'java'));
(function walkGen(dir) {
  if (!existsSync(dir)) return;
  for (const f of readdirSync(dir)) {
    const p = join(dir, f);
    if (statSync(p).isDirectory()) walkGen(p);
    else if (f.endsWith('.java')) javaSources.push(p);
  }
})(join(BUILD, 'gen'));

const classesDir = join(BUILD, 'classes');
jar(T.ecj, ['-source', '1.8', '-target', '1.8', '-nowarn', '-cp', T.androidJar, '-d', classesDir, ...javaSources]);

/* 6) تحويل إلى dex */
step('تحويل إلى Dalvik bytecode (d8)');
const classFiles = [];
(function walkClasses(dir) {
  for (const f of readdirSync(dir)) {
    const p = join(dir, f);
    if (statSync(p).isDirectory()) walkClasses(p);
    else if (f.endsWith('.class')) classFiles.push(p);
  }
})(classesDir);
run(T.java, ['-cp', T.d8, 'com.android.tools.r8.D8', '--lib', T.androidJar, '--min-api', '24', '--release', '--output', join(BUILD, 'dex'), ...classFiles]);

/* 7) إضافة classes.dex إلى الـ APK */
step('تجميع classes.dex داخل الحزمة');
run('zip', ['-q', '-X', '-j', baseApk, join(BUILD, 'dex', 'classes.dex')], { cwd: BUILD });

/* 8) مفتاح التوقيع */
step('تجهيز مفتاح التوقيع');
if (!existsSync(KEYSTORE)) {
  mkdirSync(dirname(KEYSTORE), { recursive: true });
  run(T.keytool, [
    '-genkeypair', '-keystore', KEYSTORE, '-alias', KS_ALIAS,
    '-keyalg', 'RSA', '-keysize', '2048', '-validity', '10950',
    '-storepass', KS_PASS, '-keypass', KS_PASS, '-storetype', 'PKCS12',
    '-dname', 'CN=Motion Pro, OU=Studio, O=Motion Pro Studio, L=Giza, ST=Giza, C=EG'
  ]);
}

/* 9) التوقيع */
step('توقيع الحزمة (apksigner v1+v2)');
const signed = join(BUILD, 'motion-pro.apk');
jar(T.apksigner, [
  'sign', '--ks', KEYSTORE, '--ks-key-alias', KS_ALIAS,
  '--ks-pass', `pass:${KS_PASS}`, '--key-pass', `pass:${KS_PASS}`,
  '--v1-signing-enabled', 'true', '--v2-signing-enabled', 'true',
  '--min-sdk-version', '24',
  '--out', signed, baseApk
]);

/* 10) التحقق + النشر */
step('التحقق من التوقيع');
jar(T.apksigner, ['verify', '--print-certs', signed]);

const outDir = join(PUBLIC, 'download');
mkdirSync(outDir, { recursive: true });
const finalApk = join(outDir, 'motion-pro.apk');
copyFileSync(signed, finalApk);
writeFileSync(join(ANDROID, 'build', 'build-info.json'), JSON.stringify({
  app: 'Motion Pro Motion', version: '2.0.0', builtAt: new Date().toISOString(),
  keystore: 'android/keystore/motion-pro.keystore', alias: KS_ALIAS
}, null, 2));

const kb = Math.round(statSync(finalApk).size / 1024);
console.log(`\n\x1b[32m✔ تم بناء APK موقّع: public/download/motion-pro.apk (${kb} KB)\x1b[0m\n`);
