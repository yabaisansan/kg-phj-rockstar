import {
  createState, chooseOption, applyGrade, applyDiceEvent, gradeFromAccuracy,
  judge, bonusParts, finaleOptions, rollDie,
} from '../engine/judge.mjs';
import { renderCharacter } from './art.js';
import { runRhythm, unlockAudio } from './rhythm.js';
import { runSoundcheck } from './soundcheck.js';
import { makeNames } from './names.js';
import * as fest from './festival.js';
import { comboFor, requestIllustration } from './illustration.js';

const app = document.getElementById('app');
const DEBUG = new URLSearchParams(location.search).has('debug');
const DEX_KEY = 'rockstar.dex.v1';
let D;
let run;

const esc = (s) => String(s).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c]);
const pick = (a) => a[Math.floor(Math.random() * a.length)];
const stageInfo = (id) => D.config.stages.find((s) => s.id === id);
const tierLabel = (id) => D.endings.rarityTiers.find((t) => t.id === id).label;
const statMeta = (id) => D.config.stats.visible.find((s) => s.id === id);
// 진행 중 캐릭터: 현재 진화 단계 + 고른 의상
// 의상은 짱돌로 진화할 때부터 입는다 (완성 캐릭터 이미지 = 짱돌 × 의상 5종)
// 그림 파일: art id 'stage.pebble' → assets/art/stage__pebble.png
// 게임 화면은 WebP (normalize-art.py가 PNG와 같이 만든다)
const artUrl = (id, variant) => `assets/art/${id.replace('.', '__')}${variant ? `--${variant}` : ''}.webp`;
const artImg = (id, alt = '', variant) => `<img class="art" src="${artUrl(id, variant)}" alt="${esc(alt)}">`;
// 짱돌 기타 색: 판마다 랜덤 (red = 원본, 나머지는 normalize-art.py가 만든 --yellow/--blue)
const GUITARS = ['red', 'yellow', 'blue'];
// 짱돌부터는 오디션 의상에 맞는 액세서리 버전 (config.boulderArt)
function stageArt(stage, outfit) {
  if (stage === 'boulder' && outfit && D.config.boulderArt[outfit]) return D.config.boulderArt[outfit];
  return stageInfo(stage).art;
}
const charStage = () => artImg(stageArt(run.stage, run.outfit), stageInfo(run.stage).label, run.stage === 'boulder' && run.guitar !== 'red' ? run.guitar : null);
const isGag = (id) => D.endings.specialEndings.some((e) => e.id === id);
// 엔딩 썸네일: 개그 = 고정 그림, 장르 = 이 기기에서 받은 생성 그림 (없으면 SVG)
const DEX_ART_KEY = 'rockstar.dexArt.v1';
function dexArt() {
  try {
    return JSON.parse(localStorage.getItem(DEX_ART_KEY)) || {};
  } catch {
    return {};
  }
}
function saveDexArt(id, url) {
  try {
    localStorage.setItem(DEX_ART_KEY, JSON.stringify({ ...dexArt(), [id]: url }));
  } catch {
    /* 저장 불가 시 무시 */
  }
}
// 출연 카드: 그 출연자의 그림만 (다른 사람 생성 그림을 빌려 쓰지 않음)
const entryThumb = (endingId, url) => url || (isGag(endingId) ? artUrl(`ending.${endingId}`) : null);
// 도감: 내가 받은 그림까지
const endingThumb = (endingId) => entryThumb(endingId) || dexArt()[endingId];

function screen(html, cls = '') {
  app.innerHTML = `<main class="screen ${cls}">${html}</main>`;
  window.scrollTo(0, 0);
}
function on(sel, fn) {
  app.querySelectorAll(sel).forEach((el) => el.addEventListener('click', fn));
}
let toastTimer;
function toast(msg) {
  const t = document.getElementById('toast');
  t.textContent = msg;
  t.classList.add('show');
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => t.classList.remove('show'), 2000);
}

// 데스크탑: 숫자 키로 선택, Enter/Space로 "계속"
document.addEventListener('keydown', (e) => {
  if (e.target.matches('input') || app.querySelector('.rhythm, .sc')) return;
  let btn = app.querySelector(`[data-key="${e.key}"]`);
  if (!btn && (e.key === 'Enter' || e.key === ' ')) btn = app.querySelector('[data-primary]');
  if (btn && !btn.disabled) {
    e.preventDefault();
    btn.click();
  }
});

function dex() {
  try {
    return JSON.parse(localStorage.getItem(DEX_KEY)) || [];
  } catch {
    return [];
  }
}
function addDex(id) {
  const d = dex();
  if (d.includes(id)) return;
  try {
    localStorage.setItem(DEX_KEY, JSON.stringify([...d, id]));
  } catch {
    /* 저장 불가 시 무시 */
  }
}

function statBars(s, prev) {
  return `<div class="stats">${D.config.stats.visible
    .map((st) => {
      const v = s.stats[st.id];
      const d = prev ? v - prev.stats[st.id] : 0;
      return `<div class="stat"><span>${st.label}</span><div class="bar"><i style="width:${v * 10}%"></i></div><b>${v}</b><em class="${d > 0 ? 'up' : 'down'}">${d ? (d > 0 ? '+' : '') + d : ''}</em></div>`;
    })
    .join('')}</div>`;
}

// 스탯 변화 칩 (예: 에너지 +2)
function deltaChips(prev, next, extra = '') {
  const chips = D.config.stats.visible
    .map((st) => {
      const d = next.stats[st.id] - prev.stats[st.id];
      return d ? `<span class="chip-d ${d > 0 ? 'up' : 'down'}">${st.label} ${d > 0 ? '+' : ''}${d}</span>` : '';
    })
    .join('');
  return `<div class="chips">${chips || '<span class="chip-d flat">스탯 변화 없음</span>'}${extra}</div>`;
}

const PIPS = { 1: [4], 2: [0, 8], 3: [0, 4, 8], 4: [0, 2, 6, 8], 5: [0, 2, 4, 6, 8], 6: [0, 2, 3, 5, 6, 8] };
const dieHtml = (face, cls = '') =>
  face ? `<div class="die ${cls}">${Array.from({ length: 9 }, (_, i) => `<i class="${PIPS[face].includes(i) ? 'on' : ''}"></i>`).join('')}</div>` : `<div class="die q ${cls}">?</div>`;

// 주사위 굴리기 연출 → 결과 face를 onLand로 넘김
function rollAnimation(slot, forced, onLand) {
  let n = 0;
  const timer = setInterval(() => {
    slot.innerHTML = dieHtml(1 + (n++ % 6), 'rolling');
  }, 80);
  setTimeout(() => {
    clearInterval(timer);
    const face = forced || rollDie();
    slot.innerHTML = dieHtml(face, 'landed');
    setTimeout(() => onLand(face), 450);
  }, 900);
}

// ───────── 타이틀 ─────────
function showTitle() {
  const total = D.endings.specialEndings.length + D.endings.genreEndings.length;
  screen(`
    <div class="banner"><span>Rock Stone Story</span><span class="sticker">3분이면 데뷔</span></div>
    <div class="title-mid">
      <header class="title">
        <p class="eyebrow">키우기 시뮬레이션 · 엔딩 ${total}종</p>
        <h1>락스타<br>키우기</h1>
        <p>어딘가에서 굴러들어온 돌멩이를<br>세기의 락스타로 키워보자.</p>
      </header>
      <div class="char hero">${artImg('stage.pebble', '돌멩이')}</div>
    </div>
    <button class="btn" data-act="start" data-key="1" data-primary>시작하기</button>
    <div class="row">
      <button class="btn ghost" data-act="fest">락 페스티벌</button>
      <button class="btn ghost" data-act="dex">도감 ${DEBUG ? total : dex().length}/${total}</button>
    </div>
    ${DEBUG ? '<p class="note">디버그 모드: 미니게임·주사위 결과 고르기, 도감 전체 공개</p>' : ''}
  `, 'title-screen patterned');
  on('[data-act=start]', startRun);
  on('[data-act=fest]', () => showFestival());
  on('[data-act=dex]', showDex);
}

// ───────── 흐름 진행 (config.flow 순서대로) ─────────
function startRun() {
  unlockAudio();
  run = { s: createState(D.config), stepIdx: -1, stage: 'pebble', act: null, outfit: null, guitar: pick(GUITARS) };
  nextStep();
}

function nextStep() {
  run.stepIdx += 1;
  const step = D.config.flow[run.stepIdx];
  if (!step) return;
  switch (step.step) {
    case 'intro':
      return nextStep();
    case 'act': {
      const def = D.chapters.acts.find((a) => a.id === step.id);
      run.act = { def, beat: 0, scene: null };
      return showBeat();
    }
    case 'minigame':
      return showMinigameIntro(step.id);
    case 'evolve':
      return showEvolve(step.stage);
    case 'dice':
      return showDiceEvent(step.table);
    case 'finale':
      return showFinale();
    case 'judge':
      return showReveal();
    default:
      return nextStep();
  }
}

function progressDots(total, current) {
  return `<span class="progress">${Array.from({ length: total }, (_, i) => `<i class="${i <= current ? 'on' : ''}"></i>`).join('')}</span>`;
}

function optionButtons(opts) {
  return `<div class="opts">${opts
    .map((o, i) => `<button class="btn opt" data-i="${i}" data-key="${i + 1}"><span class="k">${i + 1}</span><span>${esc(o.text)}</span>${o.dice ? `<span class="tagdice">주사위 ${o.dice.need}+</span>` : ''}</button>`)
    .join('')}</div>`;
}

// ───────── 장면 ─────────
function showBeat() {
  const a = run.act;
  const beat = a.def.beats[a.beat];
  if (!a.scene) a.scene = pick(beat.scenes);
  const opts = a.scene.options;
  const st = stageInfo(run.stage);
  screen(`
    <div class="topbar"><span class="chip">${esc(a.def.title)}</span>${progressDots(a.def.beats.length, a.beat)}<span class="chip stage">${st.label}</span></div>
    <div class="char">${charStage()}</div>
    ${statBars(run.s)}
    <p class="scene">${esc(a.scene.text)}</p>
    ${optionButtons(opts)}
  `);
  on('[data-i]', (e) => {
    const o = opts[Number(e.currentTarget.dataset.i)];
    if (o.dice) showGamble(o, afterBeat);
    else resolveOption(o, null, afterBeat);
  });
}

function afterBeat() {
  const a = run.act;
  a.beat += 1;
  a.scene = null;
  if (a.beat < a.def.beats.length) showBeat();
  else nextStep();
}

// 선택 결과: 반응 문구 + 스탯 변화
function resolveOption(option, roll, after) {
  const prev = run.s;
  const r = chooseOption(prev, option, roll);
  run.s = r.state;
  if (option.outfit) run.outfit = option.outfit;
  const label = r.success === null ? '' : r.success ? `<span class="label ok">주사위 ${roll} · 성공!</span>` : `<span class="label ng">주사위 ${roll} · 실패…</span>`;
  const st = stageInfo(run.stage);
  screen(`
    <div class="topbar"><span class="chip">${esc(option.text)}</span><span class="chip stage">${st.label}</span></div>
    <div class="char">${charStage()}</div>
    <section class="react">
      ${label}
      <p>${esc(r.effect.react || option.react || '')}</p>
      ${deltaChips(prev, run.s)}
    </section>
    ${statBars(run.s, prev)}
    <button class="btn" data-act="next" data-key="1" data-primary>계속</button>
  `);
  on('[data-act=next]', after);
}

// 도박 선택지: 주사위를 굴려 성공/실패
function showGamble(option, after) {
  screen(`
    <div class="center">
      <p class="eyebrow">운에 맡긴다</p>
      <h2 style="font-size:30px">${esc(option.text)}</h2>
      <p class="muted">주사위 <b>${option.dice.need} 이상</b>이면 성공!</p>
      <div id="die-slot" class="big-die">${dieHtml(null)}</div>
    </div>
    <button class="btn" data-act="roll" data-key="1" data-primary>주사위 굴리기</button>
    ${DEBUG ? `<div class="debug">${[1, 2, 3, 4, 5, 6].map((f) => `<button data-face="${f}">${f}</button>`).join('')}</div>` : ''}
  `, 'center');
  const go = (forced) => {
    app.querySelectorAll('button').forEach((b) => (b.disabled = true));
    rollAnimation(app.querySelector('#die-slot'), forced, (face) => resolveOption(option, face, after));
  };
  on('[data-act=roll]', () => go(null));
  on('[data-face]', (e) => go(Number(e.currentTarget.dataset.face)));
}

// ───────── 운명의 주사위 이벤트 ─────────
function showDiceEvent(tableId) {
  const t = D.chapters.diceEvents[tableId];
  screen(`
    <div class="center dice-stage">
      <p class="eyebrow">Dice Event</p>
      <h2 style="font-size:34px">${esc(t.title)}</h2>
      <p class="muted">${esc(t.sub)}</p>
      <div id="die-slot" class="big-die">${dieHtml(null)}</div>
    </div>
    <div id="dice-result"></div>
    <button class="btn" data-act="roll" data-key="1" data-primary>주사위 굴리기</button>
    ${DEBUG ? `<div class="debug">${t.faces.map((f) => `<button data-face="${f.face}">${f.face}</button>`).join('')}</div>` : ''}
  `, 'center');
  const go = (forced) => {
    app.querySelectorAll('[data-act=roll], [data-face]').forEach((b) => (b.disabled = true));
    rollAnimation(app.querySelector('#die-slot'), forced, (face) => {
      const f = t.faces.find((x) => x.face === face);
      const prev = run.s;
      run.s = applyDiceEvent(prev, f);
      app.querySelector('#dice-result').innerHTML = `<section class="react"><span class="label ok">주사위 ${face}</span><p>${esc(f.text)}</p>${deltaChips(prev, run.s)}</section>`;
      app.querySelector('.debug')?.remove();
      const btn = app.querySelector('[data-act=roll]');
      btn.outerHTML = '<button class="btn" data-act="next" data-key="1" data-primary>계속</button>';
      on('[data-act=next]', nextStep);
    });
  };
  on('[data-act=roll]', () => go(null));
  on('[data-face]', (e) => go(Number(e.currentTarget.dataset.face)));
}

// ───────── 미니게임 ─────────
function gainsText() {
  const g = run.s.actGains;
  const parts = Object.entries(g).filter(([, v]) => v > 0).map(([k, v]) => `${statMeta(k).label} +${v}`);
  return parts.length ? parts.join(' · ') : '없음';
}

function showMinigameIntro(id) {
  const cfg = D.config.minigames[id];
  const fine = matchMedia('(pointer: fine)').matches;
  const isRhythm = id === 'rhythm';
  const how = isRhythm
    ? `음표가 <b>동그란 선</b>에 닿는 순간 ${fine ? '<b>F</b> / <b>J</b> 키를' : '화면 <b>왼쪽 / 오른쪽</b>을'} 눌러요. (${cfg.durationSec}초)`
    : `바늘이 <b>초록 구간</b>에 들어오면 ${fine ? '<b>아무 키</b>나' : '<b>화면</b>을'} 눌러 멈춰요. 가운데 노란 구간이면 퍼펙트! (${D.config.minigames.soundcheck.rounds}라운드)`;
  screen(`
    <div class="center">
      <p class="eyebrow">${isRhythm ? 'Live · 데뷔 무대' : 'Mini Game · 연습실'}</p>
      <h2 style="font-size:40px">${esc(cfg.label)}</h2>
      <p class="muted">${isRhythm ? '2막과 마지막 곡의 기세를 무대에서 보여줄 시간!' : '1막에서 갈고닦은 실력을 점검할 시간!'}</p>
    </div>
    <div class="howto">
      <p>${how}</p>
      <p style="margin-top:8px">이번에 오른 스탯: <b>${gainsText()}</b><br>등급에 따라 보너스가 붙어요. <b>S</b> ×1.5 · <b>A</b> ×1.2 · <b>B</b> ×1.0 · <b>F</b> ×0.5</p>
    </div>
    <button class="btn" data-act="go" data-key="1" data-primary>${isRhythm ? '공연 시작' : '사운드체크 시작'}</button>
    ${DEBUG ? `<div class="debug">${D.config.grades.map((g) => `<button data-grade="${g.id}">${g.id}</button>`).join('')}</div>` : ''}
  `, 'center');
  on('[data-act=go]', () => {
    if (isRhythm) {
      app.innerHTML = '<div class="rhythm"></div>';
      runRhythm(app.querySelector('.rhythm'), { difficulty: cfg.difficulty, durationSec: cfg.durationSec, onDone: afterMinigame });
    } else {
      app.innerHTML = '<main class="screen center sc-screen"></main>';
      runSoundcheck(app.querySelector('main'), { cfg, onDone: afterMinigame });
    }
  });
  on('[data-grade]', (e) => afterMinigame({ grade: e.currentTarget.dataset.grade, accuracy: NaN, perfect: 0, good: 0, miss: 0 }));
}

function afterMinigame(r) {
  const grade = r.grade || gradeFromAccuracy(r.accuracy, D.config);
  const prev = run.s;
  const { state, bonus } = applyGrade(prev, grade, D.config);
  run.s = state;
  const chips = Object.entries(bonus)
    .map(([k, v]) => `<span class="chip-d ${v > 0 ? 'up' : 'down'}">${statMeta(k).label} ${v > 0 ? '+' : ''}${v}</span>`)
    .join('');
  const mentalDrop = run.s.mental <= 2 && run.s.mental < prev.mental;
  screen(`
    <div class="center">
      <p class="eyebrow">결과</p>
      <div class="grade g-${grade}">${grade}</div>
      ${Number.isNaN(r.accuracy) ? '<p class="note">디버그로 건너뜀</p>' : `<p class="muted small">정확도 ${Math.round(r.accuracy * 100)}% · PERFECT ${r.perfect} · GOOD ${r.good} · MISS ${r.miss}</p>`}
    </div>
    <section class="react">
      <span class="label ${grade === 'F' ? 'ng' : 'ok'}">공연 보너스</span>
      <div class="chips">${chips || '<span class="chip-d flat">보너스 없음</span>'}</div>
    </section>
    ${statBars(run.s, prev)}
    ${mentalDrop ? '<p class="hint">…요즘 멘탈이 조금 흔들리는 것 같다.</p>' : ''}
    <button class="btn" data-act="next" data-key="1" data-primary>계속</button>
  `, 'center');
  on('[data-act=next]', nextStep);
}

function showEvolve(next) {
  run.stage = next;
  const st = stageInfo(next);
  screen(`
    <div class="center">
      <p class="eyebrow">Evolution</p>
      <div class="char evo">${charStage()}</div>
      <h2 style="font-size:36px">${st.label}로 진화했다!</h2>
      <p class="muted">${st.sub} 씬에 발을 들였다.</p>
    </div>
    <button class="btn" data-act="next" data-key="1" data-primary>계속</button>
  `, 'center');
  on('[data-act=next]', nextStep);
}

// ───────── 피날레 ─────────
function showFinale() {
  const f = D.chapters.finale;
  const opts = finaleOptions(run.s, D.chapters, D.config);
  screen(`
    <div class="topbar"><span class="chip">FINAL · ${f.title}</span><span class="chip stage">${stageInfo(run.stage).label}</span></div>
    <div class="char">${charStage()}</div>
    ${statBars(run.s)}
    <p class="scene">${esc(f.text)}</p>
    ${optionButtons(opts)}
  `);
  on('[data-i]', (e) => resolveOption(opts[Number(e.currentTarget.dataset.i)], null, nextStep));
}

function showReveal() {
  // 엔딩이 정해지는 순간 바로 일러스트 생성을 요청 (20~60초 걸려서 엔딩 화면을 보는 동안 채워진다)
  const id = judge(run.s, D.endings, D.config);
  run.illus = isGenre(id) ? requestIllustration(comboFor(D.endingById[id], run.s, run.outfit)) : null;
  screen(`
    <div class="center">
      <div class="char shake">${charStage()}</div>
      <h2 style="font-size:32px">최종 진화 중…</h2>
    </div>
  `, 'center');
  setTimeout(() => showEnding(null, id), 1400);
}

// ───────── 엔딩 ─────────
const isGenre = (id) => D.endings.genreEndings.some((e) => e.id === id);

// 엔딩 그림 자리 + 앨범 커버: 장르 = 생성 일러스트(기다리는 동안 로딩 카드), 개그 = 고정 그림, 실패 = SVG 캐릭터
const waitCard = () => `<div class="art-wait"><span class="spin"></span><b>세상에 하나뿐인 재킷 그리는 중</b><span class="sec" data-sec>0초</span><small>보통 15초쯤 걸려요. 화면을 닫지 마세요</small></div>`;

function fillEndingArt(e, svg) {
  const slot = app.querySelector('#ending-art');
  const cover = app.querySelector('#album-cover .pic');
  const status = app.querySelector('#art-status');
  const put = (url) => {
    if (!slot.isConnected || !url) return;
    slot.innerHTML = `<img src="${url}" alt="${esc(e.name)} 일러스트">`;
    cover.innerHTML = `<img src="${url}" alt="">`;
    slot.classList.add('illus');
    if (run.result) run.result.illustration = url;
    if (isGenre(e.id)) saveDexArt(e.id, url);
    if (run.entryId) fest.setIllustration(run.entryId, url);
  };
  const showSvg = () => {
    slot.classList.remove('illus');
    slot.innerHTML = svg;
    cover.innerHTML = svg;
  };
  status.hidden = true;
  if (isGag(e.id)) return put(artUrl(`ending.${e.id}`)); // 개그 엔딩 = 고정 그림
  if (!run.illus) return showSvg();

  slot.classList.add('illus');
  slot.innerHTML = waitCard();
  cover.innerHTML = '<div class="cover-wait"><span class="spin"></span></div>';
  const t0 = Date.now();
  const timer = setInterval(() => {
    const el = slot.querySelector('[data-sec]');
    if (!el) return clearInterval(timer);
    el.textContent = `${Math.round((Date.now() - t0) / 1000)}초`;
  }, 1000);
  run.illus.then((r) => {
    clearInterval(timer);
    if (!slot.isConnected) return;
    if (r.status === 'ready') return put(r.url);
    showSvg();
    status.hidden = false;
    status.textContent = `일러스트를 만들지 못해서 기본 캐릭터로 보여드려요${DEBUG ? ` (${r.reason})` : ''}`;
  });
}

function showEnding(forcedId, judgedId) {
  const id = forcedId || judgedId || judge(run.s, D.endings, D.config);
  const e = D.endingById[id];
  const bonus = bonusParts(run.s, D.endings, D.config);
  const names = makeNames(e);
  if (!forcedId) addDex(id);
  run.result = { ending: e, bonus, stats: { ...run.s.stats }, grades: [...run.s.grades], band: names.band, album: names.album };
  const tp = fest.ticketPower({ rarity: e.rarity, grades: run.s.grades, stats: run.s.stats, cheers: 0 });
  const svg = renderCharacter({ skin: e.skin, bonus, palette: e.albumArt.palette });

  screen(`
    <div class="ending center r-${e.rarity}">
      <p class="eyebrow">Final Evolution</p>
      <span class="badge r-${e.rarity}">${tierLabel(e.rarity)}</span>
      <h1 class="ending-name">${e.name}</h1>
      <div class="char big evo" id="ending-art"></div>
      <p class="art-status" id="art-status" hidden></p>
      ${DEBUG && forcedId && isGenre(id) ? '<button class="btn small ghost" data-act="gen">일러스트 생성 테스트</button>' : ''}
      <p class="copy">“${esc(e.copy)}”</p>
    </div>
    <section class="card album">
      <div class="album-cover" id="album-cover">
        <div class="pic"></div>
        <span class="cover-band">${esc(names.band)}</span>
        <span class="cover-title">${esc(names.album)}</span>
      </div>
      <div>
        <p class="muted small">데뷔 앨범</p>
        <h3>${esc(names.band)}</h3>
        <p class="small">《${esc(names.album)}》</p>
        <ol class="tracks">${names.tracks.map((t) => `<li>${esc(t)}</li>`).join('')}</ol>
      </div>
    </section>
    ${statBars(run.s)}
    ${bonus.length ? `<p class="note">보너스 파츠: ${bonus.join(', ')}</p>` : ''}
    <section class="card cta">
      <h3>사내 락 페스티벌 출연 신청</h3>
      <p class="muted small">예상 티켓 파워 <b>${tp}</b> · 출연하면 내 이름과 일러스트가 라인업에 올라가요</p>
      <div class="field"><input id="nick" maxlength="${D.festival.entry.nickname.maxLength}" placeholder="라인업에 올라갈 이름 (최대 ${D.festival.entry.nickname.maxLength}자)" autocomplete="off"><button class="btn small" data-act="apply">신청</button></div>
      <p class="msg" id="msg"></p>
    </section>
    <div class="row">
      <button class="btn ghost" data-act="retry">다시 키우기</button>
      <button class="btn ghost" data-act="fest">페스티벌 보기</button>
    </div>
  `, 'patterned');
  on('[data-act=retry]', startRun);
  on('[data-act=fest]', () => showFestival());
  on('[data-act=apply]', applyFestival);
  on('[data-act=gen]', (ev) => {
    ev.currentTarget.remove();
    run.illus = requestIllustration(comboFor(e, run.s, run.outfit));
    fillEndingArt(e, svg);
  });
  if (forcedId) run.illus = null; // 디버그 미리보기는 버튼을 눌러야 생성 (API 비용)
  fillEndingArt(e, svg);
  app.querySelector('#nick').addEventListener('keydown', (ev) => ev.key === 'Enter' && applyFestival());
}

async function applyFestival() {
  const input = app.querySelector('#nick');
  const msg = app.querySelector('#msg');
  const btn = app.querySelector('[data-act=apply]');
  const err = fest.validateNickname(input.value);
  if (err) {
    msg.className = 'msg err';
    msg.textContent = err;
    return;
  }
  btn.disabled = input.disabled = true;
  msg.className = 'msg';
  msg.textContent = '라인업에 올리는 중…';
  const r = await fest.addEntry(run.result, input.value);
  if (!msg.isConnected) return;
  if (!r.ok) {
    msg.className = 'msg err';
    msg.textContent = r.error;
    btn.disabled = input.disabled = false;
    return;
  }
  run.entryId = r.entry.id; // 일러스트가 나중에 오면 출연 카드에 반영
  msg.className = 'msg ok';
  msg.innerHTML = `출연 확정! 현재 라인업 <b>${r.rank}위</b>`;
  btn.textContent = '완료';
}

// ───────── 페스티벌 (서버에 저장, 모두가 같은 라인업) ─────────
const CARD_RANKS = 10; // 이 순위까지 카드, 그 아래는 이름만
async function showFestival(keepScroll = false) {
  const y = window.scrollY;
  if (!keepScroll) {
    screen(`
      <div class="topbar"><button class="link" data-act="home">← 처음으로</button><span class="chip">라인업</span></div>
      <p class="note">라인업 불러오는 중…</p>
    `, 'patterned');
    on('[data-act=home]', showTitle);
  }
  const r = await fest.entries();
  if (!r.ok) {
    screen(`
      <div class="topbar"><button class="link" data-act="home">← 처음으로</button><span class="chip">라인업</span></div>
      <section class="react"><p>${esc(r.error)}</p></section>
      <button class="btn" data-act="retry-fest">다시 불러오기</button>
    `, 'patterned');
    on('[data-act=home]', showTitle);
    on('[data-act=retry-fest]', () => showFestival());
    return;
  }
  const list = r.entries;
  const tiers = fest.lineupTiers(list);
  const rare = D.festival.poster.rareBadge;
  screen(`
    <div class="topbar"><button class="link" data-act="home">← 처음으로</button><span class="chip">출연 ${list.length}팀</span></div>
    <section class="poster">
      <p class="eyebrow">2026 사내 락 페스티벌</p>
      <h1 class="poster-title">ROCK STONE<br>FEST</h1>
      <div class="lineup">
        ${tiers.map((t) => `<div class="tier tier-${t.id}">${t.entries.map((e) => `<span class="act ${rare.includes(e.rarity) ? 'legend' : ''}">${esc(e.nickname)}</span>`).join('<span class="sep">·</span>')}</div>`).join('') || '<p class="muted">아직 출연자가 없어요. 첫 헤드라이너가 되어 보세요!</p>'}
      </div>
      <p class="poster-foot">티켓 파워 순 라인업</p>
    </section>
    <ul class="entries">
      ${list
        .slice(0, CARD_RANKS)
        .map((e, i) => {
          const mine = fest.isMine(e.id);
          const thumb = entryThumb(e.endingId, e.illustration);
          return `<li class="entry-card ${mine ? 'mine' : ''}">
            <span class="rank">${i + 1}</span>
            <div class="mini">${thumb ? `<img src="${esc(thumb)}" alt="">` : renderCharacter({ skin: e.skin, bonus: e.bonus, palette: e.palette })}</div>
            <div class="info">
              <b>${esc(e.nickname)}</b>
              <span class="muted small">${esc(e.band)} · ${esc(e.endingName)} ${mine ? '<em class="tag">내 무대</em>' : ''}</span>
              <span class="small">티켓 파워 ${e.tp}</span>
            </div>
            <div class="acts">
              <button class="cheer" data-cheer="${e.id}" aria-label="응원하기">응원 ${e.cheers}</button>
              ${mine ? `<button class="del" data-del="${e.id}">출연 취소</button>` : ''}
            </div>
          </li>`;
        })
        .join('')}
    </ul>
    ${list.length > CARD_RANKS ? `<section class="card more-ranks">
      <h3>${CARD_RANKS + 1}위부터</h3>
      <ol class="name-list" start="${CARD_RANKS + 1}">
        ${list
          .slice(CARD_RANKS)
          .map((e) => {
            const mine = fest.isMine(e.id);
            return `<li class="${mine ? 'mine' : ''}"><span>${esc(e.nickname)}</span>${mine ? `<button class="del" data-del="${e.id}">취소</button>` : ''}</li>`;
          })
          .join('')}
      </ol>
    </section>` : ''}
    <button class="btn" data-act="start">나도 키우러 가기</button>
  `, 'patterned');
  if (keepScroll) window.scrollTo(0, y);
  on('[data-act=home]', showTitle);
  on('[data-act=start]', startRun);
  on('[data-cheer]', async (ev) => {
    const btn = ev.currentTarget; // await 뒤에는 ev.currentTarget이 비어 있다
    btn.disabled = true;
    const res = await fest.cheer(btn.dataset.cheer);
    if (!res.ok) {
      btn.disabled = false;
      return toast(res.error);
    }
    toast(`응원 완료! 오늘 남은 응원 ${res.left}번`);
    showFestival(true);
  });
  on('[data-del]', async (ev) => {
    if (!confirm('출연을 취소할까요? 되돌릴 수 없어요.')) return;
    const id = ev.currentTarget.dataset.del;
    const res = await fest.remove(id);
    if (!res.ok) return toast(res.error);
    showFestival(true);
  });
}

// ───────── 도감 ─────────
function showDex() {
  const found = dex();
  const all = [...D.endings.genreEndings, ...D.endings.specialEndings];
  screen(`
    <div class="topbar"><button class="link" data-act="home">← 처음으로</button><span class="chip">${DEBUG ? all.length : found.length}/${all.length}</span></div>
    <h2 style="font-size:36px">엔딩 도감</h2>
    <div class="dex">
      ${all
        .map((e) => {
          const open = DEBUG || found.includes(e.id);
          const thumb = open && endingThumb(e.id);
          const pic = thumb ? `<img src="${esc(thumb)}" alt="">` : renderCharacter({ skin: e.skin, palette: open ? e.albumArt.palette : ['#241d33', '#1a1524'], silhouette: !open });
          return `<div class="dex-item ${open ? '' : 'locked'} ${DEBUG ? 'clickable' : ''}" data-preview="${e.id}">${pic}<p class="${open ? 'r-' + e.rarity : ''}">${open ? e.name : '???'}</p></div>`;
        })
        .join('')}
    </div>
    ${DEBUG ? '<p class="note">디버그: 엔딩을 누르면 엔딩 화면을 바로 볼 수 있어요 (도감 기록 안 됨)</p>' : ''}
  `);
  on('[data-act=home]', showTitle);
  if (DEBUG) {
    on('[data-preview]', (ev) => {
      const s = createState(D.config);
      run = { s: { ...s, stats: { energy: 6, rebel: 6, mood: 6 }, grades: ['A', 'A'] }, stepIdx: 0, stage: 'boulder', outfit: null };
      showEnding(ev.currentTarget.dataset.preview);
    });
  }
}

// ───────── 시작 ─────────
async function load() {
  try {
    const [config, chapters, endings, festival] = await Promise.all(
      ['config', 'chapters', 'endings', 'festival'].map((n) => fetch(`data/${n}.json`).then((r) => r.json())),
    );
    D = { config, chapters, endings, festival };
    D.endingById = Object.fromEntries([...endings.specialEndings, ...endings.genreEndings].map((e) => [e.id, e]));
    fest.init(D);
    showTitle();
  } catch (err) {
    screen(`<p class="center">데이터를 불러오지 못했어요.<br><span class="muted small">${esc(err.message)}</span></p>`, 'center');
  }
}
load();
