# 락스타 키우기 (프로토타입)

어딘가에서 굴러들어온 돌멩이를 세기의 락스타로 키우는 모바일 우선 웹 게임.

## 실행

```bash
npm start
```

- 브라우저에서 http://localhost:5180 접속 (Node 18 이상, 설치할 패키지 없음)
- 같은 와이파이의 휴대폰에서 보려면 `npm run dev` (접속 주소가 터미널에 나옴)
- 엔딩 일러스트 생성을 켜려면 `.env.example`을 `.env`로 복사하고 `OPENAI_API_KEY=` 뒤에 키를 넣은 뒤 서버를 다시 켜기 (키가 없으면 기본 캐릭터로 대체)
- 로컬에서는 페스티벌·사용량을 `.data/kv.json`, 생성 그림을 `assets/gen/`에 저장
- **배포는 Vercel + Upstash Redis + Vercel Blob: [docs/deploy.md](docs/deploy.md)**
- `?debug`를 붙이면 미니게임 등급과 주사위 눈을 골라서 진행할 수 있고, 엔딩 도감이 전부 공개됨

## 게임 흐름

1막(선택 3) → 🎛️ 사운드체크 → 자갈 진화 → 🎲 운명의 주사위 → 2막(선택 3) → 짱돌 진화 → 🎲 무대 직전 주사위 → 마지막 곡 선택 → 🎸 데뷔 무대 리듬게임 → 최종 진화

## 엔딩 일러스트 생성 API (마이크로서비스)

장르 엔딩 11개는 플레이어 선택을 조합해서 OpenAI 이미지 편집으로 최종 일러스트를 만든다. 개그 엔딩 9개는 고정 그림.

```
게임 ──{ genre, outfit, effect }──▶ POST /api/illustration (server/illustration.mjs)
                                     id 검증 → 캐시 확인(assets/gen/) → 기본 돌멩이 이미지 편집 → 저장
```

| 슬롯 | 결정하는 것 | 개수 |
|---|---|---|
| genre | 장르 엔딩 → 헤어, 소품, 배경, **그림체(render)** | 11 |
| outfit | 2막 오디션 의상 (없으면 none) | 6 |
| effect | 가장 높은 스탯 → 무대 효과 | 3 |

- 장르마다 그림체가 다르다 (펑크 = 흑·적·백 스텐실 포스터, 프로그 = 사이키델릭 유화 등). 실존 밴드·앨범 이름은 프롬프트에 쓰지 않고 특징만 묘사
- 프롬프트 문구를 고치면 `promptVersion`을 올린다 (캐시 파일 이름에 들어가서 새로 생성됨)
- 클라이언트는 id만 보낸다. 프롬프트는 서버가 `data/illustration.json`으로 만든다 (자유 입력 없음)
- 같은 조합은 한 번만 생성 → 최대 198장. gpt-image-1-mini 중간 품질 기준 전부 생성해도 약 $2~3
- 한도: 하루 전체 100장(한국 시간 자정 초기화, `ILLUSTRATION_DAILY_LIMIT`로 변경), IP 제한 없음(`perIpPerDay: null`, 숫자로 바꾸면 적용). 새로 생성할 때만 셈. 사용량은 `assets/gen/_usage.json`
- 키 없음, 한도 초과, 실패 → `assets/art/ending__<id>.png` 고정 그림, 그것도 없으면 SVG
- 화풍 기준 그림: raw에 넣고 manifest id `style.ref`로 등록 → `assets/art/style__ref.png`. 이 파일이 있으면 두 번째 참고 이미지로 같이 보낸다
- `.env`와 `_`로 시작하는 파일은 정적 서버가 내보내지 않는다

## 폴더

| 경로 | 내용 |
|---|---|
| `data/config.json` | 스탯, 플래그, 리듬 등급별 배율, 게임 흐름 |
| `data/chapters.json` | 챕터·장면·선택지, 엉뚱한 선택지 풀, 데뷔 무대 |
| `data/endings.json` | 엔딩 20개 판정 규칙, 스킨 파츠, 앨범아트 프롬프트 |
| `data/festival.json` | 티켓 파워, 응원 제한, 포스터 단 |
| `data/illustration.json` | 엔딩 일러스트 생성: 모델, 조합 슬롯 문구, 한도 |
| `server/` | API 코드: 일러스트 생성, 페스티벌, 저장소(로컬 파일 / Redis·Blob) |
| `api/*.js` | Vercel 함수 입구 (`server/routes.mjs` 호출) |
| `tools/serve.mjs` | 로컬 서버: 게임 파일만 공개 + 같은 API |
| `engine/festival-rules.mjs` | 티켓 파워·닉네임·라인업 규칙 (화면과 서버 공통) |
| `engine/judge.mjs` | 판정 엔진 (게임과 시뮬레이션이 같이 씀) |
| `src/` | 화면, SVG 플레이스홀더 아트, 미니게임(사운드체크·리듬), 페스티벌 목업 |
| `DESIGN-dell-1996.md` | UI 디자인 언어 (검은 프레임, 리본 카드, 노란 스티커). `src/styles.css`가 이 문서를 따름 |
| `tools/simulate.mjs` | 엔딩 도달 가능성과 분포 확인: `node tools/simulate.mjs` |
| `data/art-assets.json` | **실제 아트 목록 v3** (엔딩 완성 일러스트 20 + 진화 단계 3 + 짱돌 액세서리 5, 프롬프트) |
| `tools/export-art-prompts.mjs` | 아트 목록 → `docs/art-prompts_v3.md`, `docs/art-assets_v3.csv`, `docs/ending-prompts-nanobanana_v3.md` 생성 |
| `tools/normalize-art.py` | `assets/raw/` 이미지 → `assets/art/` 1024 규격 PNG + 게임용 WebP + `docs/art-check_v3.png` 확인 시트 |
| `docs/asset-brief_v3.md` | 에셋 디자인 브리프 v3 (다른 AI·디자이너 전달용). 이전 버전은 `docs/archive/` |
| `data/art-parts.json` | SVG 플레이스홀더용 파츠 정의 (v1 파츠 방식, 문서는 `docs/archive/`) |
| `docs/art-guide.png` | 1024×1024 돌 위치 정렬 가이드 |

## 아직 목업인 부분

- **페스티벌**: 서버에 저장해 모두가 같은 라인업을 봄 (`/api/festival`). 로그인이 없어서 기기 id·IP로 하루 횟수를 제한
- **텍스트 생성**: 밴드·앨범 이름은 `src/names.js` 풀 사용. 앨범 카드 이미지는 아직 SVG 합성
- **아트**: 진행 화면(돌멩이·자갈·짱돌+액세서리 5종, 짱돌 기타 색은 빨강·노랑·파랑 중 판마다 랜덤), 개그 엔딩 9장은 `assets/art/` 실제 그림. 도감 썸네일은 개그 = 고정 그림, 장르 = 이 기기에서 받은 생성 그림(없으면 SVG). 앨범 카드만 아직 SVG 합성
