// data/art-parts.json → docs/archive/art-parts_v1.md (표) + docs/archive/art-parts_v1.csv (이미지 AI 일괄 입력용)
// endings.json에서 쓰는 파츠가 빠짐없이 정의됐는지도 확인한다.
// 실행: node tools/export-art-sheet.mjs
import { readFileSync, writeFileSync, mkdirSync } from 'node:fs';

const load = (f) => JSON.parse(readFileSync(new URL(`../data/${f}`, import.meta.url)));
const art = load('art-parts.json');
const endings = load('endings.json');

// 파츠별 사용 엔딩
const usedBy = {};
for (const e of [...endings.specialEndings, ...endings.genreEndings]) {
  for (const p of Object.values(e.skin)) (usedBy[p] ??= []).push(e.name);
}
for (const b of endings.bonusParts) (usedBy[b.part] ??= []).push(`보너스(${b.label})`);

const defined = new Set(art.parts.map((p) => p.id));
const missing = Object.keys(usedBy).filter((id) => !defined.has(id));
if (missing.length) {
  console.error('❌ art-parts.json에 없는 파츠:', missing.join(', '));
  process.exit(1);
}

const layerOf = Object.fromEntries(art.layers.map((l) => [l.id, l]));
const fileName = (id) => `${id.replace('.', '__')}.png`;
const fullPrompt = (p) => {
  if (!p.prompt) return '';
  const l = layerOf[p.layer];
  const ref = ['outfit', 'face', 'head', 'prop'].includes(p.layer) || (p.layer === 'stone' && p.id !== 'stone.default') ? ' Use the attached reference pebble image for size and position; do not redraw the pebble itself.' : '';
  const bg = l.background === '투명' ? ' Transparent background.' : '';
  const style = p.layer === 'human' ? '' : `${art.stylePrompt} `;
  return `${style}Part: ${p.prompt}. ${l.placement}${ref}${bg}`;
};

// CSV
const csvCell = (v) => `"${String(v ?? '').replace(/"/g, '""')}"`;
const header = ['no', 'id', 'layer', 'layer_ko', 'file_name', 'background', 'description_ko', 'used_by', 'prompt_part', 'prompt_full', 'note', 'needs_image'];
const rows = art.parts.map((p, i) => [
  i + 1, p.id, p.layer, layerOf[p.layer].label, p.codeOnly ? '' : fileName(p.id), layerOf[p.layer].background,
  p.ko, (usedBy[p.id] || ['진행 중 모습/신규']).join(', '), p.prompt, fullPrompt(p), p.note || '', p.codeOnly ? 'N' : 'Y',
]);
mkdirSync(new URL('../docs/', import.meta.url), { recursive: true });
writeFileSync(new URL('../docs/archive/art-parts_v1.csv', import.meta.url), '﻿' + [header, ...rows].map((r) => r.map(csvCell).join(',')).join('\n') + '\n');

// Markdown
const md = [];
const needImg = art.parts.filter((p) => !p.codeOnly);
md.push('# 락스타 키우기 · 아트 파츠 목록', '');
md.push(`> 자동 생성 문서입니다. 수정은 \`data/art-parts.json\`에서 하고 \`node tools/export-art-sheet.mjs\`로 다시 만드세요.`, '');
md.push('## 1. 요약', '');
md.push('| 레이어 | 그리는 순서 | 배경 | 전체 | 이미지 필요 |', '|---|---|---|---|---|');
for (const l of art.layers) {
  const ps = art.parts.filter((p) => p.layer === l.id);
  md.push(`| ${l.label} (\`${l.id}\`) | ${l.order} | ${l.background} | ${ps.length} | ${ps.filter((p) => !p.codeOnly).length} |`);
}
md.push(`| **합계** | | | **${art.parts.length}** | **${needImg.length}** |`, '');
md.push('- 그리는 순서: 숫자가 작을수록 아래에 깔림. 이펙트는 표의 비고에 "캐릭터 뒤"라고 적힌 것만 2번, 나머지는 8번(맨 위).');
md.push('- `face.default`는 프로토타입에서 코드로 그리던 기본 얼굴이라 새로 추가했어요.');
md.push('- `prop_variant.gold`, `effect.mono_filter`는 코드 필터로 처리해서 이미지가 필요 없어요.', '');

md.push('## 2. 공통 규격', '');
md.push(`- 캔버스: **${art.canvas.size}×${art.canvas.size} ${art.canvas.format}**, 모든 파츠 동일 좌표`);
md.push(`- 파일명: \`레이어__이름.png\` (예: \`head__mohawk.png\`)`);
md.push('- 정렬 가이드: `docs/art-guide.svg` (돌 위치와 영역 표시)', '');
md.push('| 영역 | 위치 (1024 캔버스 기준) | 메모 |', '|---|---|---|');
for (const a of art.anchors) md.push(`| ${a.area} | ${a.box} | ${a.note} |`);
md.push('');

md.push('## 3. 이미지 AI에 넣을 프롬프트', '');
md.push('완성 프롬프트는 **CSV의 `prompt_full` 열**에 파츠마다 들어 있어요. 그대로 복사해서 쓰면 돼요.');
md.push('구성: `공통 스타일` + `Part: 파츠 설명` + `레이어별 위치` + `참고 이미지 안내` + `투명 배경`', '');
md.push('**공통 스타일** (인간 락스타만 제외)', '');
md.push('```text', art.stylePrompt, '```', '');
md.push('**레이어별 위치 문구**', '');
md.push('| 레이어 | 위치 문구 |', '|---|---|');
for (const l of art.layers) md.push(`| ${l.label} | ${l.placement} |`);
md.push('');
md.push('**추천 작업 순서**', '');
md.push('1. `stone.default`를 먼저 만들어 화풍을 확정해요.');
md.push('2. 이후 파츠는 그 이미지를 참고 이미지로 함께 넣고 "이 돌에 맞춰 이 파츠만" 그리게 해요.');
md.push('3. 투명 배경이 필요한 파츠는 이미지 API의 투명 배경 옵션을 켜요.');
md.push('4. 결과물을 가이드 위에 겹쳐 위치가 맞는지 확인해요.', '');

md.push('## 4. 파츠 목록', '');
let no = 0;
for (const l of art.layers) {
  const ps = art.parts.filter((p) => p.layer === l.id);
  md.push(`### ${l.label} · ${ps.length}개 (배경 ${l.background})`, '');
  md.push('| # | 파츠 ID | 파일명 | 설명 | 사용 엔딩 | 영어 프롬프트 (파츠 부분) | 비고 |', '|---|---|---|---|---|---|---|');
  for (const p of ps) {
    no++;
    const esc = (s) => String(s || '').replace(/\|/g, '\\|');
    md.push(`| ${no} | \`${p.id}\` | ${p.codeOnly ? '—' : `\`${fileName(p.id)}\``} | ${esc(p.ko)} | ${esc((usedBy[p.id] || ['진행 중 모습/신규']).join(', '))} | ${p.codeOnly ? '— (코드 처리)' : esc(p.prompt)} | ${esc(p.note)} |`);
  }
  md.push('');
}
writeFileSync(new URL('../docs/archive/art-parts_v1.md', import.meta.url), md.join('\n'));
console.log(`✅ ${art.parts.length}개 파츠 (이미지 필요 ${needImg.length}개) → docs/archive/art-parts_v1.md, docs/archive/art-parts_v1.csv`);
