# 락스타 키우기 · 이미지 프롬프트 모음 (v3)

`data/art-assets.json`에서 자동 생성한 문서예요. 수정은 JSON에서 하고 `node tools/export-art-prompts.mjs`로 다시 만들어요.

| 구분 | 형식 | 수량 |
|---|---|---|
| 엔딩 일러스트 | 1024×1024 정사각형, 배경까지 꽉 채운 완성 일러스트 | 20 |
| 진화 단계 캐릭터 | 투명 배경 PNG. 돌 크기·위치는 기본 돌(stage.pebble)과 같게 | 3 |
| 짱돌 + 액세서리 | 투명 배경, 짱돌 이미지를 편집해서 | 5 |

## 1. 엔딩 일러스트 (20)

> 상태가 "API 생성"인 장르 엔딩 11개는 게임이 플레이어 선택에 따라 생성해요. 아래 프롬프트는 참고용이에요.

- 캐릭터는 가운데, 캔버스 가로의 55~65%. 페스티벌 썸네일(56px)에서도 알아볼 수 있게
- 배경까지 한 장에 그려요. 따로 분리하지 않아요.

| # | 엔딩 | 파일명 | 상태 | 메모 |
|---|---|---|---|---|
| 1 | 메탈 | `ending__metal.png` | API 생성 (그림 불필요) |  |
| 2 | 펑크 | `ending__punk.png` | API 생성 (그림 불필요) | level_4(돌 펑크, 투명 배경)를 이 배경 위에 올려서 만들어도 됨 |
| 3 | 글램락 | `ending__glam.png` | API 생성 (그림 불필요) |  |
| 4 | 개러지록 | `ending__garage.png` | API 생성 (그림 불필요) |  |
| 5 | 하드코어 | `ending__hardcore.png` | API 생성 (그림 불필요) |  |
| 6 | 그런지 | `ending__grunge.png` | API 생성 (그림 불필요) |  |
| 7 | 슈게이즈 | `ending__shoegaze.png` | API 생성 (그림 불필요) |  |
| 8 | 브릿팝 | `ending__britpop.png` | API 생성 (그림 불필요) |  |
| 9 | 이모 | `ending__emo.png` | API 생성 (그림 불필요) |  |
| 10 | 프로그레시브록 | `ending__prog.png` | API 생성 (그림 불필요) |  |
| 11 | 포크 | `ending__folk.png` | API 생성 (그림 불필요) |  |
| 12 | 락스 | `ending__rocks.png` | 완료 |  |
| 13 | 락스타 | `ending__rockstar.png` | 완료 | 팔다리 있는 돌 피부 인간 시안을 락스타로 사용 (실사 예외 폐지) |
| 14 | 나락 | `ending__nadak.png` | 완료 |  |
| 15 | 탈락 | `ending__talrak.png` | 완료 |  |
| 16 | 추락 | `ending__churak.png` | 완료 |  |
| 17 | 오락 | `ending__orak.png` | 완료 |  |
| 18 | 쾌락 | `ending__kwerak.png` | 완료 |  |
| 19 | 극락 | `ending__geukrak.png` | 완료 |  |
| 20 | 도시락 | `ending__dosirak.png` | 완료 |  |

### 1-1. 메탈 · API 생성 (그림 불필요)

```text
Cute chunky cartoon sticker style, thick dark plum outline (#2b2233), flat colors with one soft shade, subtle grain, playful rock-and-roll mood. Square 1024x1024 full illustration with a background. The character stands in the lower middle, centered, about 60% of the canvas width, clearly readable even as a tiny thumbnail. Character: the gray pebble character with long straight black heavy-metal hair falling down both sides, fierce dot eyes, a black studded leather jacket with silver studs and a small chain around its lower part, holding a black-and-red flying-V electric guitar at the lower right. Background: heavy metal concert stage with iron truss, flames, red and orange lights, smoke and amp stacks. No text, no letters, no readable signs, no logos, no brand names, no real people.
```

### 1-2. 펑크 · API 생성 (그림 불필요)

```text
Cute chunky cartoon sticker style, thick dark plum outline (#2b2233), flat colors with one soft shade, subtle grain, playful rock-and-roll mood. Square 1024x1024 full illustration with a background. The character stands in the lower middle, centered, about 60% of the canvas width, clearly readable even as a tiny thumbnail. Character: the gray pebble character with a tall red spiked mohawk, a gray punk jacket covered with safety pins and patches without text around its lower part, a beat-up red electric guitar at the lower right. Background: back alley with a brick wall covered in neon pink and yellow graffiti shapes without words, a hanging lamp, a flight case and a small amp. No text, no letters, no readable signs, no logos, no brand names, no real people.
```

### 1-3. 글램락 · API 생성 (그림 불필요)

```text
Cute chunky cartoon sticker style, thick dark plum outline (#2b2233), flat colors with one soft shade, subtle grain, playful rock-and-roll mood. Square 1024x1024 full illustration with a background. The character stands in the lower middle, centered, about 60% of the canvas width, clearly readable even as a tiny thumbnail. Character: the gray pebble character with huge fluffy golden 80s glam hair, star-shaped eye makeup (pink star around the left eye, blue star around the right eye), a shiny magenta sequin outfit around its lower part, glitter sparkles around. Background: glam rock stage with purple curtains, a disco ball, a big star-shaped marquee light and a round glowing stage. No text, no letters, no readable signs, no logos, no brand names, no real people.
```

### 1-4. 개러지록 · API 생성 (그림 불필요)

```text
Cute chunky cartoon sticker style, thick dark plum outline (#2b2233), flat colors with one soft shade, subtle grain, playful rock-and-roll mood. Square 1024x1024 full illustration with a background. The character stands in the lower middle, centered, about 60% of the canvas width, clearly readable even as a tiny thumbnail. Character: the gray pebble character with short messy dark brown hair, a blue denim jacket around its lower part, a small vintage guitar amplifier without logo at the lower right. Background: open garage with a warm bulb light, dusty amps, shelves of boxes and a guitar case. No text, no letters, no readable signs, no logos, no brand names, no real people.
```

### 1-5. 하드코어 · API 생성 (그림 불필요)

```text
Cute chunky cartoon sticker style, thick dark plum outline (#2b2233), flat colors with one soft shade, subtle grain, playful rock-and-roll mood. Square 1024x1024 full illustration with a background. The character stands in the lower middle, centered, about 60% of the canvas width, clearly readable even as a tiny thumbnail. Character: the gray pebble character with a red polka-dot bandana on the forehead, angry eyebrows, a wide open shouting mouth, a dark gray hoodie around its lower part, gripping a handheld microphone with a coiled cable at the lower right, comic impact bursts around. Background: small packed basement club, harsh white and red lights, crowd silhouettes with raised fists at the bottom edge. No text, no letters, no readable signs, no logos, no brand names, no real people.
```

### 1-6. 그런지 · API 생성 (그림 불필요)

```text
Cute chunky cartoon sticker style, thick dark plum outline (#2b2233), flat colors with one soft shade, subtle grain, playful rock-and-roll mood. Square 1024x1024 full illustration with a background. The character stands in the lower middle, centered, about 60% of the canvas width, clearly readable even as a tiny thumbnail. Character: the gray pebble character with long messy greasy brown hair with a center part, sleepy half-closed eyes, a red plaid flannel shirt around its lower part, a worn faded sunburst electric guitar at the lower right. Background: rainy gray city street at night with a chain-link fence, a street lamp and puddles, washed out colors. No text, no letters, no readable signs, no logos, no brand names, no real people.
```

### 1-7. 슈게이즈 · API 생성 (그림 불필요)

```text
Cute chunky cartoon sticker style, thick dark plum outline (#2b2233), flat colors with one soft shade, subtle grain, playful rock-and-roll mood. Square 1024x1024 full illustration with a background. The character stands in the lower middle, centered, about 60% of the canvas width, clearly readable even as a tiny thumbnail. Character: the gray pebble character with a lilac bob haircut and heavy bangs fully covering its eyes, a shy tiny smile, a guitar pedalboard with colorful pedals at the lower right. Background: dreamy stage drowned in pastel pink and purple fog with soft spotlights and faint amps. No text, no letters, no readable signs, no logos, no brand names, no real people.
```

### 1-8. 브릿팝 · API 생성 (그림 불필요)

```text
Cute chunky cartoon sticker style, thick dark plum outline (#2b2233), flat colors with one soft shade, subtle grain, playful rock-and-roll mood. Square 1024x1024 full illustration with a background. The character stands in the lower middle, centered, about 60% of the canvas width, clearly readable even as a tiny thumbnail. Character: the gray pebble character with a dark brown 90s mod bowl haircut, a cheeky smirk, an olive green mod parka around its lower part, a tambourine at the lower right. Background: sunny pub terrace with string lights and pint glasses, a red double-decker bus passing far behind, no landmarks. No text, no letters, no readable signs, no logos, no brand names, no real people.
```

### 1-9. 이모 · API 생성 (그림 불필요)

```text
Cute chunky cartoon sticker style, thick dark plum outline (#2b2233), flat colors with one soft shade, subtle grain, playful rock-and-roll mood. Square 1024x1024 full illustration with a background. The character stands in the lower middle, centered, about 60% of the canvas width, clearly readable even as a tiny thumbnail. Character: the gray pebble character with a black emo haircut and long side-swept fringe covering one eye, winged eyeliner, a sad frown, a black hoodie with a small black heart badge, a black diary with a lock at the lower right. Background: dark stage with a single pink spotlight and soft bokeh dots. No text, no letters, no readable signs, no logos, no brand names, no real people.
```

### 1-10. 프로그레시브록 · API 생성 (그림 불필요)

```text
Cute chunky cartoon sticker style, thick dark plum outline (#2b2233), flat colors with one soft shade, subtle grain, playful rock-and-roll mood. Square 1024x1024 full illustration with a background. The character stands in the lower middle, centered, about 60% of the canvas width, clearly readable even as a tiny thumbnail. Character: the gray pebble character wrapped in a deep purple wizard hooded cape with a pointed hood tip, the face visible, a serene smile, a double-neck electric guitar at the lower right. Background: deep space with ringed planets, swirling teal and orange nebula and stars. No text, no letters, no readable signs, no logos, no brand names, no real people.
```

### 1-11. 포크 · API 생성 (그림 불필요)

```text
Cute chunky cartoon sticker style, thick dark plum outline (#2b2233), flat colors with one soft shade, subtle grain, playful rock-and-roll mood. Square 1024x1024 full illustration with a background. The character stands in the lower middle, centered, about 60% of the canvas width, clearly readable even as a tiny thumbnail. Character: the gray pebble character with an olive green knit beanie with a pom-pom, a gentle smile, an acoustic guitar at the lower right. Background: campfire in a quiet pine forest at night, warm glow. No text, no letters, no readable signs, no logos, no brand names, no real people.
```

### 1-12. 락스 · 완료

```text
Cute chunky cartoon sticker style, thick dark plum outline (#2b2233), flat colors with one soft shade, subtle grain, playful rock-and-roll mood. Square 1024x1024 full illustration with a background. The character stands in the lower middle, centered, about 60% of the canvas width, clearly readable even as a tiny thumbnail. Character: a cute white plastic detergent bottle character with a blue cap and the same dot eyes and smile, holding a mop with a microphone taped on top, soap bubbles around. Plain label without any text, not resembling any real product. Background: spotless white bathroom tiles with soft mint light. No text, no letters, no readable signs, no logos, no brand names, no real people.
```

### 1-13. 락스타 · 완료

```text
Cute chunky cartoon sticker style, thick dark plum outline (#2b2233), flat colors with one soft shade, subtle grain, playful rock-and-roll mood. Square 1024x1024 full illustration with a background. The character stands in the lower middle, centered, about 60% of the canvas width, clearly readable even as a tiny thumbnail. Character: a lanky human-shaped cartoon punk rock star whose skin is gray pebble stone with darker speckles, a glossy highlight and a tiny crack, about 5 to 6 heads tall, short spiky dark hair, eyes shut, singing loudly into a microphone stand, right fist punched up to the sky, legs spread wide, black studded vest with patches over a white tank top, ripped black jeans, sneakers, a beat-up red electric guitar slung on the body. Background: dark concert stage with blue and orange spotlights, truss, a drum kit and crowd silhouettes with horns-up hands. No text, no letters, no readable signs, no logos, no brand names, no real people.
```

### 1-14. 나락 · 완료

```text
Cute chunky cartoon sticker style, thick dark plum outline (#2b2233), flat colors with one soft shade, subtle grain, playful rock-and-roll mood. Square 1024x1024 full illustration with a background. The character stands in the lower middle, centered, about 60% of the canvas width, clearly readable even as a tiny thumbnail. Character: the gray pebble character with black rectangular sunglasses and a nervous wavy mouth, camera flash bursts around. Background: tabloid newspaper collage with blurred unreadable text blocks and photo boxes, paparazzi cameras. No text, no letters, no readable signs, no logos, no brand names, no real people.
```

### 1-15. 탈락 · 완료

```text
Cute chunky cartoon sticker style, thick dark plum outline (#2b2233), flat colors with one soft shade, subtle grain, playful rock-and-roll mood. Square 1024x1024 full illustration with a background. The character stands in the lower middle, centered, about 60% of the canvas width, clearly readable even as a tiny thumbnail. Character: the gray pebble character with a shocked face (wide dot eyes, small open mouth), a big red X stamp mark at the lower right. Background: TV audition show stage with red X lights on the back wall, an empty judge desk and red alarm lights in the corners. No text, no letters, no readable signs, no logos, no brand names, no real people.
```

### 1-16. 추락 · 완료

```text
Cute chunky cartoon sticker style, thick dark plum outline (#2b2233), flat colors with one soft shade, subtle grain, playful rock-and-roll mood. Square 1024x1024 full illustration with a background. The character stands in the lower middle, centered, about 60% of the canvas width, clearly readable even as a tiny thumbnail. Character: the gray pebble character, slightly darker, with a jagged crack from the top, blank dazed eyes and a flat mouth, sitting at the bottom of the pit, large enough to read as a thumbnail. Background: deep dark pit seen from above, rocky walls, entirely grayscale. No text, no letters, no readable signs, no logos, no brand names, no real people.
```

### 1-17. 오락 · 완료

```text
Cute chunky cartoon sticker style, thick dark plum outline (#2b2233), flat colors with one soft shade, subtle grain, playful rock-and-roll mood. Square 1024x1024 full illustration with a background. The character stands in the lower middle, centered, about 60% of the canvas width, clearly readable even as a tiny thumbnail. Character: the gray pebble character with a purple gaming headset with a mic boom, a happy smile, a retro arcade joystick with a red ball top at the lower right. Background: neon retro arcade with game cabinets, purple and cyan glow. No text, no letters, no readable signs, no logos, no brand names, no real people.
```

### 1-18. 쾌락 · 완료

```text
Cute chunky cartoon sticker style, thick dark plum outline (#2b2233), flat colors with one soft shade, subtle grain, playful rock-and-roll mood. Square 1024x1024 full illustration with a background. The character stands in the lower middle, centered, about 60% of the canvas width, clearly readable even as a tiny thumbnail. Character: the gray pebble character with smug half-closed eyes, a thick gold chain necklace with a round coin medallion around its lower part, a champagne bottle without label spraying foam at the lower right, paper money bills without text falling around. Background: luxury party with a disco ball, confetti, an ice bucket and purple and gold glow. No text, no letters, no readable signs, no logos, no brand names, no real people.
```

### 1-19. 극락 · 완료

```text
Cute chunky cartoon sticker style, thick dark plum outline (#2b2233), flat colors with one soft shade, subtle grain, playful rock-and-roll mood. Square 1024x1024 full illustration with a background. The character stands in the lower middle, centered, about 60% of the canvas width, clearly readable even as a tiny thumbnail. Character: the gray pebble character with peacefully closed eyes and a calm smile, a glowing golden halo above, sitting in a big pink lotus flower. Background: serene lotus pond with lily pads, pink clouds and soft golden sun rays. No text, no letters, no readable signs, no logos, no brand names, no real people.
```

### 1-20. 도시락 · 완료

```text
Cute chunky cartoon sticker style, thick dark plum outline (#2b2233), flat colors with one soft shade, subtle grain, playful rock-and-roll mood. Square 1024x1024 full illustration with a background. The character stands in the lower middle, centered, about 60% of the canvas width, clearly readable even as a tiny thumbnail. Character: a stainless steel Korean lunch box character with the same dot eyes and smile on its lid, the lid half open showing rice, sausages, egg roll and broccoli. Background: cozy office desk by a window with afternoon light, a monitor, a plant, sticky notes and a coffee mug. No text, no letters, no readable signs, no logos, no brand names, no real people.
```

## 2. 진화 단계 캐릭터 (3)

플레이 화면에 나오는 캐릭터예요. 투명 배경이고, 돌 크기·위치는 기본 돌과 같아야 해요.

| 단계 | 파일명 | 상태 | 메모 |
|---|---|---|---|
| 돌멩이 (시작) | `stage__pebble.png` | 완료 |  |
| 자갈 (인디) | `stage__gravel.png` | 완료 |  |
| 짱돌 (언더그라운드, 액세서리 전) | `stage__boulder.png` | 완료 | 게임에서는 오디션 선택에 따라 아래 액세서리 버전 5종 중 하나가 보임. 이 이미지는 편집용 원본 |

### 돌멩이 (시작)

```text
Cute chunky cartoon sticker style, thick dark plum outline (#2b2233), flat colors with one soft shade, subtle grain, playful rock-and-roll mood. A cute round gray pebble character, wide soft oval, glossy highlight on the upper left, a few darker speckles, two small black dot eyes and a tiny curved smile, no arms, no legs. Transparent background. Character only, no background. No text, no letters, no readable signs, no logos, no brand names, no real people.
```

### 자갈 (인디)

```text
Cute chunky cartoon sticker style, thick dark plum outline (#2b2233), flat colors with one soft shade, subtle grain, playful rock-and-roll mood. The same pebble with a red bandana with white polka dots tied around the top, knot and tails on the right side. Transparent background. Character only, no background. No text, no letters, no readable signs, no logos, no brand names, no real people.
```

### 짱돌 (언더그라운드, 액세서리 전)

```text
Cute chunky cartoon sticker style, thick dark plum outline (#2b2233), flat colors with one soft shade, subtle grain, playful rock-and-roll mood. The same pebble with short messy dark brown hair, black rectangular sunglasses with a white glint, a tiny smile, and a beat-up red electric guitar tilted at the lower right. Transparent background. Character only, no background. No text, no letters, no readable signs, no logos, no brand names, no real people.
```

## 3. 짱돌 + 액세서리 (5)

2막 오디션에서 고른 의상에 따라 짱돌에 **작은 액세서리 하나**가 붙어요. 자갈의 반다나 정도 크기예요.

**만드는 법:** `stage__boulder.png`(짱돌)를 입력 이미지로 넣고 아래 프롬프트로 **편집**해요. 새로 생성하지 않아요.

| 오디션 선택 | 파일명 | 액세서리 | 상태 |
|---|---|---|---|
| 징 박힌 가죽재킷에 쇠사슬을 두른다 | `boulder__metal.png` | 징 가죽 초커 (메탈) | 완료 |
| 옷핀을 잔뜩 꽂은 재킷을 직접 만든다 | `boulder__punk.png` | 옷핀·체크 패치 (펑크) | 완료 |
| 반짝이 스팽글 의상에 통굽 부츠를 신는다 | `boulder__glam.png` | 핑크 깃털 목도리 (글램) | 완료 |
| 찢어진 체크 플란넬 셔츠를 대충 걸친다 | `boulder__grunge.png` | 허리에 묶은 체크 셔츠 (그런지) | 완료 |
| 검은 후드티를 입고 앞머리로 눈을 가린다 | `boulder__emo.png` | 검은 하트 배지 (이모) | 완료 |

### 짱돌 + 징 가죽 초커 (메탈)

```text
Edit the attached image. Keep everything exactly the same: the pebble's size, shape, position, hair, sunglasses, smile and guitar. Only add one small accessory: a black leather choker with silver studs wrapped around the lower part of the pebble. Same art style, thick dark plum outline. Transparent background. Character only, no background. No text, no letters, no readable signs, no logos, no brand names, no real people.
```

### 짱돌 + 옷핀·체크 패치 (펑크)

```text
Edit the attached image. Keep everything exactly the same: the pebble's size, shape, position, hair, sunglasses, smile and guitar. Only add one small accessory: one big silver safety pin and a small black-and-white checkered patch stuck on the left side of the pebble. Same art style, thick dark plum outline. Transparent background. Character only, no background. No text, no letters, no readable signs, no logos, no brand names, no real people.
```

### 짱돌 + 핑크 깃털 목도리 (글램)

```text
Edit the attached image. Keep everything exactly the same: the pebble's size, shape, position, hair, sunglasses, smile and guitar. Only add one small accessory: a fluffy hot pink feather boa draped around the bottom of the pebble. Same art style, thick dark plum outline. Transparent background. Character only, no background. No text, no letters, no readable signs, no logos, no brand names, no real people.
```

### 짱돌 + 허리에 묶은 체크 셔츠 (그런지)

```text
Edit the attached image. Keep everything exactly the same: the pebble's size, shape, position, hair, sunglasses, smile and guitar. Only add one small accessory: a red plaid flannel shirt tied around the bottom of the pebble like a waist tie, sleeves knotted in front. Same art style, thick dark plum outline. Transparent background. Character only, no background. No text, no letters, no readable signs, no logos, no brand names, no real people.
```

### 짱돌 + 검은 하트 배지 (이모)

```text
Edit the attached image. Keep everything exactly the same: the pebble's size, shape, position, hair, sunglasses, smile and guitar. Only add one small accessory: a small black heart pin badge and a black studded band on the left side of the pebble. Same art style, thick dark plum outline. Transparent background. Character only, no background. No text, no letters, no readable signs, no logos, no brand names, no real people.
```
