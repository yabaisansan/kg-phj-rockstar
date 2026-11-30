# 락스타 키우기 · 에셋 디자인 브리프

이 문서는 캐릭터·소품·배경 에셋을 만들 디자이너(또는 이미지 생성 AI)를 위한 안내서예요.
함께 전달하는 파일:

| 파일 | 내용 |
|---|---|
| `asset-brief.md` | 이 문서. 기획 요약과 이미지 가이드라인 |
| `art-parts.csv` | 파츠 76개 전체 목록. **`prompt_full` 열에 파츠별 완성 프롬프트** |
| `art-parts.md` | 같은 목록을 사람이 보기 좋게 정리한 표 |
| `art-guide.png` | 1024×1024 정렬 가이드 (돌 위치와 영역) |

---

## 1. 기획 요약

**한 줄 소개:** 어딘가에서 굴러들어온 돌멩이를 세기의 락스타로 키우는 모바일 웹 게임.

- **제목의 말장난:** 돌(stone) = 락(rock). 엔딩도 "OO락"으로 끝나는 장르(글램락)와 개그(나락, 극락, 도시락, 락스)가 섞여 있어요.
- **플레이:** 3분 정도. 선택지를 고르고, 미니게임 2개(사운드체크, 리듬게임)와 주사위 이벤트를 거쳐 최종 진화해요.
- **진화 단계:** 돌멩이 → 자갈(인디) → 짱돌(언더그라운드) → 최종 진화(엔딩 20개)
- **엔딩:** 장르 엔딩 11개, 개그·히든 엔딩 9개. 엔딩마다 머리·의상·소품·배경·이펙트 조합이 달라요.
- **사내 락 페스티벌:** 결과 캐릭터를 출연시키면 티켓 파워 순으로 페스티벌 포스터 라인업에 올라가요. 그래서 **작은 썸네일(56px)에서도 캐릭터가 구분돼야 해요.**
- **플랫폼:** 모바일 세로 화면이 기본이고, 데스크탑에서도 플레이할 수 있어요.

## 2. 톤 & 무드

- **귀엽고 웃긴 락앤롤.** 무섭거나 진지한 락이 아니라, 돌멩이가 진지하게 락스타 흉내를 내는 웃김이에요.
- 어두운 무대 배경(#0e0b14) 위에서 잘 보이도록 **채도 높은 색과 굵은 외곽선**을 써요.
- UI 포인트 컬러: 핑크 `#ff3d7f`, 옐로 `#ffd400`

**예외: 락스타 엔딩**
돌멩이가 갑자기 **극사실 꽃미남/꽃미녀 인간**으로 변신하는 개그 엔딩이에요. 이 에셋만 일부러 화풍을 완전히 다르게(실사풍) 그려요. 원래 돌은 목걸이 펜던트로 남아요.

## 3. 캐릭터 원칙

- **기본은 회색 둥근 돌멩이.** 가로로 넓은 타원, 왼쪽 위 하이라이트, 아래쪽 그림자.
- **얼굴은 단순하게.** 점 눈 2개 + 작은 미소. 팔다리는 없어요.
- **레이어 조립식.** 몸통 위에 의상 → 얼굴 → 머리 → 소품을 겹쳐 올려요. 그래서 **모든 파츠가 같은 캔버스, 같은 좌표**에 있어야 해요.
- 소품은 돌 오른쪽 아래에 "들고 있는" 느낌으로 비스듬히 놓여요.

## 4. 기술 규격

| 항목 | 규격 |
|---|---|
| 캔버스 | **1024×1024 PNG**, 모든 파츠 동일 좌표 |
| 배경 | 배경(`bg.*`)만 불투명. 나머지는 **투명 배경** |
| 파일명 | `레이어__이름.png` (예: `head__mohawk.png`) |
| 레이어 순서 (아래 → 위) | 배경 → 캐릭터 뒤 이펙트 → 돌/인간 → 의상 → 얼굴 → 머리 → 소품 → 앞 이펙트 |

**위치 가이드** (`art-guide.png` 참고)

| 영역 | 위치 | 메모 |
|---|---|---|
| 돌 몸통 | x 205–830, y 358–891 | 바닥 그림자는 y 880–920 |
| 눈 | 왼쪽 (420, 594), 오른쪽 (604, 594) | 입은 (512, 705) 근처 |
| 머리 | x 130–900, y 150–650 | 장발·후드는 y 900까지 내려와도 됨 |
| 의상 | x 205–830, y 745–900 | 돌 아랫부분을 감싸는 띠. 목걸이류는 y 700–830 |
| 소품 | 중심 (840, 758), 약 260×260 | 돌 오른쪽에 비스듬히 |
| 이펙트 | 캔버스 전체 | 가장자리 위주. 가운데 캐릭터 영역은 비우기 |

## 5. 공통 스타일 프롬프트

모든 파츠 프롬프트 앞에 붙여요. (인간 락스타만 제외)

```text
Cute chunky cartoon sticker style, thick dark plum outline (#2b2233), flat colors with one soft shade, subtle grain, playful rock-and-roll mood. 1024x1024 square canvas. Draw ONLY the requested part at the specified position. No text, no letters, no logos, no brand names, no real people.
```

파츠별 완성 프롬프트(스타일 + 파츠 설명 + 위치 + 투명 배경)는 `art-parts.csv`의 `prompt_full` 열에 있어요.

## 6. 작업 순서

1. **`stone.default`(기본 돌)를 먼저 만들어 화풍을 확정해요.**
2. 나머지 파츠는 그 이미지를 **참고 이미지로 함께 넣고** "이 돌에 맞춰 이 파츠만" 그려요.
3. 투명 배경이 필요한 파츠는 이미지 API의 투명 배경 옵션을 켜요.
4. 결과물을 `art-guide.png` 위에 겹쳐 위치가 맞는지 확인해요.
5. 엔딩 조합(아래 7번 표)대로 겹쳐 봤을 때 어색하지 않은지 확인해요.

## 7. 조합 참고

**진행 중 모습 (진화 단계)**

| 단계 | 조합 |
|---|---|
| 돌멩이 | `stone.default` + `face.default` (작게 표시) |
| 자갈 | + `head.bandana` |
| 짱돌 | + `head.messy_hair` + `eyes.sunglasses_hiding` + `prop.beat_up_guitar` |
| 의상 | 2막 오디션에서 고른 의상(메탈·펑크·글램·그런지·이모 5종)이 이후 캐릭터에 입혀짐 |

**엔딩별 조합** (빈칸 = 해당 레이어 없음. 얼굴이 비어 있으면 `face.default`)

| 엔딩 | 등급 | 몸통 | 머리 | 얼굴 | 의상 | 소품 | 배경 | 이펙트 |
|---|---|---|---|---|---|---|---|---|
| 메탈 | 커먼 | stone.default | head.long_hair | | outfit.studded_leather | prop.flying_v | | effect.fire |
| 펑크 | 커먼 | stone.default | head.mohawk | | outfit.safety_pin_jacket | prop.beat_up_guitar | bg.graffiti | |
| 글램락 | 커먼 | stone.default | head.big_hair | eyes.star_makeup | outfit.sequin | | | effect.glitter |
| 개러지록 | 커먼 | stone.default | head.messy_hair | | outfit.denim_jacket | prop.small_amp | bg.garage | |
| 하드코어 | 커먼 | stone.default | head.bandana | | outfit.hoodie | prop.mic_grab | | effect.mosh |
| 그런지 | 커먼 | stone.default | head.long_greasy_hair | | outfit.flannel | prop.worn_guitar | bg.rainy_city | |
| 슈게이즈 | 커먼 | stone.default | head.bangs_cover_eyes | | | prop.pedalboard | | effect.haze |
| 브릿팝 | 커먼 | stone.default | head.mod_cut | | outfit.parka | prop.tambourine | bg.pub_terrace | |
| 이모 | 커먼 | stone.default | head.side_bangs | eyes.eyeliner | outfit.black_hoodie | prop.diary | | |
| 프로그레시브록 | 레어 | stone.default | head.cape_hood | | | prop.doubleneck_guitar | | effect.cosmic |
| 포크 | 커먼 | stone.default | head.beanie | | | prop.acoustic_guitar | bg.campfire | |
| 락스 | 레전드 | stone.bleached | | | outfit.detergent_bottle | prop.mop_mic | bg.white_tiles | effect.bubbles |
| 락스타 | 레전드 | human.rockstar | | | | prop.stone_necklace | bg.stadium | effect.spotlight |
| 나락 | 레어 | stone.cracked | | | | | bg.pit | (흑백 필터, 코드 처리) |
| 탈락 | 언커먼 | stone.default | | | | prop.x_stamp | bg.audition_stage | effect.buzzer |
| 추락 | 언커먼 | stone.default | | eyes.sunglasses_hiding | | | bg.news_headline | effect.camera_flash |
| 오락 | 언커먼 | stone.default | head.gaming_headset | | | prop.joystick | bg.arcade | |
| 쾌락 | 언커먼 | stone.default | | | outfit.gold_chain | prop.champagne | bg.yacht | effect.money_rain |
| 극락 | 언커먼 | stone.default | head.halo | | | | bg.lotus_pond | effect.soft_glow |
| 도시락 | 커먼 | stone.default | | | outfit.lanyard | prop.lunchbox | bg.office | |

보너스 파츠: 미니게임 S등급 1회 이상이면 소품이 금색으로 바뀌고(코드 처리), 2회 모두 S면 `effect.golden_aura`가 캐릭터 뒤에 깔려요.

## 8. 수량

| 레이어 | 이미지 필요 |
|---|---|
| 배경 | 14 (불투명) |
| 이펙트 | 12 |
| 돌 | 3 |
| 인간 락스타 | 1 (남·여 버전 2~3장 권장) |
| 의상 | 11 |
| 얼굴 | 4 |
| 머리 | 13 |
| 소품 | 16 |
| **합계** | **74** |

`prop_variant.gold`(금색 소품)와 `effect.mono_filter`(흑백)는 코드 필터로 처리해서 이미지가 필요 없어요.

## 9. 금지 사항

- **글자·로고·브랜드 금지.** 신문, 그래피티, 지폐, 사원증 등에도 읽을 수 있는 글자를 넣지 않아요. (앨범 제목·밴드명은 게임이 따로 얹어요)
- **실존 인물·밴드·앨범 커버를 닮게 그리지 않기.** 락스타 인간도 가상 인물이에요.
- **락스 세제통은 실제 제품 용기·로고를 닮지 않게.** 일반적인 흰 플라스틱 세제통 형태로 그려요.
- 파츠 이미지에 **다른 레이어(돌 몸통 등)를 같이 그리지 않기.** 요청한 파츠만 그려야 겹쳤을 때 맞아요.
