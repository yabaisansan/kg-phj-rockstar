// 사내 락 페스티벌: 서버(/api/festival)에 저장해서 모두가 같은 라인업을 본다.
// 이 기기에는 기기 id(하루 횟수 제한용)와 내 출연의 관리 코드(취소용)만 저장한다.
import * as rules from '../engine/festival-rules.mjs';
import { apiUrl } from './api.js';

const DEVICE = 'rockstar.device.v1';
const MINE = 'rockstar.fest.mine.v2'; // { 출연 id: 관리 코드 }

let D;
const store = {
  get(k, d) {
    try {
      const v = localStorage.getItem(k);
      return v ? JSON.parse(v) : d;
    } catch {
      return d;
    }
  },
  set(k, v) {
    try {
      localStorage.setItem(k, JSON.stringify(v));
    } catch {
      /* 저장 불가(사생활 보호 모드 등) → 이번 세션에서만 유지 */
    }
  },
};
let memDevice = null;
function device() {
  let id = store.get(DEVICE, null) || memDevice;
  if (!id) {
    id = Array.from(crypto.getRandomValues(new Uint8Array(12)), (b) => b.toString(16).padStart(2, '0')).join('');
    memDevice = id;
    store.set(DEVICE, id);
  }
  return id;
}
const mine = () => store.get(MINE, {});

async function api(method, body) {
  try {
    const res = await fetch(apiUrl('api/festival'), {
      method,
      headers: body ? { 'Content-Type': 'application/json' } : undefined,
      body: body ? JSON.stringify(body) : undefined,
    });
    const data = await res.json().catch(() => ({}));
    return data.ok ? data : { ok: false, error: data.error || '서버에 연결하지 못했어요.' };
  } catch {
    return { ok: false, error: '서버에 연결하지 못했어요. 인터넷 연결을 확인해 주세요.' };
  }
}

export function init(data) {
  D = data;
}

export const ticketPower = (e) => rules.ticketPower(e, D);
export const validateNickname = (raw) => rules.validateNickname(raw, D.festival);
export const lineupTiers = (list) => rules.lineupTiers(list, D.festival);
export const isMine = (id) => Object.hasOwn(mine(), id);

// { ok, entries } (티켓 파워 순)
export const entries = () => api('GET');

export async function addEntry(result, nickname) {
  const err = validateNickname(nickname);
  if (err) return { ok: false, error: err };
  const r = await api('POST', {
    action: 'apply',
    device: device(),
    nickname: nickname.trim(),
    result: {
      endingId: result.ending.id,
      stats: result.stats,
      grades: result.grades,
      bonus: result.bonus,
      band: result.band,
      album: result.album,
      illustration: result.illustration || null,
    },
  });
  if (r.ok) store.set(MINE, { ...mine(), [r.entry.id]: r.code });
  return r;
}

// 출연 신청 뒤에 도착한 일러스트를 출연 카드에 반영
export function setIllustration(id, url) {
  const code = mine()[id];
  if (code) api('POST', { action: 'illustration', id, code, url });
}

export const cheer = (id) => api('POST', { action: 'cheer', id, device: device() });

export async function remove(id) {
  const r = await api('POST', { action: 'remove', id, code: mine()[id] });
  if (r.ok) {
    const m = mine();
    delete m[id];
    store.set(MINE, m);
  }
  return r;
}
