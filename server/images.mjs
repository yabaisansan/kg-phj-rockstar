// 생성 그림 저장: 로컬은 assets/gen/ 폴더, 배포(Vercel)는 Vercel Blob
// 어떤 조합이 어디 저장됐는지는 kv의 "gen:<조합>"에 URL로 기록한다.
import { existsSync } from 'node:fs';
import { writeFile, mkdir } from 'node:fs/promises';
import { join } from 'node:path';
import { ROOT } from './env.mjs';
import * as kv from './kv.mjs';

// Vercel Blob: 새 저장소는 OIDC(BLOB_STORE_ID, 토큰은 Vercel이 자동 제공), 예전 저장소는 BLOB_READ_WRITE_TOKEN
export const mode = process.env.BLOB_STORE_ID || process.env.BLOB_READ_WRITE_TOKEN ? 'blob' : 'file';
// 로컬 저장 폴더 (GEN_DIR로 바꿀 수 있음)
export const GEN = process.env.GEN_DIR || join(ROOT, 'assets', 'gen');

export async function lookup(key, ext) {
  const url = await kv.get(`gen:${key}`);
  if (url) return url;
  // 로컬: 예전에 만든 파일이 폴더에 있으면 그대로 쓴다
  if (mode === 'file' && existsSync(join(GEN, `${key}.${ext}`))) return `assets/gen/${key}.${ext}`;
  return null;
}

export async function save(key, ext, buf) {
  let url;
  if (mode === 'blob') {
    const { put } = await import('@vercel/blob');
    const r = await put(`rockstar/gen/${key}.${ext}`, buf, {
      access: 'public',
      contentType: `image/${ext}`,
      addRandomSuffix: false,
      allowOverwrite: true,
      cacheControlMaxAge: 60 * 60 * 24 * 30,
    });
    url = r.url;
  } else {
    await mkdir(GEN, { recursive: true });
    await writeFile(join(GEN, `${key}.${ext}`), buf);
    url = `assets/gen/${key}.${ext}`;
  }
  await kv.set(`gen:${key}`, url);
  return url;
}

// 출연 카드에 저장해도 되는 그림 주소인지 (우리 서버가 만든 그림·고정 그림만)
export function isOurImage(url) {
  if (typeof url !== 'string' || url.length > 300) return false;
  if (/^assets\/(gen|art)\/[\w.-]+\.(webp|png)$/.test(url)) return true;
  return /^https:\/\/[\w-]+\.public\.blob\.vercel-storage\.com\/rockstar\/gen\/[\w.-]+\.(webp|png)$/.test(url);
}
