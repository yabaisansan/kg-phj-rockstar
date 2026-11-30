// 락스타 키우기 로컬 서버 (의존성 없음): 게임 정적 파일 + API (배포는 Vercel: api/*.js가 같은 server/ 코드를 씀)
// 로컬:            node tools/serve.mjs          (http://localhost:5180)
// 같은 와이파이 폰: node tools/serve.mjs --lan
// 배포:            PORT=8080 HOST=0.0.0.0 node tools/serve.mjs  (자세한 건 docs/deploy.md)
import http from 'node:http';
import { networkInterfaces } from 'node:os';
import { readFile } from 'node:fs/promises';
import { extname, join, normalize, sep } from 'node:path';
import { fileURLToPath } from 'node:url';
import { serveApi, handle } from '../server/routes.mjs';
import { GEN } from '../server/images.mjs';

const root = fileURLToPath(new URL('..', import.meta.url));
const port = Number(process.env.PORT) || 5180;
const lan = process.argv.includes('--lan');
const host = process.env.HOST || (lan || process.env.PORT ? '0.0.0.0' : '127.0.0.1');
const lanUrls = () =>
  Object.values(networkInterfaces())
    .flat()
    .filter((n) => n && n.family === 'IPv4' && !n.internal)
    .map((n) => `http://${n.address}:${port}`);
const types = {
  '.html': 'text/html; charset=utf-8',
  '.js': 'text/javascript; charset=utf-8',
  '.mjs': 'text/javascript; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.json': 'application/json; charset=utf-8',
  '.svg': 'image/svg+xml',
  '.png': 'image/png',
  '.webp': 'image/webp',
  '.jpg': 'image/jpeg',
  '.ico': 'image/x-icon',
};

// 게임이 쓰는 파일만 내보낸다 (작업 파일·문서·도구·.env는 제외)
const PUBLIC = ['index.html', 'src/', 'engine/', 'data/', 'assets/art/', 'assets/gen/'];
const isPublic = (p) => PUBLIC.some((x) => (x.endsWith('/') ? p.startsWith(x) : p === x));
// 그림은 브라우저 캐시 허용, 코드·데이터는 매번 새로
const cacheFor = (p) => (p.startsWith('assets/') ? 'public, max-age=86400' : 'no-cache');
// 프록시(배포 환경) 뒤에서는 실제 접속 IP가 X-Forwarded-For에 있다

function send(res, code, body, headers = {}) {
  res.writeHead(code, { 'X-Content-Type-Options': 'nosniff', ...headers });
  res.end(body);
}

http
  .createServer(async (req, res) => {
    const url = new URL(req.url, 'http://localhost');
    if (url.pathname.startsWith('/api/')) return serveApi(req, res, url.pathname);
    if (req.method !== 'GET' && req.method !== 'HEAD') return send(res, 405, '');

    let path;
    try {
      path = decodeURIComponent(url.pathname).replace(/^\/+/, '');
    } catch {
      return send(res, 400, '');
    }
    if (path === '' ) path = 'index.html';
    // 숨김 파일(.env 등)과 _로 시작하는 파일(_usage.json: 접속 IP 기록)은 절대 내보내지 않는다
    if (!isPublic(path) || path.split('/').some((seg) => seg.startsWith('.') || seg.startsWith('_'))) {
      return send(res, 404, 'not found', { 'Content-Type': 'text/plain; charset=utf-8' });
    }
    // 생성 그림은 GEN 폴더(배포 시 영구 디스크로 바꿀 수 있음)에서 읽는다
    const base = path.startsWith('assets/gen/') ? GEN : root;
    const rel = path.startsWith('assets/gen/') ? path.slice('assets/gen/'.length) : path;
    const file = normalize(join(base, rel));
    if (!file.startsWith(base.endsWith(sep) ? base : base + sep)) return send(res, 403, '');
    try {
      const body = await readFile(file);
      send(res, 200, req.method === 'HEAD' ? '' : body, { 'Content-Type': types[extname(file)] || 'application/octet-stream', 'Cache-Control': cacheFor(path) });
    } catch {
      send(res, 404, 'not found', { 'Content-Type': 'text/plain; charset=utf-8' });
    }
  })
  .listen(port, host, () => {
    console.log(`락스타 키우기: http://localhost:${port}`);
    if (host === '0.0.0.0' && !process.env.PORT) console.log(`같은 와이파이의 휴대폰에서: ${lanUrls().join('  ')}`);
    handle('GET', '/api/healthz').then(({ body: s }) =>
      console.log(`일러스트 생성: ${s.key ? '켜짐' : '꺼짐 (OPENAI_API_KEY 없음 → 기본 캐릭터로 대체)'} · 저장소 ${s.storage} · 그림 ${s.images === 'file' ? GEN : 'Vercel Blob'}`),
    );
  });
