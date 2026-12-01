import { apiUrl } from './api.js';
// 엔딩 일러스트: 장르 엔딩은 서버 API로 조합 생성, 개그 엔딩은 고정 그림.
// 서버가 없거나(정적 호스팅) 키가 없으면 fallback → SVG 캐릭터를 그대로 둔다.

// 가장 높은 스탯 → 무대 효과 (동점이면 energy > rebel > mood 순)
export function topStat(stats) {
  return ['energy', 'rebel', 'mood'].reduce((a, b) => (stats[b] > stats[a] ? b : a));
}

export function comboFor(ending, s, outfit) {
  return {
    genre: ending.id,
    outfit: outfit ? outfit.replace(/^outfit\./, '') : 'none',
    effect: topStat(s.stats),
  };
}

// 오래된 iOS Safari(16 미만)에는 AbortSignal.timeout이 없어서 직접 만든다
function timeoutSignal(ms) {
  if (AbortSignal.timeout) return AbortSignal.timeout(ms);
  const c = new AbortController();
  setTimeout(() => c.abort(new DOMException('timeout', 'TimeoutError')), ms);
  return c.signal;
}

export async function requestIllustration(combo) {
  try {
    const res = await fetch(apiUrl('api/illustration'), {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(combo),
      signal: timeoutSignal(150000),
    });
    if (!res.ok) return { status: 'fallback', reason: `http ${res.status}` };
    return await res.json();
  } catch (err) {
    return { status: 'fallback', reason: err.name === 'TimeoutError' || err.name === 'AbortError' ? 'timeout' : 'offline' };
  }
}
