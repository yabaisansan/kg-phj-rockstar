// 키-값 저장소: 로컬은 JSON 파일, 배포(Vercel)는 Upstash Redis (REST, 의존성 없음)
// 모든 키 앞에 "rockstar:"를 붙인다 (스몰토크와 같은 Redis를 써도 섞이지 않게).
//
// 선택: Redis 환경 변수(KV_REST_API_URL/TOKEN 또는 UPSTASH_REDIS_REST_URL/TOKEN)가 있으면 Redis,
// 없으면 파일(DATA_DIR, 기본 .data/kv.json). STORAGE=file 로 파일을 강제할 수 있다.
import { readFileSync, writeFileSync, mkdirSync, existsSync, renameSync } from 'node:fs';
import { join } from 'node:path';
import { ROOT } from './env.mjs';

const PREFIX = 'rockstar:';
const redisUrl = process.env.KV_REST_API_URL || process.env.UPSTASH_REDIS_REST_URL;
const redisToken = process.env.KV_REST_API_TOKEN || process.env.UPSTASH_REDIS_REST_TOKEN;
export const backend = process.env.STORAGE === 'file' || !redisUrl || !redisToken ? 'file' : 'redis';

// ───────── Redis (Upstash REST) ─────────
async function redis(...cmd) {
  const res = await fetch(redisUrl, {
    method: 'POST',
    headers: { Authorization: `Bearer ${redisToken}`, 'Content-Type': 'application/json' },
    body: JSON.stringify(cmd.map(String)),
  });
  const body = await res.json().catch(() => ({}));
  if (!res.ok || body.error) throw new Error(`Redis ${cmd[0]}: ${body.error || res.status}`);
  return body.result;
}

// ───────── 파일 (로컬 한 대 전용) ─────────
const DATA_DIR = process.env.DATA_DIR || join(ROOT, '.data');
const FILE = join(DATA_DIR, 'kv.json');
let mem = null;
function fileDb() {
  if (!mem) mem = existsSync(FILE) ? JSON.parse(readFileSync(FILE, 'utf8')) : {};
  const now = Date.now();
  for (const [k, v] of Object.entries(mem)) if (v.exp && v.exp < now) delete mem[k];
  return mem;
}
function flush() {
  mkdirSync(DATA_DIR, { recursive: true });
  writeFileSync(FILE + '.tmp', JSON.stringify(mem));
  renameSync(FILE + '.tmp', FILE);
}
const fval = (k) => fileDb()[k]?.v;
function fset(k, v, ex) {
  fileDb()[k] = { v, exp: ex ? Date.now() + ex * 1000 : fileDb()[k]?.exp };
  flush();
}

// ───────── 공통 명령 (Redis 명령과 같은 의미) ─────────
const K = (k) => PREFIX + k;
const isRedis = backend === 'redis';

export async function get(k) {
  return isRedis ? redis('GET', K(k)) : (fval(K(k)) ?? null);
}
// 성공하면 true. nx: 없을 때만, ex: 초 단위 만료
export async function set(k, v, { ex, nx } = {}) {
  if (isRedis) {
    const args = ['SET', K(k), v];
    if (ex) args.push('EX', ex);
    if (nx) args.push('NX');
    return (await redis(...args)) === 'OK';
  }
  if (nx && fval(K(k)) !== undefined) return false;
  fileDb()[K(k)] = { v: String(v), exp: ex ? Date.now() + ex * 1000 : undefined };
  flush();
  return true;
}
export async function del(k) {
  if (isRedis) return redis('DEL', K(k));
  delete fileDb()[K(k)];
  flush();
}
// 1 올리고 새 값을 돌려준다. ex가 있으면 처음 만들 때 만료 지정
export async function incr(k, ex) {
  if (isRedis) {
    const n = await redis('INCR', K(k));
    if (ex && n === 1) await redis('EXPIRE', K(k), ex);
    return n;
  }
  const n = Number(fval(K(k)) || 0) + 1;
  fset(K(k), String(n), fval(K(k)) === undefined ? ex : undefined);
  return n;
}
export async function sadd(k, m) {
  if (isRedis) return redis('SADD', K(k), m);
  const s = new Set(fval(K(k)) || []);
  s.add(String(m));
  fset(K(k), [...s]);
}
export async function srem(k, m) {
  if (isRedis) return redis('SREM', K(k), m);
  fset(K(k), (fval(K(k)) || []).filter((x) => x !== String(m)));
}
export async function smembers(k) {
  return isRedis ? redis('SMEMBERS', K(k)) : [...(fval(K(k)) || [])];
}
export async function mget(keys) {
  if (!keys.length) return [];
  return isRedis ? redis('MGET', ...keys.map(K)) : keys.map((k) => fval(K(k)) ?? null);
}
export async function hincrby(k, f, n) {
  if (isRedis) return redis('HINCRBY', K(k), f, n);
  const h = { ...(fval(K(k)) || {}) };
  h[f] = (h[f] || 0) + n;
  fset(K(k), h);
  return h[f];
}
export async function hdel(k, f) {
  if (isRedis) return redis('HDEL', K(k), f);
  const h = { ...(fval(K(k)) || {}) };
  delete h[f];
  fset(K(k), h);
}
// { field: number }
export async function hgetallNum(k) {
  if (isRedis) {
    const flat = (await redis('HGETALL', K(k))) || [];
    const out = {};
    for (let i = 0; i < flat.length; i += 2) out[flat[i]] = Number(flat[i + 1]);
    return out;
  }
  return { ...(fval(K(k)) || {}) };
}
