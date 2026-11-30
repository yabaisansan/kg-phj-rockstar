// 사내 락 페스티벌: 모두가 같은 라인업을 본다 (로컬 파일 / 배포 Redis)
// GET  /api/festival                                  → { entries: [...] } (티켓 파워 순)
// POST /api/festival { action: 'apply', result, nickname, device }   → { ok, entry, code, rank }
// POST /api/festival { action: 'cheer', id, device }                → { ok, left }
// POST /api/festival { action: 'remove', id, code }                 → { ok }
// POST /api/festival { action: 'illustration', id, code, url }      → { ok }
//
// 로그인이 없어서 기기마다 만든 임의 id(device)와 IP로 하루 횟수를 제한한다.
// 출연 신청 때 관리 코드를 돌려주고(기기에만 저장), 서버에는 그 해시만 둔다. 이 코드로만 취소할 수 있다.
import { createHash, randomBytes } from 'node:crypto';
import { loadData, today } from './env.mjs';
import * as kv from './kv.mjs';
import { isOurImage } from './images.mjs';
import { ticketPower, validateNickname, rankSort } from '../engine/festival-rules.mjs';

const DAY = 2 * 86400; // 하루 제한 키는 이틀 뒤 자동 삭제
const sha = (s) => createHash('sha256').update(String(s)).digest('hex');
const rid = () => randomBytes(8).toString('hex');
const ok = (body) => ({ code: 200, body: { ok: true, ...body } });
const no = (error, code = 200) => ({ code, body: { ok: false, error } });

function data() {
  const festival = loadData('festival');
  const endings = loadData('endings');
  const config = loadData('config');
  const byId = Object.fromEntries([...endings.genreEndings, ...endings.specialEndings].map((e) => [e.id, e]));
  return { festival, endings, config, byId };
}

const cleanDevice = (d) => (typeof d === 'string' && /^[\w-]{8,64}$/.test(d) ? d : null);
const str = (v, max) => (typeof v === 'string' ? v.trim().slice(0, max) : '');

// 화면이 보낸 결과를 믿을 수 있는 범위로만 받는다
function cleanResult(r, D) {
  const e = D.byId[r?.endingId];
  if (!e) return null;
  const stats = {};
  for (const s of D.config.stats.visible) {
    const v = Number(r.stats?.[s.id]);
    stats[s.id] = Number.isFinite(v) ? Math.max(s.min, Math.min(s.max, Math.round(v))) : 0;
  }
  const gradeIds = D.config.grades.map((g) => g.id);
  const grades = (Array.isArray(r.grades) ? r.grades : []).filter((g) => gradeIds.includes(g)).slice(0, 2);
  const band = str(r.band, 40);
  const album = str(r.album, 40);
  if (!band || !album) return null;
  return {
    endingId: e.id,
    endingName: e.name,
    rarity: e.rarity,
    skin: e.skin,
    palette: e.albumArt.palette,
    bonus: (Array.isArray(r.bonus) ? r.bonus : []).filter((b) => typeof b === 'string').slice(0, 5).map((b) => b.slice(0, 40)),
    stats,
    grades,
    band,
    album,
    illustration: isOurImage(r.illustration) ? r.illustration : null,
  };
}

async function allEntries(D) {
  const ids = await kv.smembers('fest:ids');
  const raw = await kv.mget(ids.map((id) => `fest:e:${id}`));
  const cheers = await kv.hgetallNum('fest:cheers');
  return raw
    .filter(Boolean)
    .map((s) => JSON.parse(s))
    .map((e) => {
      const withCheers = { ...e, cheers: cheers[e.id] || 0 };
      return { ...withCheers, tp: ticketPower(withCheers, D) };
    })
    .sort(rankSort);
}

export async function list() {
  return ok({ entries: await allEntries(data()) });
}

async function apply({ result, nickname, device }, ip) {
  const D = data();
  device = cleanDevice(device);
  if (!device) return no('잘못된 요청이에요.', 400);
  const err = validateNickname(nickname, D.festival);
  if (err) return no(err);
  const snap = cleanResult(result, D);
  if (!snap) return no('결과를 읽지 못했어요. 다시 키워 주세요.', 400);
  const lim = D.festival.entry.limits;
  const day = today();
  if ((await kv.incr(`fest:lim:${day}:dev:${device}:entries`, DAY)) > lim.perDevicePerDay) return no('오늘은 출연 신청을 모두 사용했어요. 내일 다시 도전!');
  if ((await kv.incr(`fest:lim:${day}:ip:${ip}:entries`, DAY)) > lim.perIpPerDay) return no('이 네트워크에서 오늘 신청할 수 있는 횟수를 다 썼어요.');

  const code = rid() + rid();
  const entry = { id: rid(), ...snap, nickname: nickname.trim(), createdAt: Date.now() };
  await kv.set(`fest:e:${entry.id}`, JSON.stringify(entry));
  await kv.set(`fest:owner:${entry.id}`, JSON.stringify({ code: sha(code), device: sha(device) }));
  await kv.sadd('fest:ids', entry.id);
  const all = await allEntries(D);
  return ok({ entry, code, rank: all.findIndex((e) => e.id === entry.id) + 1 });
}

async function owner(id) {
  const s = await kv.get(`fest:owner:${id}`);
  return s ? JSON.parse(s) : null;
}

async function cheer({ id, device }, ip) {
  const D = data();
  const c = D.festival.cheer;
  device = cleanDevice(device);
  if (!device || typeof id !== 'string') return no('잘못된 요청이에요.', 400);
  if (!(await kv.get(`fest:e:${id}`))) return no('이미 내려간 무대예요.');
  const o = await owner(id);
  if (!c.selfCheer && o && o.device === sha(device)) return no('내 무대는 응원할 수 없어요.');
  const day = today();
  if (!(await kv.set(`fest:lim:${day}:dev:${device}:cheered:${id}`, '1', { nx: true, ex: DAY }))) return no('이 팀은 오늘 이미 응원했어요.');
  const n = await kv.incr(`fest:lim:${day}:dev:${device}:cheers`, DAY);
  if (n > c.perDevicePerDay) {
    await kv.del(`fest:lim:${day}:dev:${device}:cheered:${id}`);
    return no(`응원은 하루 ${c.perDevicePerDay}번까지예요.`);
  }
  if ((await kv.incr(`fest:lim:${day}:ip:${ip}:cheers`, DAY)) > c.perIpPerDay) return no('이 네트워크에서 오늘 응원할 수 있는 횟수를 다 썼어요.');
  await kv.hincrby('fest:cheers', id, 1);
  return ok({ left: c.perDevicePerDay - n });
}

async function remove({ id, code }) {
  const o = await owner(id);
  if (!o || o.code !== sha(code)) return no('이 기기에서 신청한 무대만 취소할 수 있어요.', 403);
  await kv.srem('fest:ids', id);
  await kv.del(`fest:e:${id}`);
  await kv.del(`fest:owner:${id}`);
  await kv.hdel('fest:cheers', id);
  return ok({});
}

// 출연 신청 뒤에 도착한 일러스트를 출연 카드에 반영
async function setIllustration({ id, code, url }) {
  const o = await owner(id);
  if (!o || o.code !== sha(code)) return no('권한이 없어요.', 403);
  if (!isOurImage(url)) return no('잘못된 그림 주소예요.', 400);
  const s = await kv.get(`fest:e:${id}`);
  if (!s) return no('이미 내려간 무대예요.');
  await kv.set(`fest:e:${id}`, JSON.stringify({ ...JSON.parse(s), illustration: url }));
  return ok({});
}

export async function post(body, ip) {
  switch (body?.action) {
    case 'apply':
      return apply(body, ip);
    case 'cheer':
      return cheer(body, ip);
    case 'remove':
      return remove(body);
    case 'illustration':
      return setIllustration(body);
    default:
      return no('알 수 없는 요청이에요.', 400);
  }
}
