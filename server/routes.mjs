// API 라우팅 (로컬 서버 tools/serve.mjs와 Vercel 함수 api/*.js가 같이 씀)
import './env.mjs';
import { illustrate, status } from './illustration.mjs';
import * as festival from './festival.mjs';

export async function handle(method, path, body, ip) {
  try {
    if (path === '/api/healthz' && method === 'GET') return { code: 200, body: { ok: true, ...(await status()) } };
    if (path === '/api/illustration' && method === 'POST') return await illustrate(body, ip);
    if (path === '/api/festival' && method === 'GET') return await festival.list();
    if (path === '/api/festival' && method === 'POST') return await festival.post(body, ip);
    return { code: 404, body: { ok: false, error: 'not found' } };
  } catch (err) {
    console.error(`[api] ${method} ${path} 실패: ${err.message}`);
    return { code: 500, body: { ok: false, error: '서버에 문제가 생겼어요. 잠시 후 다시 시도해 주세요.' } };
  }
}

// 프록시 뒤에서는 실제 접속 IP가 X-Forwarded-For에 있다
export const clientIp = (req) => String(req.headers['x-forwarded-for'] || '').split(',')[0].trim() || req.socket?.remoteAddress || 'unknown';

// 요청 본문(JSON, 작은 것만) 읽기
export function readJson(req, max = 16 * 1024) {
  if (req.body && typeof req.body === 'object') return Promise.resolve(req.body); // Vercel이 이미 읽은 경우
  return new Promise((resolve) => {
    let s = '';
    req.on('data', (c) => {
      s += c;
      if (s.length > max) req.destroy();
    });
    req.on('end', () => {
      try {
        resolve(s ? JSON.parse(s) : {});
      } catch {
        resolve(null);
      }
    });
    req.on('error', () => resolve(null));
  });
}

// 다른 주소에서 여는 화면(Firebase Hosting)이 API를 부를 수 있게 허용할 출처
const ALLOWED_ORIGINS = ['https://kg-phj-deploy.web.app', 'https://kg-phj-deploy.firebaseapp.com'];
function cors(req) {
  const origin = req.headers.origin;
  return ALLOWED_ORIGINS.includes(origin)
    ? { 'Access-Control-Allow-Origin': origin, 'Access-Control-Allow-Methods': 'GET, POST, OPTIONS', 'Access-Control-Allow-Headers': 'Content-Type', 'Access-Control-Max-Age': '86400', Vary: 'Origin' }
    : {};
}

// Node http 요청 하나를 처리 (로컬 서버·Vercel 함수 공통)
export async function serveApi(req, res, path) {
  if (req.method === 'OPTIONS') {
    res.writeHead(204, cors(req));
    return res.end();
  }
  const body = req.method === 'POST' ? await readJson(req) : null;
  const r = req.method === 'POST' && body === null ? { code: 400, body: { ok: false, error: 'bad json' } } : await handle(req.method, path, body, clientIp(req));
  res.writeHead(r.code, { 'Content-Type': 'application/json; charset=utf-8', 'Cache-Control': 'no-store', 'X-Content-Type-Options': 'nosniff', ...cors(req) });
  res.end(JSON.stringify(r.body));
}
