// 공통 환경: 프로젝트 경로, .env 읽기(로컬), 데이터 파일, 한국 날짜
import { readFileSync, existsSync } from 'node:fs';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';

export const ROOT = fileURLToPath(new URL('..', import.meta.url));

// .env 읽기 (로컬 전용. 배포에서는 호스팅의 환경 변수가 이미 들어 있고, 그게 우선)
const envFile = join(ROOT, '.env');
if (existsSync(envFile)) {
  for (const line of readFileSync(envFile, 'utf8').split('\n')) {
    const m = line.match(/^\s*([A-Z0-9_]+)\s*=\s*(.*?)\s*$/);
    if (m && !(m[1] in process.env)) process.env[m[1]] = m[2].replace(/^["']|["']$/g, '');
  }
}

// data/*.json (요청마다 읽어서, 로컬에서 고치면 바로 반영)
export const loadData = (name) => JSON.parse(readFileSync(new URL(`../data/${name}.json`, import.meta.url), 'utf8'));
export const readAsset = (rel) => readFileSync(new URL(`../${rel}`, import.meta.url));
export const assetExists = (rel) => existsSync(new URL(`../${rel}`, import.meta.url));

// 한국 시간 기준 날짜 (하루 한도는 자정에 초기화)
export const today = () => new Date(Date.now() + 9 * 3600e3).toISOString().slice(0, 10);
