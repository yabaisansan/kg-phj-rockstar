// 텍스트 생성 API를 연결하기 전까지 쓰는 이름 풀. API 실패 시 폴백으로도 그대로 쓴다.
const ADJ = ['굴러온', '단단한', '반짝이는', '이끼 낀', '무거운', '말랑한', '깨진', '뜨거운', '새벽의', '지하실', '젖은', '각진'];
const NOUN = ['자갈즈', '짱돌스', '돌멩이 클럽', '조약돌 밴드', '바위 연합', '몽돌 크루', '돌가루 사중주', '채석장 보이즈', '차돌 패밀리', '부싯돌즈'];
const ALBUM = ['굴러온 이유', '풍화되지 않는 밤', '모래가 될 때까지', '이끼 낀 청춘', '자갈길 위의 노래', '돌에도 귀가 있다', '침식의 계절', '단단해지는 법'];
const TRACK = ['돌직구', '구르는 마음', '바위처럼', '이끼 블루스', '풍화', '돌다리도 두드려', '짱돌 발라드', '모래시계', '채석장 로맨스', '돌잔치', '부싯돌 키스', '짱돌 브레이커'];

const SPECIAL = {
  rocks: { band: ['락스 앤 롤', '표백단', '레몬향 사중주', '살균 소년단'], album: ['99.9%', '헹굼은 두 번', '반짝반짝 무대'] },
  rockstar: { band: ['THE ROCK STAR', '돌의 귀환', '전직 돌멩이'], album: ['나는 원래 돌이었다', 'From Stone', '진화의 끝'] },
  dosirak: { band: ['칼퇴 밴드', '사원증 사중주', '점심시간 프로젝트'], album: ['오늘 반찬은', '야근 금지', '월급날 앙코르'] },
  nadak: { band: ['지하 3층', '바닥 탐사대'], album: ['끝없는 추락', '여기가 바닥인 줄'] },
};

const pick = (a) => a[Math.floor(Math.random() * a.length)];
const shuffle = (a) => [...a].sort(() => Math.random() - 0.5);

export function makeNames(ending) {
  const sp = SPECIAL[ending.id];
  return {
    band: sp ? pick(sp.band) : `${pick(ADJ)} ${pick(NOUN)}`,
    album: sp ? pick(sp.album) : pick(ALBUM),
    tracks: shuffle(TRACK).slice(0, 3),
  };
}
