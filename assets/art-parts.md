# 락스타 키우기 · 아트 파츠 목록

> 자동 생성 문서입니다. 수정은 `data/art-parts.json`에서 하고 `node tools/export-art-sheet.mjs`로 다시 만드세요.

## 1. 요약

| 레이어 | 그리는 순서 | 배경 | 전체 | 이미지 필요 |
|---|---|---|---|---|
| 배경 (`bg`) | 1 | 불투명 | 14 | 14 |
| 이펙트 (`effect`) | 2 또는 8 | 투명 | 13 | 12 |
| 돌 (`stone`) | 3 | 투명 | 3 | 3 |
| 인간 락스타 (`human`) | 3 | 투명 | 1 | 1 |
| 의상 (`outfit`) | 4 | 투명 | 11 | 11 |
| 얼굴 (`face`) | 5 | 투명 | 4 | 4 |
| 머리 (`head`) | 6 | 투명 | 13 | 13 |
| 소품 (`prop`) | 7 | 투명 | 17 | 16 |
| **합계** | | | **76** | **74** |

- 그리는 순서: 숫자가 작을수록 아래에 깔림. 이펙트는 표의 비고에 "캐릭터 뒤"라고 적힌 것만 2번, 나머지는 8번(맨 위).
- `face.default`는 프로토타입에서 코드로 그리던 기본 얼굴이라 새로 추가했어요.
- `prop_variant.gold`, `effect.mono_filter`는 코드 필터로 처리해서 이미지가 필요 없어요.

## 2. 공통 규격

- 캔버스: **1024×1024 PNG**, 모든 파츠 동일 좌표
- 파일명: `레이어__이름.png` (예: `head__mohawk.png`)
- 정렬 가이드: `docs/art-guide.svg` (돌 위치와 영역 표시)

| 영역 | 위치 (1024 캔버스 기준) | 메모 |
|---|---|---|
| 돌 몸통 | x 205–830, y 358–891 | 가로로 넓은 둥근 타원. 바닥 그림자는 y 880–920 |
| 눈 | 왼쪽 눈 중심 (420, 594), 오른쪽 눈 중심 (604, 594) | 입은 (512, 705) 근처 |
| 머리 | x 130–900, y 150–650 | 긴 머리·후드는 y 900까지 내려와도 됨 |
| 의상 | x 205–830, y 745–900 | 돌 아랫부분을 감싸는 띠 형태. 목걸이류는 y 700–830 |
| 소품 | 중심 (840, 758), 약 260×260 | 돌 오른쪽에 비스듬히 들고 있는 느낌 |
| 이펙트 | 캔버스 전체 | 가장자리 위주로 배치하고 가운데 캐릭터 영역(x 205–830, y 300–900)은 비워둘 것 |

## 3. 이미지 AI에 넣을 프롬프트

완성 프롬프트는 **CSV의 `prompt_full` 열**에 파츠마다 들어 있어요. 그대로 복사해서 쓰면 돼요.
구성: `공통 스타일` + `Part: 파츠 설명` + `레이어별 위치` + `참고 이미지 안내` + `투명 배경`

**공통 스타일** (인간 락스타만 제외)

```text
Cute chunky cartoon sticker style, thick dark plum outline (#2b2233), flat colors with one soft shade, subtle grain, playful rock-and-roll mood. 1024x1024 square canvas. Draw ONLY the requested part at the specified position. No text, no letters, no logos, no brand names, no real people.
```

**레이어별 위치 문구**

| 레이어 | 위치 문구 |
|---|---|
| 배경 | Fill the whole square as a background scene, keep the center calm and uncluttered for a character. |
| 이펙트 | Arrange around the canvas edges and keep the center (where the pebble sits) empty. |
| 돌 | Centered horizontally, sitting in the lower-middle of the canvas, about 60% of the canvas width. |
| 인간 락스타 | Centered, upper body framing. |
| 의상 | Wrap the bottom third of the pebble in the reference image, matching its exact outline. |
| 얼굴 | Place on the pebble's face area, at the vertical middle of the pebble in the reference image. |
| 머리 | Sit on top of the pebble in the reference image like hair or headwear, matching its width. |
| 소품 | Held at the lower right side of the pebble in the reference image, slightly tilted, about 25% of the canvas width. |

**추천 작업 순서**

1. `stone.default`를 먼저 만들어 화풍을 확정해요.
2. 이후 파츠는 그 이미지를 참고 이미지로 함께 넣고 "이 돌에 맞춰 이 파츠만" 그리게 해요.
3. 투명 배경이 필요한 파츠는 이미지 API의 투명 배경 옵션을 켜요.
4. 결과물을 가이드 위에 겹쳐 위치가 맞는지 확인해요.

## 4. 파츠 목록

### 배경 · 14개 (배경 불투명)

| # | 파츠 ID | 파일명 | 설명 | 사용 엔딩 | 영어 프롬프트 (파츠 부분) | 비고 |
|---|---|---|---|---|---|---|
| 1 | `bg.white_tiles` | `bg__white_tiles.png` | 새하얀 욕실 타일 + 민트빛 | 락스 | clean white bathroom tiles, soft mint light, a few soap bubbles |  |
| 2 | `bg.stadium` | `bg__stadium.png` | 대형 스타디움 무대 | 락스타 | huge stadium concert stage, golden spotlights, smoke, cheering crowd silhouettes |  |
| 3 | `bg.pit` | `bg__pit.png` | 끝없이 깊은 구덩이 (흑백) | 나락 | dark deep pit seen from above, grayscale, gloomy |  |
| 4 | `bg.audition_stage` | `bg__audition_stage.png` | 오디션 프로그램 무대 | 탈락 | TV audition show stage with red X lights and an empty judge desk |  |
| 5 | `bg.news_headline` | `bg__news_headline.png` | 가십 신문 콜라주 | 추락 | tabloid newspaper collage, blurred unreadable text blocks, paparazzi mood |  |
| 6 | `bg.arcade` | `bg__arcade.png` | 네온 오락실 | 오락 | neon retro arcade with game cabinets, purple and cyan glow |  |
| 7 | `bg.yacht` | `bg__yacht.png` | 노을 지는 요트 갑판 | 쾌락 | luxury yacht deck at sunset, gold and pink sky |  |
| 8 | `bg.lotus_pond` | `bg__lotus_pond.png` | 연꽃 연못 | 극락 | serene lotus pond with soft morning light and floating petals |  |
| 9 | `bg.office` | `bg__office.png` | 사무실 책상 | 도시락 | cozy office desk with a monitor and afternoon window light |  |
| 10 | `bg.graffiti` | `bg__graffiti.png` | 그래피티 벽돌담 | 펑크 | graffiti brick wall with neon pink and yellow paint, no readable words |  |
| 11 | `bg.garage` | `bg__garage.png` | 열린 차고 + 전구 + 앰프 | 개러지록 | open garage with a warm bulb light and dusty amps |  |
| 12 | `bg.rainy_city` | `bg__rainy_city.png` | 비 오는 회색 도시 | 그런지 | rainy gray city street, washed out colors |  |
| 13 | `bg.pub_terrace` | `bg__pub_terrace.png` | 햇살 좋은 펍 테라스 | 브릿팝 | sunny pub terrace with string lights and pint glasses |  |
| 14 | `bg.campfire` | `bg__campfire.png` | 숲속 모닥불 | 포크 | campfire in a quiet forest at night, warm glow |  |

### 이펙트 · 13개 (배경 투명)

| # | 파츠 ID | 파일명 | 설명 | 사용 엔딩 | 영어 프롬프트 (파츠 부분) | 비고 |
|---|---|---|---|---|---|---|
| 15 | `effect.bubbles` | `effect__bubbles.png` | 비눗방울 | 락스 | floating soap bubbles around the edges |  |
| 16 | `effect.spotlight` | `effect__spotlight.png` | 위에서 떨어지는 무대 조명 (캐릭터 뒤) | 락스타 | two white stage spotlight beams coming down from the top | 캐릭터 뒤에 깔리는 레이어 |
| 17 | `effect.mono_filter` | — | 흑백 필터 | 나락 | — (코드 처리) | 코드 흑백 필터로 처리 → 이미지 불필요 |
| 18 | `effect.buzzer` | `effect__buzzer.png` | 빨간 경광등·부저 | 탈락 | red alarm buzzer lights flashing around the edges |  |
| 19 | `effect.camera_flash` | `effect__camera_flash.png` | 파파라치 플래시 | 추락 | paparazzi camera flash bursts around the edges |  |
| 20 | `effect.money_rain` | `effect__money_rain.png` | 쏟아지는 지폐 | 쾌락 | falling paper money bills around the edges, no readable text |  |
| 21 | `effect.soft_glow` | `effect__soft_glow.png` | 부드러운 빛 + 반짝이 (캐릭터 뒤) | 극락 | soft white radial glow with small sparkles | 캐릭터 뒤에 깔리는 레이어 |
| 22 | `effect.fire` | `effect__fire.png` | 불꽃 | 메탈 | flames rising around the bottom and the edges |  |
| 23 | `effect.glitter` | `effect__glitter.png` | 글리터·별 반짝이 | 글램락 | glitter and star sparkles around the edges |  |
| 24 | `effect.mosh` | `effect__mosh.png` | 만화풍 충격 효과 | 하드코어 | comic-style impact bursts around the edges |  |
| 25 | `effect.haze` | `effect__haze.png` | 몽환적인 파스텔 안개 | 슈게이즈 | dreamy pastel pink and blue haze drifting across the bottom and top |  |
| 26 | `effect.cosmic` | `effect__cosmic.png` | 작은 행성과 별 | 프로그레시브록 | small planets and twinkling stars around the edges |  |
| 27 | `effect.golden_aura` | `effect__golden_aura.png` | 금빛 오라 (전 무대 퍼펙트 보너스, 캐릭터 뒤) | 보너스(미니게임 2개 모두 S) | golden radial aura glow centered behind the character | 캐릭터 뒤에 깔리는 레이어 |

### 돌 · 3개 (배경 투명)

| # | 파츠 ID | 파일명 | 설명 | 사용 엔딩 | 영어 프롬프트 (파츠 부분) | 비고 |
|---|---|---|---|---|---|---|
| 28 | `stone.default` | `stone__default.png` | 기본 회색 돌멩이 몸통 (얼굴 없음) | 탈락, 추락, 오락, 쾌락, 극락, 도시락, 메탈, 펑크, 글램락, 개러지록, 하드코어, 그런지, 슈게이즈, 브릿팝, 이모, 프로그레시브록, 포크 | a rounded gray pebble body, wide soft oval, no face, glossy highlight on the upper left, darker shade at the bottom, soft ground shadow under it | 가장 먼저 만들고 이후 모든 파츠의 기준 이미지로 사용 |
| 29 | `stone.bleached` | `stone__bleached.png` | 표백되어 새하얘진 돌 + 반짝이 | 락스 | the same pebble body but bleached pure white with pale mint shading and a few tiny sparkles, squeaky clean |  |
| 30 | `stone.cracked` | `stone__cracked.png` | 금이 간 어두운 돌 | 나락 | the same pebble body, slightly darker gray, with a jagged crack running down from the top |  |

### 인간 락스타 · 1개 (배경 투명)

| # | 파츠 ID | 파일명 | 설명 | 사용 엔딩 | 영어 프롬프트 (파츠 부분) | 비고 |
|---|---|---|---|---|---|---|
| 31 | `human.rockstar` | `human__rockstar.png` | 극사실 꽃미남/꽃미녀 인간 락스타 | 락스타 | hyper-realistic glamorous human rock star, upper body, sharp features, swept black hair, black tailored jacket over an open white shirt, holding an electric guitar, dramatic stage lighting. Intentionally realistic, NOT the cartoon sticker style. Fictional person, not resembling any real celebrity | 공통 스타일 프롬프트를 쓰지 않음. 화풍이 갑자기 바뀌는 게 개그 포인트. 남·여 버전 2~3장 풀 권장 |

### 의상 · 11개 (배경 투명)

| # | 파츠 ID | 파일명 | 설명 | 사용 엔딩 | 영어 프롬프트 (파츠 부분) | 비고 |
|---|---|---|---|---|---|---|
| 32 | `outfit.studded_leather` | `outfit__studded_leather.png` | 징 박힌 검은 가죽재킷 | 메탈 | black studded leather jacket wrapping the lower body, silver studs and a small chain |  |
| 33 | `outfit.safety_pin_jacket` | `outfit__safety_pin_jacket.png` | 옷핀·패치 가득한 펑크 재킷 | 펑크 | gray punk jacket wrapping the lower body, covered with safety pins and patches without text |  |
| 34 | `outfit.sequin` | `outfit__sequin.png` | 반짝이는 자홍색 스팽글 의상 | 글램락 | shiny magenta sequin outfit wrapping the lower body, sparkling |  |
| 35 | `outfit.denim_jacket` | `outfit__denim_jacket.png` | 청재킷 | 개러지록 | blue denim jacket wrapping the lower body |  |
| 36 | `outfit.hoodie` | `outfit__hoodie.png` | 진회색 후드티 | 하드코어 | dark gray hoodie wrapping the lower body |  |
| 37 | `outfit.flannel` | `outfit__flannel.png` | 빨간 체크 플란넬 셔츠 | 그런지 | red plaid flannel shirt wrapping the lower body |  |
| 38 | `outfit.parka` | `outfit__parka.png` | 올리브색 모드 파카 | 브릿팝 | olive green mod parka wrapping the lower body |  |
| 39 | `outfit.black_hoodie` | `outfit__black_hoodie.png` | 검은 후드티 + 하트 배지 | 이모 | black hoodie wrapping the lower body with a small black heart badge |  |
| 40 | `outfit.detergent_bottle` | `outfit__detergent_bottle.png` | 세제통 코스튬 (상표 없음) | 락스 | the pebble wearing a white plastic detergent bottle like a costume, blue cap, plain label with no text and no brand | 실제 제품 용기·로고를 닮지 않게 |
| 41 | `outfit.gold_chain` | `outfit__gold_chain.png` | 굵은 금목걸이 + 달러 메달 | 쾌락 | thick gold chain necklace with a round dollar-sign medallion |  |
| 42 | `outfit.lanyard` | `outfit__lanyard.png` | 파란 사원증 목걸이 (글자 없음) | 도시락 | blue company lanyard with a white blank ID badge |  |

### 얼굴 · 4개 (배경 투명)

| # | 파츠 ID | 파일명 | 설명 | 사용 엔딩 | 영어 프롬프트 (파츠 부분) | 비고 |
|---|---|---|---|---|---|---|
| 43 | `face.default` | `face__default.png` | 기본 얼굴 (점 눈 2개 + 작은 미소) | 진행 중 모습/신규 | two small black dot eyes and a tiny curved smile, facial features only | 신규 추가. 프로토타입에서는 코드로 그리던 기본 얼굴 |
| 44 | `eyes.sunglasses_hiding` | `eyes__sunglasses_hiding.png` | 검은 선글라스 + 작은 미소 | 추락 | black rectangular sunglasses with a small white glint, plus a tiny smile below | 짱돌 단계(진행 중 모습)에도 사용 |
| 45 | `eyes.star_makeup` | `eyes__star_makeup.png` | 별 모양 글램 눈화장 | 글램락 | glam star-shaped eye makeup, a pink star around the left eye and a blue star around the right eye, small dot pupils, tiny smile |  |
| 46 | `eyes.eyeliner` | `eyes__eyeliner.png` | 두꺼운 윙 아이라이너 | 이모 | dot eyes with thick black winged eyeliner, tiny smile |  |

### 머리 · 13개 (배경 투명)

| # | 파츠 ID | 파일명 | 설명 | 사용 엔딩 | 영어 프롬프트 (파츠 부분) | 비고 |
|---|---|---|---|---|---|---|
| 47 | `head.long_hair` | `head__long_hair.png` | 검은 생머리 장발 | 메탈 | long straight black heavy-metal hair covering the top and falling down both sides |  |
| 48 | `head.long_greasy_hair` | `head__long_greasy_hair.png` | 떡진 갈색 장발 (가르마) | 그런지 | long messy greasy brown hair with a center part, falling down both sides |  |
| 49 | `head.mohawk` | `head__mohawk.png` | 빨간 모히칸 | 펑크 | tall red spiked mohawk with five sharp spikes on top |  |
| 50 | `head.big_hair` | `head__big_hair.png` | 80년대 금발 폭탄머리 | 글램락 | huge fluffy golden 80s glam rock hair with cloud-like volume |  |
| 51 | `head.messy_hair` | `head__messy_hair.png` | 짧고 부스스한 갈색 머리 | 개러지록 | short messy dark brown hair with a jagged fringe | 짱돌 단계(진행 중 모습)에도 사용 |
| 52 | `head.bandana` | `head__bandana.png` | 이마에 묶은 빨간 반다나 | 하드코어 | red bandana tied around the forehead with white dot pattern, knot tails on the right | 자갈 단계(진행 중 모습)에도 사용 |
| 53 | `head.bangs_cover_eyes` | `head__bangs_cover_eyes.png` | 눈을 덮는 라일락색 앞머리 단발 | 슈게이즈 | lilac bob haircut with heavy bangs fully covering the eyes |  |
| 54 | `head.mod_cut` | `head__mod_cut.png` | 90년대 모드 바가지 머리 | 브릿팝 | dark brown 90s mod bowl haircut |  |
| 55 | `head.side_bangs` | `head__side_bangs.png` | 한쪽 눈을 가리는 검은 옆머리 | 이모 | black emo haircut with a long side-swept fringe covering one eye |  |
| 56 | `head.cape_hood` | `head__cape_hood.png` | 보라색 마법사 후드 망토 | 프로그레시브록 | deep purple wizard-like hooded cape draped around the whole body, pointed hood tip |  |
| 57 | `head.beanie` | `head__beanie.png` | 올리브색 털모자 (방울 달림) | 포크 | olive green knit beanie with a folded brim and a pom-pom |  |
| 58 | `head.gaming_headset` | `head__gaming_headset.png` | 보라색 게이밍 헤드셋 | 오락 | purple gaming headset with ear cups and a mic boom |  |
| 59 | `head.halo` | `head__halo.png` | 머리 위 금빛 후광 | 극락 | glowing golden halo ring floating above the top |  |

### 소품 · 17개 (배경 투명)

| # | 파츠 ID | 파일명 | 설명 | 사용 엔딩 | 영어 프롬프트 (파츠 부분) | 비고 |
|---|---|---|---|---|---|---|
| 60 | `prop.flying_v` | `prop__flying_v.png` | 검정·빨강 플라잉V 기타 | 메탈 | black-and-red flying-V electric guitar, tilted |  |
| 61 | `prop.beat_up_guitar` | `prop__beat_up_guitar.png` | 스티커 붙은 낡은 일렉기타 | 펑크 | beat-up electric guitar covered with stickers without text, tilted | 짱돌 단계(진행 중 모습)에도 사용 |
| 62 | `prop.worn_guitar` | `prop__worn_guitar.png` | 색 바랜 선버스트 기타 | 그런지 | worn faded sunburst electric guitar, tilted |  |
| 63 | `prop.acoustic_guitar` | `prop__acoustic_guitar.png` | 통기타 | 포크 | acoustic guitar with warm wood finish, tilted |  |
| 64 | `prop.doubleneck_guitar` | `prop__doubleneck_guitar.png` | 더블넥 기타 | 프로그레시브록 | double-neck electric guitar, tilted |  |
| 65 | `prop.mop_mic` | `prop__mop_mic.png` | 대걸레 마이크 스탠드 | 락스 | a mop used as a microphone stand with a microphone taped on top |  |
| 66 | `prop.x_stamp` | `prop__x_stamp.png` | 커다란 빨간 X 도장 | 탈락 | big red X stamp mark |  |
| 67 | `prop.joystick` | `prop__joystick.png` | 오락실 조이스틱 | 오락 | retro arcade joystick with a red ball top |  |
| 68 | `prop.champagne` | `prop__champagne.png` | 거품 터지는 샴페인 | 쾌락 | champagne bottle spraying foam, no label text |  |
| 69 | `prop.lunchbox` | `prop__lunchbox.png` | 스테인리스 도시락 (소시지 반찬) | 도시락 | Korean stainless steel lunch box with sausage side dish |  |
| 70 | `prop.small_amp` | `prop__small_amp.png` | 작은 빈티지 앰프 | 개러지록 | small vintage guitar amplifier, no logo |  |
| 71 | `prop.mic_grab` | `prop__mic_grab.png` | 케이블 달린 핸드 마이크 | 하드코어 | handheld microphone with a coiled cable |  |
| 72 | `prop.pedalboard` | `prop__pedalboard.png` | 이펙터 페달보드 | 슈게이즈 | guitar pedalboard with many colorful effect pedals |  |
| 73 | `prop.tambourine` | `prop__tambourine.png` | 탬버린 | 브릿팝 | tambourine with metal jingles |  |
| 74 | `prop.diary` | `prop__diary.png` | 자물쇠 달린 검은 일기장 | 이모 | black diary notebook with a small lock |  |
| 75 | `prop.stone_necklace` | `prop__stone_necklace.png` | 돌멩이 펜던트 목걸이 (인간 락스타용) | 락스타 | small gray pebble pendant on a thin silver chain | 위치는 인간 락스타의 가슴 중앙 (512, 700) 근처 |
| 76 | `prop_variant.gold` | — | 소품 황금 버전 (리듬 S 2회 보너스) | 보너스(소품 황금 버전) | — (코드 처리) | 코드 색 필터로 처리 → 이미지 불필요. 원하면 소품마다 금색 버전을 추가 제작 |
