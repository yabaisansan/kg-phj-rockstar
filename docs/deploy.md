# 락스타 키우기 · 배포 가이드 (Vercel)

스몰토크에서 살아남기와 같은 방식이에요: **GitHub에 push → Vercel 자동 배포**, 데이터는 **Upstash Redis**.

## 1. 구조

| 부분 | 로컬 (`npm start`) | 배포 (Vercel) |
|---|---|---|
| 게임 화면 (`index.html`, `src/`, `data/`, `engine/`, `assets/art/`) | `tools/serve.mjs`가 내보냄 | Vercel이 바로 내보냄 |
| API (`/api/illustration`, `/api/festival`, `/api/healthz`) | `tools/serve.mjs` → `server/` | `api/*.js` 함수 → `server/` (같은 코드) |
| 페스티벌 출연·응원, 하루 횟수 | `.data/kv.json` | **Upstash Redis** (키 앞에 `rockstar:`) |
| 생성 일러스트 | `assets/gen/` | **Vercel Blob** |

- 저장소는 환경 변수로 자동 선택돼요. Redis 변수가 있으면 Redis, Blob 변수(`BLOB_STORE_ID` 또는 `BLOB_READ_WRITE_TOKEN`)가 있으면 Blob, 없으면 로컬 파일.
- 페스티벌 라인업은 이제 **모두가 같은 목록**을 봐요.

## 2. 처음 한 번 설정

계정 작업이라 직접 해주셔야 해요.

1. **GitHub 저장소 만들기.** 저장소 루트 = 이 `rockstar/` 폴더. 처음 올리는 작업(git init, 커밋, push)은 말씀해 주시면 도와드릴게요.
2. **Vercel 프로젝트 만들기.** Add New → Project → 그 저장소 선택.
   - Framework Preset: **Other**
   - Build Command, Output Directory: 비워 둠 (기본값)
3. **Storage 연결.** 프로젝트 → Storage.
   - **Upstash Redis:** 스몰토크에서 쓰는 `kg-phj-chatbot-redis`를 이 프로젝트에도 연결해도 돼요. 모든 키 앞에 `rockstar:`가 붙어서 섞이지 않아요. 연결하면 `KV_REST_API_URL`, `KV_REST_API_TOKEN`이 자동으로 들어가요.
   - **Blob:** 새 Blob 저장소를 만들고 연결해요. **접근 방식은 Public**으로 만들어야 해요(그림을 화면에 바로 보여주기 때문). 연결하면 `BLOB_STORE_ID`(또는 예전 방식 `BLOB_READ_WRITE_TOKEN`)가 자동으로 들어가요. 연결 창의 Prefix는 기본값 `BLOB` 그대로 두세요. **연결 대상 프로젝트가 `kg-phj-rockstar`인지 꼭 확인하세요.**
4. **환경 변수.** 프로젝트 → Settings → Environment Variables
   - `OPENAI_API_KEY`: 회사 키 (필수)
   - `ILLUSTRATION_DAILY_LIMIT`: 하루 새 생성 한도 (선택, 기본 100)
5. 환경 변수를 넣은 뒤 **Redeploy** 해야 반영돼요.

## 3. 배포에 올라가는 것

`.vercelignore`가 작업 파일을 뺍니다. **여기서 빠지지 않은 파일은 누구나 주소로 열 수 있어요.**

| 올라감 | 빠짐 |
|---|---|
| `index.html`, `src/`, `engine/`, `data/`, `api/`, `server/`, `tools/serve.mjs` | `.env`, `.data/`, `docs/`, `brand/`, `DESIGN-*.md` |
| `assets/art/*.webp`, `stage__pebble.png`, `style__ref.png` | `assets/raw/`, `assets/character/`, `assets/gen/`, 나머지 PNG |

- `.env`는 `.gitignore`에도 들어 있어서 GitHub에 올라가지 않아요. 키는 Vercel 환경 변수에만 둬요.
- 그림을 바꾸면 `python3 tools/normalize-art.py`로 WebP를 다시 만든 뒤 push해요.

## 4. 배포 후 확인

1. `https://<주소>/api/healthz` → `{"ok":true,"key":true,"storage":"redis","images":"blob",...}`
   - `key: false` → `OPENAI_API_KEY`가 안 들어감
   - `storage: "file"` → Redis가 연결 안 됨 (페스티벌이 공유되지 않아요)
   - `images: "file"` → Blob이 연결 안 됨 (생성 그림을 저장하지 못해요)
2. `https://<주소>/.env`, `/docs/deploy.md` → 404
3. 폰 2대로 확인: 한 폰에서 출연 신청 → 다른 폰의 페스티벌 화면에 보이는지, 응원이 반영되는지
4. 장르 엔딩에서 노란 로딩 카드 → 15초쯤 뒤 일러스트

## 5. 비용과 한도

- 모델 `gpt-image-1-mini`, 중간 품질, 1024 정사각형, WebP. 실측 장당 약 13초, 약 $0.01.
- 같은 조합(장르 × 의상 × 무대 효과, 최대 198개)은 한 번만 생성하고 Blob에 저장해요. 다 만들어도 약 $3이에요.
- 하루 새 생성 100장(한국 시간 자정 초기화)이 넘으면 그날은 기본 캐릭터로 대체돼요. 이미 만든 조합은 계속 나와요.
- 서버가 여러 대로 늘어나도 같은 조합을 동시에 두 번 만들지 않아요(Redis 잠금).
- Vercel 함수 최대 실행 시간은 120초로 잡았어요(`vercel.json`). 생성 대기 한도는 90초예요.
- Upstash 무료: 월 50만 명령. 스몰토크와 같이 쓰면 합산돼요. 페스티벌 화면 1번 열 때 약 3명령, 출연 신청 약 8명령, 응원 약 5명령이에요.

## 6. 운영 메모

- **출연 기록 지우기:** Upstash 콘솔에서 `rockstar:fest:*` 키를 지우면 라인업이 비어요. 스몰토크 키는 건드리지 마세요.
- **`?debug` 주소는 누구나 열 수 있어요.** 미니게임 결과와 주사위를 고를 수 있고, 도감에서 생성 테스트도 돼요. 생성은 하루 한도 안에서만 돼요.
- 로그인이 없어서 응원·신청 횟수 제한은 기기 id와 IP 기준이에요. 브라우저 데이터를 지우면 다시 응원할 수 있어요. 응원 점수 상한(30)으로 영향을 제한해요.
- 닉네임은 이미지 프롬프트에 쓰지 않아요. 비속어 목록은 `engine/festival-rules.mjs`에 있어요.

## 7. Firebase Hosting (두 번째 주소)

**주소: https://kg-phj-deploy.web.app** (Firebase 프로젝트 `kg-phj-deploy`)

- Firebase에는 **게임 화면만** 올려요. 일러스트 생성·페스티벌 API는 Vercel(`kg-phj-rockstar.vercel.app`)이 처리해요. 그래서 두 주소의 라인업과 생성 그림은 같아요.
  - `src/api.js`가 Firebase 주소에서 열렸을 때만 Vercel API를 불러요.
  - Vercel API는 Firebase 주소(`kg-phj-deploy.web.app`, `.firebaseapp.com`)에서 오는 요청만 추가로 허용해요(`server/routes.mjs`의 CORS).
- Firebase에서 API까지 돌리려면 Cloud Functions가 필요한데, 유료(Blaze) 요금제와 추가 권한이 있어야 해요. 지금 키는 Hosting 배포 권한만 있어요.

**다시 배포하기**

```bash
npm run build:firebase
```

```bash
GOOGLE_APPLICATION_CREDENTIALS="$PWD/secret-key/<키 파일>.json" npx -y firebase-tools deploy --only hosting --project kg-phj-deploy --non-interactive
```

- `build:firebase`는 허용 목록(index.html, src, engine, data, 게임용 그림)만 `firebase-public/`에 모아요. `secret-key/`, `.env`, 문서는 들어가지 않아요.
- **`secret-key/`의 비공개 키는 `.gitignore`, `.vercelignore`에 들어 있어요.** GitHub에 올리거나 다른 사람에게 보내지 마세요. 유출되면 Firebase 콘솔 → 프로젝트 설정 → 서비스 계정에서 키를 삭제하고 새로 만들어요.
