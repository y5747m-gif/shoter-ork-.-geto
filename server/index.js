/**
 * موشن PRO MOTION — سيرفر الويب (بدون أي اعتماديات خارجية)
 * يقدّم مجلد public كما هو، ويصلح لعرض التطبيق محلياً أو على Vercel (ملفات ساكنة).
 */
import http from 'node:http';
import { createReadStream, statSync } from 'node:fs';
import { extname, join, normalize, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

const ROOT = resolve(fileURLToPath(new URL('../public', import.meta.url)));
const PORT = Number(process.env.PORT || 4173);
const HOST = process.env.HOST || '0.0.0.0';

const MIME = {
  '.html': 'text/html; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.js': 'text/javascript; charset=utf-8',
  '.json': 'application/json; charset=utf-8',
  '.webmanifest': 'application/manifest+json; charset=utf-8',
  '.png': 'image/png',
  '.jpg': 'image/jpeg',
  '.jpeg': 'image/jpeg',
  '.svg': 'image/svg+xml',
  '.webp': 'image/webp',
  '.ico': 'image/x-icon',
  '.woff2': 'font/woff2',
  '.txt': 'text/plain; charset=utf-8',
  '.apk': 'application/vnd.android.package-archive'
};

function send(res, code, body, type = 'text/plain; charset=utf-8') {
  res.writeHead(code, { 'content-type': type, 'cache-control': 'no-cache' });
  res.end(body);
}

const server = http.createServer((req, res) => {
  if (req.url === '/health') return send(res, 200, JSON.stringify({ ok: true, app: 'motion-pro', version: '2.0.0' }), MIME['.json']);

  const urlPath = decodeURIComponent((req.url || '/').split('?')[0]);
  let filePath = normalize(join(ROOT, urlPath));
  if (!filePath.startsWith(ROOT)) return send(res, 403, 'Forbidden');

  try {
    const st = statSync(filePath);
    if (st.isDirectory()) filePath = join(filePath, 'index.html');
  } catch {
    // مسار غير موجود → صفحة التطبيق (SPA)
    filePath = join(ROOT, 'index.html');
  }

  try {
    const st = statSync(filePath);
    res.writeHead(200, {
      'content-type': MIME[extname(filePath).toLowerCase()] || 'application/octet-stream',
      'content-length': st.size,
      'cache-control': extname(filePath) === '.html' ? 'no-cache' : 'public, max-age=86400'
    });
    createReadStream(filePath).pipe(res);
  } catch {
    send(res, 404, 'Not found');
  }
});

server.listen(PORT, HOST, () => {
  console.log(`موشن PRO MOTION → http://${HOST}:${PORT}`);
});
