// 엔딩 분포와 도달 가능성을 확인한다.
// 실행: node tools/simulate.mjs
// 1) 현실 분포: 보이는 선택지 중 균등 선택, 미니게임 등급은 S20 A35 B35 F10 가정
// 2) 도달 확인: 등급을 균등(각 25%)하게 뽑아 200만 판. 한 번도 안 나오면 사실상 도달 불가로 본다.
import { readFileSync } from 'node:fs';
import { createState, chooseOption, applyGrade, applyDiceEvent, judge, finaleOptions, rollDie } from '../engine/judge.mjs';

const load = (f) => JSON.parse(readFileSync(new URL(`../data/${f}`, import.meta.url)));
const config = load('config.json');
const chapters = load('chapters.json');
const endings = load('endings.json');
const all = [...endings.specialEndings, ...endings.genreEndings];
const allIds = all.map((e) => e.id);
const byId = Object.fromEntries(all.map((e) => [e.id, e]));
const GRADES = config.grades.map((g) => g.id);
const acts = Object.fromEntries(chapters.acts.map((a) => [a.id, a]));

const pick = (a) => a[Math.floor(Math.random() * a.length)];
const play = (s, o) => chooseOption(s, o, o.dice ? rollDie() : null).state;

function runOnce(pickGrade) {
  let s = createState(config);
  for (const step of config.flow) {
    if (step.step === 'act') {
      for (const beat of acts[step.id].beats) s = play(s, pick(pick(beat.scenes).options));
    } else if (step.step === 'minigame') s = applyGrade(s, pickGrade(), config).state;
    else if (step.step === 'dice') s = applyDiceEvent(s, pick(chapters.diceEvents[step.table].faces));
    else if (step.step === 'finale') s = play(s, pick(finaleOptions(s, chapters, config)));
  }
  return s;
}

const GRADE_DIST = { S: 0.2, A: 0.35, B: 0.35, F: 0.1 };
const realisticGrade = () => {
  let r = Math.random();
  for (const g of GRADES) if ((r -= GRADE_DIST[g]) < 0) return g;
  return 'F';
};
const uniformGrade = () => pick(GRADES);

const RUNS = 200000;
const dist = Object.fromEntries(allIds.map((id) => [id, 0]));
const statSum = { energy: 0, rebel: 0, mood: 0 };
for (let i = 0; i < RUNS; i++) {
  const s = runOnce(realisticGrade);
  dist[judge(s, endings, config)]++;
  for (const k in statSum) statSum[k] += s.stats[k];
}

const REACH_RUNS = 2000000;
const reach = Object.fromEntries(allIds.map((id) => [id, 0]));
for (let i = 0; i < REACH_RUNS; i++) reach[judge(runOnce(uniformGrade), endings, config)]++;

console.log(`현실 분포 ${RUNS.toLocaleString()}판 (등급 S20 A35 B35 F10) · 도달 확인 ${REACH_RUNS.toLocaleString()}판 (등급 균등)`);
console.log(`평균 최종 스탯: ${Object.entries(statSum).map(([k, v]) => `${k} ${(v / RUNS).toFixed(1)}`).join(' · ')}\n`);
console.log('엔딩'.padEnd(10), '현실확률'.padStart(8), '  도달횟수'.padStart(10), '  등급');
for (const id of allIds) {
  const pct = ((dist[id] / RUNS) * 100).toFixed(2) + '%';
  console.log(byId[id].name.padEnd(10), pct.padStart(8), String(reach[id]).padStart(10), '  ', byId[id].rarity);
}
const unreachable = allIds.filter((id) => reach[id] === 0);
console.log(unreachable.length ? `\n⚠️ 도달 못 함: ${unreachable.join(', ')}` : '\n✅ 모든 엔딩 도달 확인');
