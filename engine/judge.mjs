// 락스타 키우기 판정 엔진 (프로토타입·시뮬레이션 공용)
// data/*.json 을 받아 상태를 갱신하고 엔딩을 판정한다. 브라우저/Node 양쪽에서 동작.

export const VISIBLE = ['energy', 'rebel', 'mood'];

const clamp = (v, min, max) => Math.max(min, Math.min(max, v));
const zeroGains = () => ({ energy: 0, rebel: 0, mood: 0 });

export const rollDie = (rand = Math.random) => 1 + Math.floor(rand() * 6);

export function createState(config) {
  const stats = {};
  for (const s of config.stats.visible) stats[s.id] = s.start;
  const mental = config.stats.hidden.find((s) => s.id === 'mental').start;
  const flags = Object.fromEntries(config.flags.map((f) => [f.id, 0]));
  return { stats, mental, flags, choices: [], grades: [], actGains: zeroGains() };
}

// 효과(effect) = { stats?, mental?, flag? } 를 적용. countGains면 미니게임 보너스 대상으로 기록.
function addEffect(state, eff, { countGains = false, choiceId = null } = {}) {
  const next = {
    ...state,
    stats: { ...state.stats },
    flags: { ...state.flags },
    actGains: { ...state.actGains },
    choices: choiceId ? [...state.choices, choiceId] : state.choices,
  };
  for (const [k, d] of Object.entries(eff.stats || {})) {
    next.stats[k] = clamp(next.stats[k] + d, 0, 10);
    if (countGains && d > 0) next.actGains[k] += d;
  }
  next.mental = clamp(next.mental + (eff.mental || 0), 0, 10);
  if (eff.flag) next.flags[eff.flag] += 1;
  return next;
}

/**
 * 선택지를 고른다. 주사위 선택지면 roll(1~6)이 필요.
 * @returns {{state, effect, success: boolean|null}}
 */
export function chooseOption(state, option, roll = null) {
  let effect = option;
  let success = null;
  if (option.dice) {
    success = roll >= option.dice.need;
    effect = success ? option.dice.success : option.dice.fail;
  }
  return { state: addEffect(state, effect, { countGains: true, choiceId: option.id }), effect, success };
}

// 주사위 이벤트 (미니게임 보너스 대상 아님)
export const applyDiceEvent = (state, face) => addEffect(state, face);

/**
 * 미니게임 등급 적용: 직전 미니게임 이후 선택지로 오른 스탯에 배율 보너스.
 * @returns {{state, bonus: Record<string, number>}}
 */
export function applyGrade(state, gradeId, config) {
  const g = config.grades.find((x) => x.id === gradeId);
  const next = { ...state, stats: { ...state.stats }, grades: [...state.grades, gradeId], actGains: zeroGains() };
  const bonus = {};
  for (const k of VISIBLE) {
    const gain = state.actGains[k];
    if (!gain) continue;
    // 배율 > 1이면 올림(A도 체감되게), < 1이면 내림만큼 깎음
    const diff = gain * (g.multiplier - 1);
    const extra = diff > 0 ? Math.ceil(diff - 1e-9) : -Math.floor(-diff + 1e-9);
    if (extra) {
      bonus[k] = extra;
      next.stats[k] = clamp(next.stats[k] + extra, 0, 10);
    }
  }
  next.mental = clamp(next.mental + g.mental, 0, 10);
  return { state: next, bonus };
}

export function gradeFromAccuracy(accuracy, config) {
  return [...config.grades].sort((a, b) => b.minAccuracy - a.minAccuracy).find((g) => accuracy >= g.minAccuracy).id;
}

function inRange(v, c) {
  if (c.gte !== undefined && v < c.gte) return false;
  if (c.lte !== undefined && v > c.lte) return false;
  return true;
}

export function check(cond, state, config) {
  if (cond.all) return cond.all.every((c) => check(c, state, config));
  if (cond.any) return cond.any.some((c) => check(c, state, config));
  switch (cond.kind) {
    case 'flag': return inRange(state.flags[cond.id] || 0, cond);
    case 'choice': return state.choices.includes(cond.id);
    case 'stat': return inRange(state.stats[cond.id], cond);
    case 'allStats': return VISIBLE.every((k) => inRange(state.stats[k], cond));
    case 'statTotal': return inRange(VISIBLE.reduce((a, k) => a + state.stats[k], 0), cond);
    case 'mental': return inRange(state.mental, cond);
    case 'gradeAvg': {
      if (!state.grades.length) return false;
      const score = (id) => config.grades.find((x) => x.id === id).score;
      return inRange(state.grades.reduce((a, id) => a + score(id), 0) / state.grades.length, cond);
    }
    case 'gradeCount': return inRange(state.grades.filter((x) => x === cond.grade).length, cond);
    default: throw new Error(`unknown condition kind: ${cond.kind}`);
  }
}

export function judge(state, endings, config) {
  for (const e of [...endings.specialEndings].sort((a, b) => a.priority - b.priority)) {
    if (check(e.when, state, config)) return e.id;
  }
  const gr = endings.genreRules;
  for (const s of gr.special) if (check(s.when, state, config)) return s.id;
  const order = gr.tieBreakOrder;
  const ranked = [...VISIBLE].sort((a, b) => state.stats[b] - state.stats[a] || order.indexOf(a) - order.indexOf(b));
  const [top, second] = ranked;
  const row = gr.matrix[top];
  return state.stats[top] - state.stats[second] >= gr.soloGap ? row.solo : row[second];
}

export function bonusParts(state, endings, config) {
  return endings.bonusParts.filter((b) => check(b.when, state, config)).map((b) => b.part);
}

// 마지막 곡 선택지는 항상 3개.
// 조건부 선택지(무대 소독)가 열리면, 현재 가장 낮은 스탯을 올리는 선택지와 자리를 바꾼다.
export function finaleOptions(state, chapters, config, max = 3) {
  const visible = chapters.finale.options.filter((o) => !o.showIf || check(o.showIf, state, config));
  const statOf = (o) => Object.keys(o.stats || {})[0];
  while (visible.length > max) {
    const candidates = visible.filter((o) => !o.showIf && statOf(o));
    const lowest = candidates.sort((a, b) => state.stats[statOf(a)] - state.stats[statOf(b)])[0];
    visible.splice(visible.indexOf(lowest), 1);
  }
  return visible;
}
