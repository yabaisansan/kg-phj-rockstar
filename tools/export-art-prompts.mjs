// data/art-assets.json → docs/art-prompts_v3.md (복사용 프롬프트) + docs/art-assets_v3.csv (작업 체크리스트)
// 엔딩 20개·오디션 의상 5개가 모두 이미지와 연결됐는지도 확인한다.
// 실행: node tools/export-art-prompts.mjs
import { readFileSync, writeFileSync } from 'node:fs';

const VER = 'v3';
const load = (f) => JSON.parse(readFileSync(new URL(`../data/${f}`, import.meta.url)));
const A = load('art-assets.json');
const E = load('endings.json');
const C = load('config.json');
const endings = [...E.genreEndings, ...E.specialEndings];

// 검증
const errors = [];
const ids = new Set([...A.stages, ...A.boulderAccessories, ...A.endings].map((x) => x.id));
for (const e of endings) if (!ids.has(e.art)) errors.push(`엔딩 ${e.id}: art ${e.art} 없음`);
for (const s of C.stages) if (s.art && !ids.has(s.art)) errors.push(`단계 ${s.id}: art ${s.art} 없음`);
for (const [outfit, id] of Object.entries(C.boulderArt)) if (!outfit.startsWith('_') && !ids.has(id)) errors.push(`의상 ${outfit}: ${id} 없음`);
if (errors.length) {
  console.error('❌ ' + errors.join('\n❌ '));
  process.exit(1);
}

const file = (id) => `${id.replace('.', '__')}.png`;
const S = A.status;
const endingPrompt = (x) => `${A.style} ${A.endingRules.prompt} Character: ${x.character}. Background: ${x.background}. ${A.rules}`;
const stagePrompt = (x) => `${A.style} ${x.prompt} ${A.stageRules.prompt} ${A.rules}`;
const accPrompt = (x) => `${A.editPrefix} ${x.accessory}. Same art style, thick dark plum outline. ${A.stageRules.prompt} ${A.rules}`;
const count = (arr) => Object.fromEntries(Object.keys(S).map((k) => [k, arr.filter((x) => x.status === k).length]));

// ---------- Markdown ----------
const md = [];
md.push('# 락스타 키우기 · 이미지 프롬프트 모음 (v3)', '');
md.push('`data/art-assets.json`에서 자동 생성한 문서예요. 수정은 JSON에서 하고 `node tools/export-art-prompts.mjs`로 다시 만들어요.', '');
md.push('| 구분 | 형식 | 수량 |', '|---|---|---|');
md.push(`| 엔딩 일러스트 | ${A.endingRules.canvas} | ${A.endings.length} |`);
md.push(`| 진화 단계 캐릭터 | ${A.stageRules.canvas} | ${A.stages.length} |`);
md.push(`| 짱돌 + 액세서리 | 투명 배경, 짱돌 이미지를 편집해서 | ${A.boulderAccessories.length} |`, '');

md.push('## 1. 엔딩 일러스트 (20)', '');
md.push('> 상태가 "API 생성"인 장르 엔딩 11개는 게임이 플레이어 선택에 따라 생성해요. 아래 프롬프트는 참고용이에요.', '');
md.push(`- ${A.endingRules.size}`, '- 배경까지 한 장에 그려요. 따로 분리하지 않아요.', '');
md.push('| # | 엔딩 | 파일명 | 상태 | 메모 |', '|---|---|---|---|---|');
A.endings.forEach((x, i) => md.push(`| ${i + 1} | ${x.ko} | \`${file(x.id)}\` | ${S[x.status]} | ${x.note || ''} |`));
md.push('');
A.endings.forEach((x, i) => {
  md.push(`### 1-${i + 1}. ${x.ko} · ${S[x.status]}`, '', '```text', endingPrompt(x), '```', '');
});

md.push('## 2. 진화 단계 캐릭터 (3)', '');
md.push('플레이 화면에 나오는 캐릭터예요. 투명 배경이고, 돌 크기·위치는 기본 돌과 같아야 해요.', '');
md.push('| 단계 | 파일명 | 상태 | 메모 |', '|---|---|---|---|');
A.stages.forEach((x) => md.push(`| ${x.ko} | \`${file(x.id)}\` | ${S[x.status]} | ${x.note || ''} |`));
md.push('');
A.stages.forEach((x) => md.push(`### ${x.ko}`, '', '```text', stagePrompt(x), '```', ''));

md.push('## 3. 짱돌 + 액세서리 (5)', '');
md.push('2막 오디션에서 고른 의상에 따라 짱돌에 **작은 액세서리 하나**가 붙어요. 자갈의 반다나 정도 크기예요.', '');
md.push('**만드는 법:** `stage__boulder.png`(짱돌)를 입력 이미지로 넣고 아래 프롬프트로 **편집**해요. 새로 생성하지 않아요.', '');
md.push('| 오디션 선택 | 파일명 | 액세서리 | 상태 |', '|---|---|---|---|');
const outfitText = Object.fromEntries(
  load('chapters.json').acts.flatMap((a) => a.beats.flatMap((b) => b.scenes.flatMap((s) => s.options))).filter((o) => o.outfit).map((o) => [o.outfit, o.text])
);
A.boulderAccessories.forEach((x) => md.push(`| ${outfitText[x.outfit] || x.outfit} | \`${file(x.id)}\` | ${x.ko.split('+ ')[1]} | ${S[x.status]} |`));
md.push('');
A.boulderAccessories.forEach((x) => md.push(`### ${x.ko}`, '', '```text', accPrompt(x), '```', ''));

writeFileSync(new URL(`../docs/art-prompts_${VER}.md`, import.meta.url), md.join('\n'));

// ---------- CSV ----------
const cell = (v) => `"${String(v ?? '').replace(/"/g, '""')}"`;
const rows = [['no', 'kind', 'id', 'file_name', 'name_ko', 'input_image', 'status', 'note', 'prompt']];
let n = 0;
for (const x of A.endings) rows.push([++n, '엔딩 일러스트', x.id, file(x.id), x.ko, '', S[x.status], x.note, endingPrompt(x)]);
for (const x of A.stages) rows.push([++n, '진화 단계', x.id, file(x.id), x.ko, '', S[x.status], x.note, stagePrompt(x)]);
for (const x of A.boulderAccessories) rows.push([++n, '짱돌 액세서리', x.id, file(x.id), x.ko, 'stage__boulder.png', S[x.status], '', accPrompt(x)]);
writeFileSync(new URL(`../docs/art-assets_${VER}.csv`, import.meta.url), '﻿' + rows.map((r) => r.map(cell).join(',')).join('\n'));

// ---------- 나노 바나나(Flow)용 엔딩 프롬프트 ----------
const NB = A.nanoBanana;
const isPebble = (x) => x.character.startsWith('the gray pebble character');
const ref = (x) => (isPebble(x) ? '`stage__pebble.png` + 화풍 기준 시안' : '화풍 기준 시안');
const code = (t) => ['```text', t, '```', ''];
const nb = [];
const nbBlock = (x, i) => nb.push(`### ${i}. ${x.ko}`, '', `참고 이미지: ${ref(x)}`, '', ...code(`Character: ${x.character}. Background: ${x.background}.`));
nb.push('# 엔딩 일러스트 · 나노 바나나(Flow)용 프롬프트 (v3)', '');
nb.push('`data/art-assets.json`에서 자동 생성한 문서예요. `node tools/export-art-prompts.mjs`로 다시 만들어요.', '');
nb.push('**쓰는 법**', '');
nb.push('1. 비율은 화면에서 **1:1(정사각형)**로 골라요.');
nb.push('2. **참고 이미지를 같이 넣어요.** 돌멩이 엔딩은 `assets/art/stage__pebble.png` + 화풍 기준이 될 완성 시안 1장(예: 극락). 락스타·락스·도시락은 화풍 기준 시안만.');
nb.push('3. 프롬프트 = **공통 프롬프트 + 엔딩별 프롬프트**. 공통을 먼저 붙여 넣고, 한 칸 띄운 뒤 엔딩별 코드박스를 이어 붙여요.');
nb.push('4. 글자가 생기면 "시안 고치기"로 한 번 더 편집해요. 결과는 `assets/raw/`에 넣고 어떤 엔딩인지 알려주세요.', '');
nb.push('> 장르 엔딩 11개는 게임이 OpenAI API로 조합 생성해요 (`data/illustration.json`). 여기는 **고정 그림을 쓰는 개그 엔딩 9개**만 있어요.', '');
nb.push('## 공통 프롬프트 (모든 엔딩 앞에)', '', ...code(`${NB.common} ${A.style}`));
const need = A.endings.filter((x) => x.status === 'needed');
const drafts = A.endings.filter((x) => x.status === 'draft' || x.status === 'ready');
nb.push(`## 1. 새로 만들 엔딩 (${need.length})`, '');
need.forEach((x, i) => nbBlock(x, i + 1));
nb.push('## 2. 시안 고치기', '');
nb.push('고칠 시안을 넣고 **편집**으로 요청해요. 새로 생성하지 않아요. **편집 공통 + 고칠 내용**을 이어 붙여요.', '');
nb.push('### 편집 공통', '', ...code(NB.fixCommon));
drafts.filter((x) => x.fix).forEach((x) => nb.push(`### ${x.ko} · ${x.note}`, '', ...code(x.fix)));
nb.push('### 화풍 통일 (이것만 단독으로 써요)', '', '참고 이미지: ① 고칠 시안 ② 기준이 될 시안 (넣는 순서 중요)', '', ...code(NB.restyle));
nb.push(`## 3. 시안 다시 뽑을 때 (${drafts.length})`, '');
nb.push('시안이 이미 있는 엔딩이에요. 처음부터 다시 만들고 싶을 때만 공통 프롬프트와 이어 붙여 써요.', '');
drafts.forEach((x, i) => nbBlock(x, i + 1));
writeFileSync(new URL(`../docs/ending-prompts-nanobanana_${VER}.md`, import.meta.url), nb.join('\n'));

const show = (label, arr) => {
  const c = count(arr);
  console.log(`✅ ${label} ${arr.length} (완료 ${c.ready}, 시안 ${c.draft}, 필요 ${c.needed}${c.api ? `, API 생성 ${c.api}` : ''})`);
};
show('엔딩 일러스트', A.endings);
show('진화 단계', A.stages);
show('짱돌 액세서리', A.boulderAccessories);
console.log(`→ docs/art-prompts_${VER}.md, docs/art-assets_${VER}.csv, docs/ending-prompts-nanobanana_${VER}.md`);
