// API 주소: 같은 서버(Vercel·로컬)면 상대 경로, Firebase Hosting에서 열면 Vercel API를 부른다.
// (Firebase는 화면만 올리고, 일러스트 생성·페스티벌 API는 Vercel 한 곳에서 처리해 데이터가 하나로 유지된다)
const VERCEL_API = 'https://kg-phj-rockstar.vercel.app/';
const onFirebase = /\.(web\.app|firebaseapp\.com)$/.test(location.hostname);

export const apiUrl = (path) => (onFirebase ? VERCEL_API : '') + path;
