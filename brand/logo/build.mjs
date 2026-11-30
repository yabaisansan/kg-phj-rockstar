// 락스타 키우기 로고 시안 생성기 — node brand/logo/build.mjs
// 결과: brand/logo/concepts.html (비교 페이지) + concept-*.svg / icon-*.svg (Figma에 붙여넣기용)
import fs from 'node:fs';
import path from 'node:path';

const OUT = path.dirname(new URL(import.meta.url).pathname);
const K = {
  bg: '#0E0B14', panel: '#1A1524', line: '#2F2742', text: '#F6F2FF', muted: '#A99FBF',
  pink: '#FF3D7F', yellow: '#FFD400', cyan: '#37E0FF', purple: '#B388FF', plum: '#4A1D5E',
  outline: '#2B2233', stone: '#A29EAA', stoneShade: '#86828F', speck: '#7D7987', white: '#FFFFFF', light: '#F4F1F8',
};
const FONT = "'Black Han Sans', 'Noto Sans KR', sans-serif";
let uid = 0;

// ── 돌멩이 캐릭터 (stage__pebble.png 화풍: 돔 모양 · 굵은 자주 외곽선 · 하이라이트 2개 · 점 눈) ──
// 로컬 좌표 200 x 150
function pebble({ x = 0, y = 0, s = 1, face = 'smile', hair = false, sparkle = false, sw = 7 } = {}) {
  const o = K.outline;
  const mohawk = hair
    ? `<path d="M64,34 L72,-6 L86,26 L98,-14 L110,26 L124,-6 L134,34 Z" fill="${K.pink}" stroke="${o}" stroke-width="${sw * 0.85}" stroke-linejoin="round"/>`
    : '';
  const eyes = face === 'shades'
    ? `<rect x="58" y="70" width="38" height="24" rx="9" fill="#111"/><rect x="104" y="70" width="38" height="24" rx="9" fill="#111"/><rect x="94" y="77" width="12" height="5" fill="#111"/><path d="M66,76 L78,76" stroke="#fff" stroke-width="3" opacity=".7" stroke-linecap="round"/>`
    : `<circle cx="78" cy="80" r="6.5" fill="${o}"/><circle cx="122" cy="80" r="6.5" fill="${o}"/>`;
  const mouth = face === 'shades'
    ? `<path d="M88,106 Q100,116 112,106" stroke="${o}" stroke-width="5" fill="none" stroke-linecap="round"/>`
    : `<path d="M90,98 Q100,107 110,98" stroke="${o}" stroke-width="4.5" fill="none" stroke-linecap="round"/>`;
  const spark = sparkle ? star4(176, 18, 16, K.yellow) + star4(24, 30, 9, K.cyan) : '';
  return `<g transform="translate(${x},${y}) scale(${s})">
  ${mohawk}
  <path d="M18,112 C10,62 50,20 100,20 C152,20 190,60 184,108 C181,132 160,140 100,140 C42,140 20,134 18,112 Z" fill="${K.stone}"/>
  <path d="M22,118 C62,130 150,128 182,104 C180,132 158,139 100,139 C44,139 24,133 22,118 Z" fill="${K.stoneShade}" opacity=".75"/>
  <circle cx="150" cy="56" r="4" fill="${K.speck}"/><circle cx="160" cy="72" r="3" fill="${K.speck}"/><circle cx="44" cy="106" r="4" fill="${K.speck}"/><circle cx="160" cy="112" r="5" fill="${K.speck}"/>
  <ellipse cx="66" cy="46" rx="22" ry="10" transform="rotate(-20 66 46)" fill="#fff" opacity=".85"/>
  <ellipse cx="40" cy="70" rx="7" ry="5" transform="rotate(-35 40 70)" fill="#fff" opacity=".8"/>
  ${face === 'none' ? '' : eyes + mouth}
  <path d="M18,112 C10,62 50,20 100,20 C152,20 190,60 184,108 C181,132 160,140 100,140 C42,140 20,134 18,112 Z" fill="none" stroke="${o}" stroke-width="${sw}" stroke-linejoin="round"/>
  ${spark}
</g>`;
}
function star4(cx, cy, r, fill) {
  return `<path d="M${cx},${cy - r} Q${cx},${cy} ${cx + r},${cy} Q${cx},${cy} ${cx},${cy + r} Q${cx},${cy} ${cx - r},${cy} Q${cx},${cy} ${cx},${cy - r} Z" fill="${fill}"/>`;
}

// ── 워드마크: 핑크 오프셋 + 자주 외곽 + 채움 (paint-order 없이 3겹 — Figma 붙여넣기 호환) ──
function wm(str, x, y, size, { fill = K.yellow, shadow = K.pink, halo = K.outline, anchor = 'start', ls = 0, rot = 0 } = {}) {
  const sw = Math.max(4, size * 0.12);
  const off = Math.max(3, size * 0.06);
  const t = (dx, dy, f, stroke) => `<text x="${x + dx}" y="${y + dy}" font-family="${FONT}" font-size="${size}" letter-spacing="${ls}" text-anchor="${anchor}" fill="${f}"${stroke ? ` stroke="${stroke}" stroke-width="${sw}" stroke-linejoin="round"` : ''}>${str}</text>`;
  const g = (shadow ? t(off, off, shadow, halo) : '') + t(0, 0, halo, halo) + t(0, 0, fill, null);
  return rot ? `<g transform="rotate(${rot} ${x} ${y})">${g}</g>` : g;
}
function svg(w, h, body, extra = '') {
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${w} ${h}" width="${w}" height="${h}">${extra}${body}</svg>`;
}

// ── 시안 5종 ──
const concepts = [
  {
    id: 'a', name: 'A. 모히칸 돌멩이', en: 'Mohawk Pebble',
    idea: '게임의 주인공인 회색 돌멩이에 핑크 모히칸만 얹었습니다. "평범한 돌이 락스타가 된다"는 줄거리를 캐릭터 하나로 말하는 마스코트형 로고.',
    good: ['캐릭터가 곧 로고라 앱 아이콘 · 프로필 · 스티커로 바로 확장', '기존 stage__pebble.png 화풍과 같아 게임 안에서 어색하지 않음'],
    risk: ['모히칸은 펑크 엔딩 느낌이 강해 다른 장르 엔딩과 겹칠 수 있음'],
    logo: () => svg(400, 400,
      pebble({ x: 70, y: 40, s: 1.3, hair: true, sparkle: true }) +
      wm('락스타', 200, 310, 100, { anchor: 'middle' }) +
      `<g transform="rotate(-4 200 352)"><rect x="128" y="326" width="144" height="52" rx="26" fill="${K.pink}" stroke="${K.outline}" stroke-width="6"/></g>` +
      wm('키우기', 200, 365, 34, { fill: K.white, shadow: null, anchor: 'middle', rot: -4 })),
    icon: () => svg(240, 240, pebble({ x: 12, y: 58, s: 1.08, hair: true })),
  },
  {
    id: 'b', name: 'B. 기타 피크', en: 'Guitar Pick',
    idea: '락의 상징인 기타 피크 안에 선글라스 낀 돌멩이를 넣었습니다. 피크와 돌멩이 둘 다 "손에 쥐는 작은 덩어리"라는 점을 이용한 엠블럼 + 가로 워드마크.',
    good: ['피크 실루엣은 작은 크기에서도 바로 "락"으로 읽힘', '엠블럼만 떼어 파비콘 · 굿즈 · 피크 실물 굿즈로 활용'],
    risk: ['기타 피크 로고는 음악 앱에서 흔한 편 — 돌멩이 얼굴로 차별화 필요'],
    logo: () => svg(640, 240,
      `<path d="M110,224 C80,192 22,122 22,72 C22,34 62,16 110,16 C158,16 198,34 198,72 C198,122 140,192 110,224 Z" fill="${K.yellow}" stroke="${K.outline}" stroke-width="8" stroke-linejoin="round"/>` +
      pebble({ x: 48, y: 46, s: 0.62, face: 'shades' }) +
      wm('락스타', 236, 128, 96) +
      wm('키우기', 240, 196, 48, { fill: K.white, shadow: null, ls: 6 }) +
      `<text x="420" y="190" font-family="${FONT}" font-size="15" fill="${K.pink}" letter-spacing="2">FROM PEBBLE</text><text x="420" y="208" font-family="${FONT}" font-size="15" fill="${K.pink}" letter-spacing="2">TO ROCKSTAR</text>`),
    icon: () => svg(240, 240,
      `<path d="M120,228 C90,196 32,126 32,76 C32,38 72,20 120,20 C168,20 208,38 208,76 C208,126 150,196 120,228 Z" fill="${K.yellow}" stroke="${K.outline}" stroke-width="9" stroke-linejoin="round"/>` +
      pebble({ x: 50, y: 54, s: 0.7, face: 'shades' })),
  },
  {
    id: 'c', name: 'C. 락 = 돌', en: 'Rock-Stone Pun',
    idea: '게임의 말장난(돌 = rock = 락)을 그대로 로고로. "락" 글자를 돌멩이 몸통에 새기고, 돌멩이가 눈만 빼꼼 내밀어 나머지 "스타 키우기"를 바라봅니다.',
    good: ['이름의 말장난이 한눈에 보이는 유일한 시안', '"락" 돌멩이만으로도 아이콘이 되고, 엔딩 이름(나락 · 극락 · 도시락)과도 연결'],
    risk: ['글자가 들어간 아이콘이라 24px 이하에서는 "락"이 뭉개질 수 있음'],
    logo: () => svg(640, 240,
      pebble({ x: 6, y: 20, s: 1.3, face: 'none' }) +
      `<circle cx="112" cy="94" r="7" fill="${K.outline}"/><circle cx="164" cy="94" r="7" fill="${K.outline}"/>` +
      `<text x="138" y="196" font-family="${FONT}" font-size="86" text-anchor="middle" fill="${K.outline}">락</text>` +
      wm('스타', 290, 140, 104) + wm('키우기', 296, 210, 50, { fill: K.white, shadow: null, ls: 4 }) +
      star4(520, 54, 22, K.yellow) + star4(560, 96, 11, K.cyan)),
    icon: () => svg(240, 240,
      pebble({ x: -6, y: 36, s: 1.26, face: 'none' }) +
      `<circle cx="104" cy="110" r="7" fill="${K.outline}"/><circle cx="152" cy="110" r="7" fill="${K.outline}"/>` +
      `<text x="128" y="200" font-family="${FONT}" font-size="80" text-anchor="middle" fill="${K.outline}">락</text>`),
  },
  {
    id: 'd', name: 'D. 진화 라인업', en: 'Evolution Line',
    idea: '돌멩이 → 자갈 → 짱돌로 커지며 마지막에 선글라스 · 모히칸을 얻는 진화 단계를 한 줄로. "키우기"라는 육성 게임의 재미를 보여주는 가로형 로고.',
    good: ['육성 · 진화라는 게임 장르가 가장 잘 드러남', '배너 · 로딩 화면 · 페스티벌 포스터 상단에 잘 맞음'],
    risk: ['가로로 길어서 정사각 아이콘으로는 마지막 돌멩이만 따로 써야 함'],
    logo: () => svg(680, 280,
      pebble({ x: 30, y: 116, s: 0.42 }) +
      `<path d="M134,150 l14,10 l-14,10" stroke="${K.pink}" stroke-width="6" fill="none" stroke-linecap="round" stroke-linejoin="round"/>` +
      pebble({ x: 162, y: 92, s: 0.6 }) +
      `<path d="M298,150 l14,10 l-14,10" stroke="${K.pink}" stroke-width="6" fill="none" stroke-linecap="round" stroke-linejoin="round"/>` +
      pebble({ x: 330, y: 44, s: 0.88, face: 'shades', hair: true, sparkle: true }) +
      wm('락스타 키우기', 340, 262, 72, { anchor: 'middle' })),
    icon: () => svg(240, 240, pebble({ x: 14, y: 62, s: 1.06, face: 'shades', hair: true, sparkle: true })),
  },
  {
    id: 'e', name: 'E. 공연 배지', en: 'Concert Badge',
    idea: '오래된 록 공연 배지 · 기타 케이스 스티커처럼 둥근 엠블럼. 테두리 문구와 리본 띠로 "사내 락 페스티벌" 분위기까지 담았습니다.',
    good: ['페스티벌 · 굿즈(스티커, 뱃지, 티셔츠)에 가장 잘 어울림', '정보가 많아 포스터 · 표지에서 존재감이 큼'],
    risk: ['요소가 많아 48px 이하 아이콘에서는 테두리 문구가 안 읽힘 — 작은 크기용 단순 버전 필요'],
    logo: () => { const id = 'ring' + (++uid); return svg(400, 400,
      `<defs><path id="${id}t" d="M54,200 A146,146 0 0 1 346,200"/><path id="${id}b" d="M42,200 A158,158 0 0 0 358,200"/></defs>` +
      `<circle cx="200" cy="200" r="182" fill="${K.panel}" stroke="${K.pink}" stroke-width="12"/>` +
      `<circle cx="200" cy="200" r="182" fill="none" stroke="${K.outline}" stroke-width="4"/>` +
      `<text font-family="${FONT}" font-size="22" letter-spacing="3" fill="${K.yellow}" text-anchor="middle"><textPath href="#${id}t" startOffset="50%">★ FROM PEBBLE TO ROCKSTAR ★</textPath></text>` +
      `<text font-family="${FONT}" font-size="18" letter-spacing="3" fill="${K.yellow}" text-anchor="middle"><textPath href="#${id}b" startOffset="50%">ROCK &amp; ROLL</textPath></text>` +
      `<circle cx="200" cy="200" r="122" fill="${K.plum}" stroke="${K.outline}" stroke-width="6"/>` +
      pebble({ x: 108, y: 120, s: 0.92, face: 'shades', sparkle: true }) +
      `<path d="M18,256 L382,256 L362,292 L382,328 L18,328 L38,292 Z" fill="${K.pink}" stroke="${K.outline}" stroke-width="7" stroke-linejoin="round"/>` +
      wm('락스타 키우기', 200, 310, 48, { fill: K.white, shadow: null, anchor: 'middle' })); },
    icon: () => svg(240, 240,
      `<circle cx="120" cy="120" r="110" fill="${K.plum}" stroke="${K.pink}" stroke-width="12"/><circle cx="120" cy="120" r="110" fill="none" stroke="${K.outline}" stroke-width="4"/>` +
      pebble({ x: 30, y: 62, s: 0.9, face: 'shades' })),
  },
];

// ── 파일 출력 ──
const FONT_IMPORT = `<style>@import url('https://fonts.googleapis.com/css2?family=Black+Han+Sans&amp;display=swap');</style>`;
for (const c of concepts) {
  fs.writeFileSync(path.join(OUT, `concept-${c.id}.svg`), c.logo().replace('>', '>' + FONT_IMPORT));
  fs.writeFileSync(path.join(OUT, `icon-${c.id}.svg`), c.icon().replace('>', '>' + FONT_IMPORT));
}

const sized = (s, w) => s.replace(/width="\d+" height="\d+"/, `width="${w}" style="max-width:100%;height:auto"`);
const iconAt = (s, px) => s.replace(/width="\d+" height="\d+"/, `width="${px}" height="${px}"`);
const card = (c) => `
<section class="card" id="${c.id}">
  <header><h2>${c.name}</h2><span>${c.en}</span></header>
  <div class="stage">
    <div class="bg dark">${sized(c.logo(), 440)}</div>
    <div class="bg light">${sized(c.logo(), 440)}</div>
  </div>
  <div class="row">
    <div class="sizes">
      <h3>아이콘 · 작은 크기 테스트</h3>
      <div class="ic dark">${iconAt(c.icon(), 96)}${iconAt(c.icon(), 56)}${iconAt(c.icon(), 32)}${iconAt(c.icon(), 20)}</div>
      <div class="ic light">${iconAt(c.icon(), 96)}${iconAt(c.icon(), 56)}${iconAt(c.icon(), 32)}${iconAt(c.icon(), 20)}</div>
      <p class="cap">96 · 56(라인업 썸네일) · 32 · 20px</p>
    </div>
    <div class="note">
      <p>${c.idea}</p>
      <h3>좋은 점</h3><ul>${c.good.map((g) => `<li>${g}</li>`).join('')}</ul>
      <h3>주의할 점</h3><ul class="risk">${c.risk.map((g) => `<li>${g}</li>`).join('')}</ul>
      <p class="file">concept-${c.id}.svg · icon-${c.id}.svg</p>
    </div>
  </div>
</section>`;

const html = `<!doctype html>
<html lang="ko"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1">
<title>락스타 키우기 로고 시안</title>
<link href="https://fonts.googleapis.com/css2?family=Black+Han+Sans&family=Noto+Sans+KR:wght@400;700;800&display=swap" rel="stylesheet">
<style>
:root{--bg:${K.bg};--panel:${K.panel};--line:${K.line};--text:${K.text};--muted:${K.muted};--pink:${K.pink};--yellow:${K.yellow}}
*{box-sizing:border-box}body{margin:0;background:var(--bg);color:var(--text);font-family:'Noto Sans KR',system-ui,sans-serif;line-height:1.6;word-break:keep-all}
main{max-width:1120px;margin:0 auto;padding:48px 20px 80px;display:flex;flex-direction:column;gap:28px}
.top h1{font-family:'Black Han Sans';font-weight:400;font-size:52px;line-height:1.1;margin:0;color:var(--yellow);text-shadow:4px 4px 0 var(--pink)}
.top p{color:var(--muted);margin:10px 0 0;max-width:760px}
.keys{display:flex;flex-wrap:wrap;gap:8px;margin-top:16px}.keys span{font-size:13px;font-weight:700;padding:6px 12px;border-radius:999px;background:var(--panel);border:1px solid var(--line);color:var(--muted)}
.keys i{display:inline-block;width:10px;height:10px;border-radius:50%;margin-right:6px;vertical-align:middle}
nav{display:flex;flex-wrap:wrap;gap:8px}nav a{color:var(--text);text-decoration:none;font-weight:700;font-size:14px;padding:8px 14px;border-radius:12px;background:var(--panel);border:1px solid var(--line)}
.card{background:var(--panel);border:1px solid var(--line);border-radius:24px;padding:24px;display:flex;flex-direction:column;gap:20px}
.card header{display:flex;align-items:baseline;gap:12px;flex-wrap:wrap}.card h2{font-family:'Black Han Sans';font-weight:400;font-size:32px;margin:0}.card header span{color:var(--pink);font-weight:800;letter-spacing:.12em;font-size:12px;text-transform:uppercase}
.stage{display:grid;grid-template-columns:1fr 1fr;gap:12px}
.bg{border-radius:16px;display:grid;place-items:center;padding:28px;min-height:300px}
.bg.dark{background:radial-gradient(120% 90% at 50% 0%,#2a1638 0%,${K.bg} 70%);border:1px solid var(--line)}.bg.light{background:${K.light}}
.row{display:grid;grid-template-columns:minmax(0,1fr) minmax(0,1.2fr);gap:20px}
.ic{display:flex;align-items:flex-end;gap:18px;padding:16px;border-radius:14px;margin-top:8px}.ic.dark{background:var(--bg);border:1px solid var(--line)}.ic.light{background:${K.light}}
h3{font-size:13px;letter-spacing:.08em;color:var(--muted);margin:0 0 4px;font-weight:800}
.note p{margin:0 0 14px;font-size:15px}.note ul{margin:4px 0 14px;padding-left:18px;font-size:14px}.note li{margin:2px 0}.risk li::marker{color:var(--pink)}
.cap,.file{font-size:12px;color:var(--muted);margin:8px 0 0}.file{font-family:ui-monospace,monospace}
.next{background:var(--panel);border:1px dashed var(--pink);border-radius:20px;padding:20px 24px}.next h2{font-family:'Black Han Sans';font-weight:400;margin:0 0 8px;font-size:24px}.next ol{margin:0;padding-left:20px;color:var(--muted)}
@media (max-width:760px){.stage,.row{grid-template-columns:1fr}.top h1{font-size:38px}}
</style></head><body><main>
<section class="top">
  <h1>락스타 키우기 · 로고 시안</h1>
  <p>게임 화풍(회색 돔 돌멩이 · 굵은 자주 외곽선 #2B2233 · 핑크 · 옐로)과 게임 타이틀 서체 Black Han Sans를 기준으로 방향이 다른 시안 5개를 만들었습니다. 각 시안은 어두운 무대 · 밝은 종이 배경, 그리고 56px 라인업 썸네일 크기까지 확인할 수 있습니다.</p>
  <div class="keys"><span><i style="background:${K.pink}"></i>Stage Pink #FF3D7F</span><span><i style="background:${K.yellow}"></i>Spotlight Yellow #FFD400</span><span><i style="background:${K.cyan}"></i>Laser Cyan #37E0FF</span><span><i style="background:${K.stone}"></i>Pebble #A29EAA</span><span><i style="background:${K.outline};border:1px solid #555"></i>Outline #2B2233</span><span>서체 Black Han Sans</span></div>
</section>
<nav>${concepts.map((c) => `<a href="#${c.id}">${c.name}</a>`).join('')}</nav>
${concepts.map(card).join('\n')}
<section class="next"><h2>다음 단계</h2><ol>
<li>마음에 드는 방향 1–2개를 골라 주세요 (섞어도 좋아요 — 예: C의 "락" 돌멩이 + E의 리본).</li>
<li>고른 방향으로 글자 다듬기 · 외곽선 굵기 · 단색 버전 · 최소 크기 규칙을 정리합니다.</li>
<li>확정되면 SVG를 Figma에 붙여넣기 한 번으로 올리고, 그 로고로 웹 · 문서 디자인 시스템을 다시 만듭니다.</li>
</ol></section>
</main></body></html>`;
fs.writeFileSync(path.join(OUT, 'concepts.html'), html);
console.log('ok', concepts.length, 'concepts →', OUT);
