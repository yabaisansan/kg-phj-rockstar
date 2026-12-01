// Firebase Hosting용 파일 모음 만들기 → firebase-public/
// 게임 화면에 필요한 파일만 "허용 목록"으로 복사한다 (secret-key, .env, 문서, 원본 그림은 절대 안 들어감).
// API(일러스트 생성·페스티벌)는 Vercel에서 처리하고, 화면이 src/api.js로 그쪽을 부른다.
// 실행: node tools/build-firebase.mjs  → 배포: docs/deploy.md의 Firebase 항목
import { cpSync, mkdirSync, readdirSync, readFileSync, rmSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';

const ROOT = fileURLToPath(new URL('..', import.meta.url));
const OUT = join(ROOT, 'firebase-public');
const FIREBASE_URL = 'https://kg-phj-deploy.web.app/';
const VERCEL_URL = 'https://kg-phj-rockstar.vercel.app/';

rmSync(OUT, { recursive: true, force: true });
mkdirSync(OUT, { recursive: true });

// 폴더째 복사
for (const dir of ['src', 'engine', 'data']) cpSync(join(ROOT, dir), join(OUT, dir), { recursive: true });
// 그림은 게임 화면용 WebP와 미리보기 이미지만
mkdirSync(join(OUT, 'assets', 'art'), { recursive: true });
let n = 0;
for (const f of readdirSync(join(ROOT, 'assets', 'art'))) {
  if (/\.(webp|jpg)$/.test(f)) {
    cpSync(join(ROOT, 'assets', 'art', f), join(OUT, 'assets', 'art', f));
    n++;
  }
}
// index.html: 링크 미리보기 주소를 Firebase 주소로
const html = readFileSync(join(ROOT, 'index.html'), 'utf8').replaceAll(VERCEL_URL, FIREBASE_URL);
writeFileSync(join(OUT, 'index.html'), html);

console.log(`firebase-public/ 준비 완료: index.html, src/, engine/, data/, 그림 ${n}개`);
