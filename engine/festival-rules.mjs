// 페스티벌 규칙 (화면과 서버가 같이 씀). 데이터: festival.json, endings.json, config.json
export const BAD_WORDS = ['시발', '씨발', 'ㅅㅂ', '병신', 'ㅂㅅ', '개새', 'fuck', 'shit'];

// 티켓 파워 = 희귀도 보너스 + 미니게임 점수 합 + 스탯 합 + min(응원, 상한) × 가중치
export function ticketPower(e, { festival, endings, config }) {
  const tp = festival.ticketPower;
  const tier = endings.rarityTiers.find((t) => t.id === e.rarity);
  const score = (id) => config.grades.find((g) => g.id === id)?.score ?? 0;
  const rhythm = e.grades.reduce((a, g) => a + score(g), 0);
  const stat = Object.values(e.stats).reduce((a, b) => a + b, 0);
  return Math.round(((tier?.ticketBonus ?? 0) + rhythm + stat + Math.min(e.cheers || 0, tp.cheerCap) * tp.cheerWeight) * 10) / 10;
}

export function validateNickname(raw, festival) {
  const rule = festival.entry.nickname;
  const n = String(raw ?? '').trim();
  if (n.length < rule.minLength) return '닉네임을 입력해 주세요.';
  if (n.length > rule.maxLength) return `닉네임은 ${rule.maxLength}자까지예요.`;
  const flat = n.toLowerCase().replace(/\s/g, '');
  if (BAD_WORDS.some((w) => flat.includes(w))) return '사용할 수 없는 단어가 있어요.';
  return null;
}

// 포스터 단 나누기 (헤드라이너 1 / 서브 3 / 메인 8 / 나머지)
export function lineupTiers(list, festival) {
  const out = [];
  let i = 0;
  for (const t of festival.poster.tiers) {
    const n = t.slots === 'remaining' ? list.length - i : t.slots;
    const slice = list.slice(i, i + n);
    if (slice.length) out.push({ id: t.id, entries: slice });
    i += n;
  }
  return out;
}

// 순위: 티켓 파워 높은 순, 같으면 먼저 신청한 순
export const rankSort = (a, b) => b.tp - a.tp || a.createdAt - b.createdAt;
