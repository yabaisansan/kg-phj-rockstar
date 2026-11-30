// 장르 엔딩 일러스트 생성 (OpenAI 이미지 편집)
// POST /api/illustration  { genre, outfit, effect }  → { status: 'ready', url, cached } | { status: 'fallback', reason }
// - 클라이언트는 id만 보낸다. 프롬프트는 data/illustration.json으로 서버가 만든다 (자유 입력 없음).
// - 같은 조합은 한 번만 생성해서 저장한다 (로컬 assets/gen/, 배포 Vercel Blob).
// - 하루 생성 횟수와 "지금 생성 중" 표시는 kv(로컬 파일 / Redis)에 둔다. 서버가 여러 대여도 한도가 맞게 걸린다.
// - 키가 없거나 한도 초과·실패 시 fallback → 게임은 기본 캐릭터를 보여준다.
import { loadData, readAsset, assetExists, today } from './env.mjs';
import * as kv from './kv.mjs';
import * as images from './images.mjs';

const apiKey = () => process.env.OPENAI_API_KEY || '';
const apiBase = () => process.env.OPENAI_BASE_URL || 'https://api.openai.com/v1';
// 하루 새 생성 한도: 환경 변수가 data/illustration.json보다 우선
const dailyLimit = (cfg) => Number(process.env.ILLUSTRATION_DAILY_LIMIT) || cfg.limits.globalPerDay;
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));

export function buildPrompt(cfg, { genre, outfit, effect }, withStyleRef) {
  const g = cfg.slots.genre.options[genre];
  const o = cfg.slots.outfit.options[outfit];
  const e = cfg.slots.effect.options[effect];
  const P = cfg.prompt;
  return [
    P.intro,
    P.body,
    withStyleRef ? P.styleRefNote : '',
    `On top of the stone: ${g.look}.`,
    o.wear ? `Wrapped around the lower part of the stone as a simple band: ${o.wear}.` : P.noOutfit,
    `Leaning against the lower right corner of the stone: ${g.prop}.`,
    `Background: ${g.background}, with ${e.fx} in the background.`,
    g.render ? `${P.renderLead} ${g.render}.` : P.style,
    P.rules,
  ].filter(Boolean).join(' ');
}

// 프롬프트 버전이 이름에 들어가서, 문구를 고치면 예전 그림을 쓰지 않는다
const comboKey = (cfg, { genre, outfit, effect }) => `${genre}__${outfit}__${effect}__p${cfg.promptVersion}`;

async function generate(cfg, combo) {
  const withStyleRef = assetExists(cfg.styleRef);
  const form = new FormData();
  form.append('model', cfg.model);
  form.append('prompt', buildPrompt(cfg, combo, withStyleRef));
  form.append('size', cfg.size);
  form.append('quality', cfg.quality);
  form.append('n', '1');
  form.append('output_format', cfg.format);
  if (cfg.format !== 'png') form.append('output_compression', String(cfg.compression));
  for (const p of [cfg.baseImage, ...(withStyleRef ? [cfg.styleRef] : [])]) {
    form.append('image[]', new Blob([readAsset(p)], { type: 'image/png' }), p.split('/').pop());
  }
  const res = await fetch(`${apiBase()}/images/edits`, {
    method: 'POST',
    headers: { Authorization: `Bearer ${apiKey()}` },
    body: form,
    signal: AbortSignal.timeout(cfg.timeoutSec * 1000),
  });
  const body = await res.json().catch(() => ({}));
  if (!res.ok) throw new Error(`OpenAI ${res.status}: ${body.error?.message || 'unknown'}`);
  const b64 = body.data?.[0]?.b64_json;
  if (!b64) throw new Error('OpenAI 응답에 이미지가 없음');
  return Buffer.from(b64, 'base64');
}

const inflight = new Map(); // 같은 서버 안에서 같은 조합 동시 요청은 한 번만

export async function illustrate(input, ip) {
  const cfg = loadData('illustration');
  const combo = { genre: String(input?.genre), outfit: String(input?.outfit || 'none'), effect: String(input?.effect) };
  for (const s of ['genre', 'outfit', 'effect']) {
    if (!Object.hasOwn(cfg.slots[s].options, combo[s])) return { code: 400, body: { status: 'error', reason: `unknown ${s}` } };
  }
  const k = comboKey(cfg, combo);
  const ready = await images.lookup(k, cfg.format);
  if (ready) return { code: 200, body: { status: 'ready', url: ready, cached: true } };
  if (!apiKey()) return { code: 200, body: { status: 'fallback', reason: 'no-key' } };
  if (inflight.has(k)) return inflight.get(k);

  const job = (async () => {
    // 다른 서버(인스턴스)가 같은 조합을 만들고 있으면 기다렸다가 결과를 받는다
    if (!(await kv.set(`lock:${k}`, '1', { nx: true, ex: cfg.timeoutSec + 30 }))) {
      for (let i = 0; i < 60; i += 2) {
        await sleep(2000);
        const url = await images.lookup(k, cfg.format);
        if (url) return { code: 200, body: { status: 'ready', url, cached: true } };
      }
      return { code: 200, body: { status: 'fallback', reason: 'busy' } };
    }
    try {
      const day = today();
      const n = await kv.incr(`usage:${day}`, 3 * 86400);
      const perIp = cfg.limits.perIpPerDay;
      const nIp = perIp != null ? await kv.incr(`usage:${day}:ip:${ip}`, 3 * 86400) : 0;
      if (n > dailyLimit(cfg) || (perIp != null && nIp > perIp)) return { code: 200, body: { status: 'fallback', reason: 'limit' } };
      const t = Date.now();
      const url = await images.save(k, cfg.format, await generate(cfg, combo));
      console.log(`[illustration] ${k} 생성 ${((Date.now() - t) / 1000).toFixed(1)}s (오늘 ${n}/${dailyLimit(cfg)})`);
      return { code: 200, body: { status: 'ready', url, cached: false } };
    } catch (err) {
      console.error(`[illustration] ${k} 실패: ${err.message}`);
      return { code: 200, body: { status: 'fallback', reason: 'error' } };
    } finally {
      await kv.del(`lock:${k}`).catch(() => {});
    }
  })().finally(() => inflight.delete(k));
  inflight.set(k, job);
  return job;
}

export async function status() {
  const cfg = loadData('illustration');
  return {
    key: Boolean(apiKey()),
    storage: kv.backend,
    images: images.mode,
    today: Number((await kv.get(`usage:${today()}`)) || 0),
    dailyLimit: dailyLimit(cfg),
  };
}
