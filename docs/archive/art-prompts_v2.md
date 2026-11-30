# 락스타 키우기 · 이미지 프롬프트 모음

`data/art-assets.json`에서 자동 생성한 문서예요. 수정은 JSON에서 하고 `node tools/export-art-prompts.mjs`로 다시 만들어요.

- **캐릭터:** 투명 배경. 입력 이미지가 있는 항목은 **그 이미지를 넣고 "편집"으로** 만들어요. 새로 생성하면 돌 비율이 달라져요.
- **배경:** 1024×1024 불투명. 캐릭터 없이 배경만.
- **이펙트:** 투명 배경. 가장자리 위주, 가운데는 비우기.

## 진행 단계 캐릭터

### 1. 돌멩이 (시작)

- 파일명: `char__pebble.png` · 상태: 받음
- 입력 이미지: 없음 (새로 생성)

```text
Cute chunky cartoon sticker style, thick dark plum outline (#2b2233), flat colors with one soft shade, subtle grain, playful rock-and-roll mood. A cute round gray pebble character, wide soft oval, glossy highlight on the upper left, a few darker speckles, two small black dot eyes and a tiny curved smile, no arms, no legs. Centered, sitting in the lower middle of a 1024x1024 canvas, about 60% of the canvas width. Transparent background. No text, no letters, no logos, no brand names, no real people.
```

### 2. 자갈 (인디)

- 파일명: `char__gravel.png` · 상태: 받음
- 입력 이미지: `char__pebble.png` (돌멩이 (시작))

```text
Edit the attached image. Keep the pebble body exactly the same size, shape, color, texture, position and outline. Keep the same art style. Add a red bandana with white polka dots tied around the top of the pebble, knot and tails on the right side. Transparent background. No text, no letters, no logos, no brand names, no real people.
```

### 3. 짱돌 (언더그라운드, 의상 입히기 전)

- 파일명: `char__boulder.png` · 상태: 받음
- 입력 이미지: `char__gravel.png` (자갈 (인디))
- 메모: 게임에는 직접 안 나오고, 의상 5종을 만들 때 입력 이미지로 씀

```text
Edit the attached image. Keep the pebble body exactly the same size, shape, color, texture, position and outline. Keep the same art style. Replace the bandana with short messy dark brown hair with a jagged fringe. Add black rectangular sunglasses with a white glint over the eyes, keep the tiny smile. Add a beat-up red electric guitar with sticker marks, tilted at the lower right. Transparent background. No text, no letters, no logos, no brand names, no real people.
```

## 짱돌 + 2막 의상 (5종)

### 4. 짱돌 + 징 가죽재킷

- 파일명: `char__boulder_studded_leather.png` · 상태: 필요
- 입력 이미지: `char__boulder.png` (짱돌 (언더그라운드, 의상 입히기 전))

```text
Edit the attached image. Keep the pebble body exactly the same size, shape, color, texture, position and outline. Keep the same art style. Keep the hair, sunglasses, face and guitar exactly as they are. Only dress the bottom 40% of the pebble in a black studded leather jacket with silver studs and a small chain; the outfit must stay below the mouth and behind the guitar. Transparent background. No text, no letters, no logos, no brand names, no real people.
```

### 5. 짱돌 + 옷핀 펑크 재킷

- 파일명: `char__boulder_safety_pin_jacket.png` · 상태: 필요
- 입력 이미지: `char__boulder.png` (짱돌 (언더그라운드, 의상 입히기 전))

```text
Edit the attached image. Keep the pebble body exactly the same size, shape, color, texture, position and outline. Keep the same art style. Keep the hair, sunglasses, face and guitar exactly as they are. Only dress the bottom 40% of the pebble in a gray punk jacket covered with safety pins and patches without text; the outfit must stay below the mouth and behind the guitar. Transparent background. No text, no letters, no logos, no brand names, no real people.
```

### 6. 짱돌 + 스팽글 의상

- 파일명: `char__boulder_sequin.png` · 상태: 필요
- 입력 이미지: `char__boulder.png` (짱돌 (언더그라운드, 의상 입히기 전))

```text
Edit the attached image. Keep the pebble body exactly the same size, shape, color, texture, position and outline. Keep the same art style. Keep the hair, sunglasses, face and guitar exactly as they are. Only dress the bottom 40% of the pebble in a shiny magenta sequin outfit with two small gold star sparkles; the outfit must stay below the mouth and behind the guitar. Transparent background. No text, no letters, no logos, no brand names, no real people.
```

### 7. 짱돌 + 플란넬 셔츠

- 파일명: `char__boulder_flannel.png` · 상태: 필요
- 입력 이미지: `char__boulder.png` (짱돌 (언더그라운드, 의상 입히기 전))

```text
Edit the attached image. Keep the pebble body exactly the same size, shape, color, texture, position and outline. Keep the same art style. Keep the hair, sunglasses, face and guitar exactly as they are. Only dress the bottom 40% of the pebble in a red plaid flannel shirt with chest pockets; the outfit must stay below the mouth and behind the guitar. Transparent background. No text, no letters, no logos, no brand names, no real people.
```

### 8. 짱돌 + 검은 후드티

- 파일명: `char__boulder_black_hoodie.png` · 상태: 필요
- 입력 이미지: `char__boulder.png` (짱돌 (언더그라운드, 의상 입히기 전))

```text
Edit the attached image. Keep the pebble body exactly the same size, shape, color, texture, position and outline. Keep the same art style. Keep the hair, sunglasses, face and guitar exactly as they are. Only dress the bottom 40% of the pebble in a black zip hoodie with a small black heart badge; the outfit must stay below the mouth and behind the guitar. Transparent background. No text, no letters, no logos, no brand names, no real people.
```

## 최종 진화 캐릭터 (20종)

### 9. 메탈

- 파일명: `char__metal.png` · 상태: 필요
- 입력 이미지: `char__pebble.png` (돌멩이 (시작))

```text
Edit the attached image. Keep the pebble body exactly the same size, shape, color, texture, position and outline. Keep the same art style. Heavy metal rocker: long straight black hair covering the top and falling down both sides, fierce dot eyes, black studded leather jacket with silver studs and a small chain on the bottom 40% of the pebble, a black-and-red flying-V electric guitar tilted at the lower right. Transparent background. No text, no letters, no logos, no brand names, no real people.
```

### 10. 펑크

- 파일명: `char__punk.png` · 상태: 받음
- 입력 이미지: `char__pebble.png` (돌멩이 (시작))

```text
Edit the attached image. Keep the pebble body exactly the same size, shape, color, texture, position and outline. Keep the same art style. Punk rocker: tall red spiked mohawk with five sharp spikes, gray punk jacket covered with safety pins and patches without text on the bottom 40% of the pebble, a beat-up red electric guitar with sticker marks tilted at the lower right. Transparent background. No text, no letters, no logos, no brand names, no real people.
```

### 11. 글램락

- 파일명: `char__glam.png` · 상태: 필요
- 입력 이미지: `char__pebble.png` (돌멩이 (시작))

```text
Edit the attached image. Keep the pebble body exactly the same size, shape, color, texture, position and outline. Keep the same art style. Glam rock star: huge fluffy golden 80s glam hair with cloud-like volume, star-shaped eye makeup (pink star around the left eye, blue star around the right eye) with small dot pupils, shiny magenta sequin outfit on the bottom 40% of the pebble. Transparent background. No text, no letters, no logos, no brand names, no real people.
```

### 12. 개러지록

- 파일명: `char__garage.png` · 상태: 필요
- 입력 이미지: `char__pebble.png` (돌멩이 (시작))

```text
Edit the attached image. Keep the pebble body exactly the same size, shape, color, texture, position and outline. Keep the same art style. Garage rocker: short messy dark brown hair with a jagged fringe, blue denim jacket on the bottom 40% of the pebble, a small vintage guitar amplifier without logo at the lower right. Transparent background. No text, no letters, no logos, no brand names, no real people.
```

### 13. 하드코어

- 파일명: `char__hardcore.png` · 상태: 필요
- 입력 이미지: `char__pebble.png` (돌멩이 (시작))

```text
Edit the attached image. Keep the pebble body exactly the same size, shape, color, texture, position and outline. Keep the same art style. Hardcore shouter: red bandana with white dots tied around the forehead, angry eyebrows, wide open shouting mouth, dark gray hoodie on the bottom 40% of the pebble, a handheld microphone with a coiled cable at the lower right. Transparent background. No text, no letters, no logos, no brand names, no real people.
```

### 14. 그런지

- 파일명: `char__grunge.png` · 상태: 필요
- 입력 이미지: `char__pebble.png` (돌멩이 (시작))

```text
Edit the attached image. Keep the pebble body exactly the same size, shape, color, texture, position and outline. Keep the same art style. Grunge musician: long messy greasy brown hair with a center part falling down both sides, sleepy half-closed dot eyes, red plaid flannel shirt on the bottom 40% of the pebble, a worn faded sunburst electric guitar tilted at the lower right. Transparent background. No text, no letters, no logos, no brand names, no real people.
```

### 15. 슈게이즈

- 파일명: `char__shoegaze.png` · 상태: 필요
- 입력 이미지: `char__pebble.png` (돌멩이 (시작))

```text
Edit the attached image. Keep the pebble body exactly the same size, shape, color, texture, position and outline. Keep the same art style. Shoegaze musician: lilac bob haircut with heavy bangs fully covering the eyes, shy tiny smile, a guitar pedalboard with colorful effect pedals at the lower right. Transparent background. No text, no letters, no logos, no brand names, no real people.
```

### 16. 브릿팝

- 파일명: `char__britpop.png` · 상태: 필요
- 입력 이미지: `char__pebble.png` (돌멩이 (시작))

```text
Edit the attached image. Keep the pebble body exactly the same size, shape, color, texture, position and outline. Keep the same art style. Britpop singer: dark brown 90s mod bowl haircut, cheeky smirk, olive green mod parka on the bottom 40% of the pebble, a tambourine with metal jingles at the lower right. Transparent background. No text, no letters, no logos, no brand names, no real people.
```

### 17. 이모

- 파일명: `char__emo.png` · 상태: 필요
- 입력 이미지: `char__pebble.png` (돌멩이 (시작))

```text
Edit the attached image. Keep the pebble body exactly the same size, shape, color, texture, position and outline. Keep the same art style. Emo kid: black emo haircut with a long side-swept fringe covering one eye, the visible eye with thick black winged eyeliner, tiny sad smile, black zip hoodie with a small black heart badge on the bottom 40% of the pebble, a black diary with a small lock at the lower right. Transparent background. No text, no letters, no logos, no brand names, no real people.
```

### 18. 프로그레시브록

- 파일명: `char__prog.png` · 상태: 필요
- 입력 이미지: `char__pebble.png` (돌멩이 (시작))

```text
Edit the attached image. Keep the pebble body exactly the same size, shape, color, texture, position and outline. Keep the same art style. Progressive rock wizard: deep purple wizard-like hooded cape draped around the whole pebble with a pointed hood tip, the face still visible, serene smile, a double-neck electric guitar tilted at the lower right. Transparent background. No text, no letters, no logos, no brand names, no real people.
```

### 19. 포크

- 파일명: `char__folk.png` · 상태: 필요
- 입력 이미지: `char__pebble.png` (돌멩이 (시작))

```text
Edit the attached image. Keep the pebble body exactly the same size, shape, color, texture, position and outline. Keep the same art style. Folk singer: olive green knit beanie with a folded brim and a pom-pom, gentle smile, an acoustic guitar with warm wood finish tilted at the lower right. Transparent background. No text, no letters, no logos, no brand names, no real people.
```

### 20. 락스

- 파일명: `char__rocks.png` · 상태: 필요
- 입력 이미지: `char__pebble.png` (돌멩이 (시작))

```text
Edit the attached image. Keep the pebble body exactly the same size, shape, color, texture, position and outline. Keep the same art style. Bleach the pebble pure white with pale mint shading and tiny sparkles, squeaky clean, proud smile. The pebble wears a generic white plastic detergent bottle like a costume, with a blue cap on top and a round opening where the face shows through; plain blank label, not resembling any real product. A mop used as a microphone stand with a microphone taped on top, at the lower right. Transparent background. No text, no letters, no logos, no brand names, no real people.
```

### 21. 락스타 (실사 예외)

- 파일명: `char__rockstar.png` · 상태: 필요
- 입력 이미지: 없음 (새로 생성)
- 메모: 여성 버전: 'sharp handsome features, swept black hair' → 'stunning beautiful features, long swept black hair'. 2~3장 중 선택

```text
Hyper-realistic glamorous fictional human rock star, upper body, sharp handsome features, swept black hair, black tailored jacket over an open white shirt, holding an electric guitar, wearing a thin silver chain necklace with a small gray cartoon pebble pendant clearly visible on the chest. Dramatic stage lighting on the figure only. Intentionally realistic, NOT cartoon. Fictional person, not resembling any real celebrity. Centered, upper body fills the lower 85% of a 1024x1024 canvas. Transparent background. No text, no letters, no logos, no brand names, no real people.
```

### 22. 나락

- 파일명: `char__nadak.png` · 상태: 필요
- 입력 이미지: `char__pebble.png` (돌멩이 (시작))
- 메모: 흑백은 게임 코드에서 처리. 컬러로 그려도 됨

```text
Edit the attached image. Keep the pebble body exactly the same size, shape, color, texture, position and outline. Keep the same art style. Make the pebble slightly darker gray with a jagged crack running down from the top, blank dazed dot eyes, flat mouth, a tiny sweat drop. Nothing else. Transparent background. No text, no letters, no logos, no brand names, no real people.
```

### 23. 탈락

- 파일명: `char__talrak.png` · 상태: 필요
- 입력 이미지: `char__pebble.png` (돌멩이 (시작))

```text
Edit the attached image. Keep the pebble body exactly the same size, shape, color, texture, position and outline. Keep the same art style. Shocked expression: wide dot eyes, small open mouth, a sweat drop. A big red X stamp mark slapped on the lower right of the pebble. Transparent background. No text, no letters, no logos, no brand names, no real people.
```

### 24. 추락

- 파일명: `char__churak.png` · 상태: 필요
- 입력 이미지: `char__pebble.png` (돌멩이 (시작))

```text
Edit the attached image. Keep the pebble body exactly the same size, shape, color, texture, position and outline. Keep the same art style. Caught in a scandal: black rectangular sunglasses with a white glint over the eyes, awkward tiny smile, a sweat drop, the pebble slightly hunched as if hiding. Transparent background. No text, no letters, no logos, no brand names, no real people.
```

### 25. 오락

- 파일명: `char__orak.png` · 상태: 필요
- 입력 이미지: `char__pebble.png` (돌멩이 (시작))

```text
Edit the attached image. Keep the pebble body exactly the same size, shape, color, texture, position and outline. Keep the same art style. Gamer: purple gaming headset with ear cups and a mic boom on top of the pebble, focused eyes, a retro arcade joystick with a red ball top at the lower right. Transparent background. No text, no letters, no logos, no brand names, no real people.
```

### 26. 쾌락

- 파일명: `char__kwerak.png` · 상태: 필요
- 입력 이미지: `char__pebble.png` (돌멩이 (시작))

```text
Edit the attached image. Keep the pebble body exactly the same size, shape, color, texture, position and outline. Keep the same art style. Living in luxury: smug half-closed eyes, thick gold chain necklace with a round coin medallion hanging on the lower part of the pebble, a champagne bottle without label spraying foam at the lower right. Transparent background. No text, no letters, no logos, no brand names, no real people.
```

### 27. 극락

- 파일명: `char__geukrak.png` · 상태: 필요
- 입력 이미지: `char__pebble.png` (돌멩이 (시작))

```text
Edit the attached image. Keep the pebble body exactly the same size, shape, color, texture, position and outline. Keep the same art style. At total peace: peacefully closed curved eyes, calm tiny smile, a glowing golden halo ring floating just above the pebble. Transparent background. No text, no letters, no logos, no brand names, no real people.
```

### 28. 도시락

- 파일명: `char__dosirak.png` · 상태: 필요
- 입력 이미지: `char__pebble.png` (돌멩이 (시작))

```text
Edit the attached image. Keep the pebble body exactly the same size, shape, color, texture, position and outline. Keep the same art style. Office worker: content tiny smile, a blue lanyard with a blank white ID badge hanging on the lower part of the pebble, a Korean stainless steel lunch box with sausage side dish at the lower right. Transparent background. No text, no letters, no logos, no brand names, no real people.
```

## 배경 (엔딩별)

### 불타는 메탈 무대 · 메탈

- 파일명: `bg__metal_stage.png` · 상태: 필요

```text
Cute chunky cartoon sticker style, thick dark plum outline (#2b2233), flat colors with one soft shade, subtle grain, playful rock-and-roll mood. Background: heavy metal concert stage with iron truss, red and orange lights, smoke, amp stacks on both sides, dark dramatic mood. Square 1024x1024 background scene only, no characters. Keep the lower center calm and uncluttered because a character will stand there. No text, no letters, no readable signs, no logos, no brand names, no real people.
```

### 그래피티 골목 · 펑크

- 파일명: `bg__graffiti.png` · 상태: 받음 (저해상도, 최종본 필요)

```text
Cute chunky cartoon sticker style, thick dark plum outline (#2b2233), flat colors with one soft shade, subtle grain, playful rock-and-roll mood. Background: back alley with a brick wall covered in neon pink and yellow graffiti shapes without words, a hanging lamp, a flight case and a small amp. Square 1024x1024 background scene only, no characters. Keep the lower center calm and uncluttered because a character will stand there. No text, no letters, no readable signs, no logos, no brand names, no real people.
```

### 글램 무대 · 글램락

- 파일명: `bg__glam_stage.png` · 상태: 받음 (저해상도, 최종본 필요)

```text
Cute chunky cartoon sticker style, thick dark plum outline (#2b2233), flat colors with one soft shade, subtle grain, playful rock-and-roll mood. Background: glam rock stage with purple curtains, a disco ball, a big star-shaped marquee light and a round glowing stage. Square 1024x1024 background scene only, no characters. Keep the lower center calm and uncluttered because a character will stand there. No text, no letters, no readable signs, no logos, no brand names, no real people.
```

### 차고 · 개러지록

- 파일명: `bg__garage.png` · 상태: 받음 (저해상도, 최종본 필요)

```text
Cute chunky cartoon sticker style, thick dark plum outline (#2b2233), flat colors with one soft shade, subtle grain, playful rock-and-roll mood. Background: open garage with a warm bulb light, dusty amps, shelves of boxes and a guitar case. Square 1024x1024 background scene only, no characters. Keep the lower center calm and uncluttered because a character will stand there. No text, no letters, no readable signs, no logos, no brand names, no real people.
```

### 하드코어 클럽 · 하드코어

- 파일명: `bg__hardcore_club.png` · 상태: 필요

```text
Cute chunky cartoon sticker style, thick dark plum outline (#2b2233), flat colors with one soft shade, subtle grain, playful rock-and-roll mood. Background: small packed basement club, low ceiling, harsh white and red lights, crowd silhouettes with raised fists at the bottom edge, high contrast. Square 1024x1024 background scene only, no characters. Keep the lower center calm and uncluttered because a character will stand there. No text, no letters, no readable signs, no logos, no brand names, no real people.
```

### 비 오는 도시 · 그런지

- 파일명: `bg__rainy_city.png` · 상태: 받음 (저해상도, 최종본 필요)

```text
Cute chunky cartoon sticker style, thick dark plum outline (#2b2233), flat colors with one soft shade, subtle grain, playful rock-and-roll mood. Background: rainy gray city street at night, a chain-link fence, a street lamp, puddles, washed out colors. Square 1024x1024 background scene only, no characters. Keep the lower center calm and uncluttered because a character will stand there. No text, no letters, no readable signs, no logos, no brand names, no real people.
```

### 몽환 안개 무대 · 슈게이즈

- 파일명: `bg__shoegaze_haze.png` · 상태: 받음 (저해상도, 최종본 필요)

```text
Cute chunky cartoon sticker style, thick dark plum outline (#2b2233), flat colors with one soft shade, subtle grain, playful rock-and-roll mood. Background: dreamy stage drowned in pastel pink and purple fog, soft spotlights, amps faintly visible, a pedalboard on the floor. Square 1024x1024 background scene only, no characters. Keep the lower center calm and uncluttered because a character will stand there. No text, no letters, no readable signs, no logos, no brand names, no real people.
```

### 런던 강변 · 브릿팝

- 파일명: `bg__london.png` · 상태: 받음 (저해상도, 최종본 필요)
- 메모: 실제 랜드마크(빅벤)가 들어감. 문제 되면 펍 테라스로 교체

```text
Cute chunky cartoon sticker style, thick dark plum outline (#2b2233), flat colors with one soft shade, subtle grain, playful rock-and-roll mood. Background: riverside street of a classic British-style city at sunset, a street lamp, a red double-decker bus, a clock tower silhouette. Square 1024x1024 background scene only, no characters. Keep the lower center calm and uncluttered because a character will stand there. No text, no letters, no readable signs, no logos, no brand names, no real people.
```

### 이모 방 · 이모

- 파일명: `bg__emo_room.png` · 상태: 받음 (저해상도, 최종본 필요)

```text
Cute chunky cartoon sticker style, thick dark plum outline (#2b2233), flat colors with one soft shade, subtle grain, playful rock-and-roll mood. Background: dim pink and purple bedroom floor with an open diary, headphones, a polaroid and a pen. Square 1024x1024 background scene only, no characters. Keep the lower center calm and uncluttered because a character will stand there. No text, no letters, no readable signs, no logos, no brand names, no real people.
```

### 우주 · 프로그레시브록

- 파일명: `bg__cosmic.png` · 상태: 받음 (저해상도, 최종본 필요)

```text
Cute chunky cartoon sticker style, thick dark plum outline (#2b2233), flat colors with one soft shade, subtle grain, playful rock-and-roll mood. Background: deep space with a ringed planet, small moons, stars and a rocky moon surface at the bottom. Square 1024x1024 background scene only, no characters. Keep the lower center calm and uncluttered because a character will stand there. No text, no letters, no readable signs, no logos, no brand names, no real people.
```

### 숲속 모닥불 · 포크

- 파일명: `bg__campfire.png` · 상태: 받음 (저해상도, 최종본 필요)

```text
Cute chunky cartoon sticker style, thick dark plum outline (#2b2233), flat colors with one soft shade, subtle grain, playful rock-and-roll mood. Background: campfire in a quiet forest at night, a tent, string lights, a lantern, warm glow. Square 1024x1024 background scene only, no characters. Keep the lower center calm and uncluttered because a character will stand there. No text, no letters, no readable signs, no logos, no brand names, no real people.
```

### 새하얀 욕실 타일 · 락스

- 파일명: `bg__white_tiles.png` · 상태: 필요

```text
Cute chunky cartoon sticker style, thick dark plum outline (#2b2233), flat colors with one soft shade, subtle grain, playful rock-and-roll mood. Background: spotless white bathroom tiles, soft mint light, a few soap bubbles, sparkling clean. Square 1024x1024 background scene only, no characters. Keep the lower center calm and uncluttered because a character will stand there. No text, no letters, no readable signs, no logos, no brand names, no real people.
```

### 스타디움 무대 · 락스타

- 파일명: `bg__stadium.png` · 상태: 받음 (저해상도, 최종본 필요)

```text
Cute chunky cartoon sticker style, thick dark plum outline (#2b2233), flat colors with one soft shade, subtle grain, playful rock-and-roll mood. Background: huge stadium concert stage, blue and orange spotlights, drum kit, speakers, cheering crowd silhouettes at the bottom. Square 1024x1024 background scene only, no characters. Keep the lower center calm and uncluttered because a character will stand there. No text, no letters, no readable signs, no logos, no brand names, no real people.
```

### 끝없는 구덩이 · 나락

- 파일명: `bg__pit.png` · 상태: 필요

```text
Cute chunky cartoon sticker style, thick dark plum outline (#2b2233), flat colors with one soft shade, subtle grain, playful rock-and-roll mood. Background: the bottom of a deep dark pit seen from inside, rocky walls rising up, a tiny circle of light far above, gloomy. Square 1024x1024 background scene only, no characters. Keep the lower center calm and uncluttered because a character will stand there. No text, no letters, no readable signs, no logos, no brand names, no real people.
```

### 오디션 무대 · 탈락

- 파일명: `bg__audition_stage.png` · 상태: 필요

```text
Cute chunky cartoon sticker style, thick dark plum outline (#2b2233), flat colors with one soft shade, subtle grain, playful rock-and-roll mood. Background: TV audition show stage, giant red X lights on the back wall, an empty judge desk with three chairs. Square 1024x1024 background scene only, no characters. Keep the lower center calm and uncluttered because a character will stand there. No text, no letters, no readable signs, no logos, no brand names, no real people.
```

### 가십 신문 · 추락

- 파일명: `bg__news_headline.png` · 상태: 필요

```text
Cute chunky cartoon sticker style, thick dark plum outline (#2b2233), flat colors with one soft shade, subtle grain, playful rock-and-roll mood. Background: tabloid newspaper collage with blurred unreadable text blocks and photo boxes, yellow and red accents, paparazzi mood. Square 1024x1024 background scene only, no characters. Keep the lower center calm and uncluttered because a character will stand there. No text, no letters, no readable signs, no logos, no brand names, no real people.
```

### 네온 오락실 · 오락

- 파일명: `bg__arcade.png` · 상태: 필요

```text
Cute chunky cartoon sticker style, thick dark plum outline (#2b2233), flat colors with one soft shade, subtle grain, playful rock-and-roll mood. Background: neon retro arcade with game cabinets, purple and cyan glow, checkered floor. Square 1024x1024 background scene only, no characters. Keep the lower center calm and uncluttered because a character will stand there. No text, no letters, no readable signs, no logos, no brand names, no real people.
```

### 샴페인 파티 · 쾌락

- 파일명: `bg__party.png` · 상태: 받음 (저해상도, 최종본 필요)

```text
Cute chunky cartoon sticker style, thick dark plum outline (#2b2233), flat colors with one soft shade, subtle grain, playful rock-and-roll mood. Background: luxury party with a disco ball, confetti, a champagne bottle in an ice bucket and a glass, purple and gold glow. Square 1024x1024 background scene only, no characters. Keep the lower center calm and uncluttered because a character will stand there. No text, no letters, no readable signs, no logos, no brand names, no real people.
```

### 연꽃 연못 · 극락

- 파일명: `bg__lotus_pond.png` · 상태: 필요

```text
Cute chunky cartoon sticker style, thick dark plum outline (#2b2233), flat colors with one soft shade, subtle grain, playful rock-and-roll mood. Background: serene lotus pond with soft morning light, floating petals, pastel cream, pink and green. Square 1024x1024 background scene only, no characters. Keep the lower center calm and uncluttered because a character will stand there. No text, no letters, no readable signs, no logos, no brand names, no real people.
```

### 사무실 책상 · 도시락

- 파일명: `bg__office.png` · 상태: 받음 (저해상도, 최종본 필요)

```text
Cute chunky cartoon sticker style, thick dark plum outline (#2b2233), flat colors with one soft shade, subtle grain, playful rock-and-roll mood. Background: cozy office desk by a window with afternoon light, a monitor, a plant, a mug and books. Square 1024x1024 background scene only, no characters. Keep the lower center calm and uncluttered because a character will stand there. No text, no letters, no readable signs, no logos, no brand names, no real people.
```

## 이펙트 (선택)

없어도 게임은 돌아가요. 있으면 엔딩 화면이 더 살아나요.

### 불꽃 · 메탈 · 캐릭터 뒤

- 파일명: `effect__fire.png`

```text
Cute chunky cartoon sticker style, thick dark plum outline (#2b2233), flat colors with one soft shade, subtle grain, playful rock-and-roll mood. Effect: cartoon flames rising along the bottom and both side edges. Transparent background. Effect only, no character. Keep the center area (x 205-830, y 300-900) empty; place the effect around the edges.
```

### 글리터 · 글램락 · 캐릭터 앞

- 파일명: `effect__glitter.png`

```text
Cute chunky cartoon sticker style, thick dark plum outline (#2b2233), flat colors with one soft shade, subtle grain, playful rock-and-roll mood. Effect: glitter and star sparkles scattered around the edges. Transparent background. Effect only, no character. Keep the center area (x 205-830, y 300-900) empty; place the effect around the edges.
```

### 충격 효과 · 하드코어 · 캐릭터 앞

- 파일명: `effect__mosh.png`

```text
Cute chunky cartoon sticker style, thick dark plum outline (#2b2233), flat colors with one soft shade, subtle grain, playful rock-and-roll mood. Effect: comic-style impact bursts around the edges. Transparent background. Effect only, no character. Keep the center area (x 205-830, y 300-900) empty; place the effect around the edges.
```

### 몽환 안개 · 슈게이즈 · 캐릭터 앞

- 파일명: `effect__haze.png`

```text
Cute chunky cartoon sticker style, thick dark plum outline (#2b2233), flat colors with one soft shade, subtle grain, playful rock-and-roll mood. Effect: dreamy pastel pink and blue haze drifting along the top and bottom edges. Transparent background. Effect only, no character. Keep the center area (x 205-830, y 300-900) empty; place the effect around the edges.
```

### 비눗방울 · 락스 · 캐릭터 앞

- 파일명: `effect__bubbles.png`

```text
Cute chunky cartoon sticker style, thick dark plum outline (#2b2233), flat colors with one soft shade, subtle grain, playful rock-and-roll mood. Effect: floating soap bubbles around the edges. Transparent background. Effect only, no character. Keep the center area (x 205-830, y 300-900) empty; place the effect around the edges.
```

### 스포트라이트 · 락스타 · 캐릭터 앞

- 파일명: `effect__spotlight.png`

```text
Cute chunky cartoon sticker style, thick dark plum outline (#2b2233), flat colors with one soft shade, subtle grain, playful rock-and-roll mood. Effect: two soft white stage spotlight beams coming down from the top corners. Transparent background. Effect only, no character. Keep the center area (x 205-830, y 300-900) empty; place the effect around the edges.
```

### 탈락 버저 · 탈락 · 캐릭터 앞

- 파일명: `effect__buzzer.png`

```text
Cute chunky cartoon sticker style, thick dark plum outline (#2b2233), flat colors with one soft shade, subtle grain, playful rock-and-roll mood. Effect: red alarm buzzer light flashes in the four corners. Transparent background. Effect only, no character. Keep the center area (x 205-830, y 300-900) empty; place the effect around the edges.
```

### 카메라 플래시 · 추락 · 캐릭터 앞

- 파일명: `effect__camera_flash.png`

```text
Cute chunky cartoon sticker style, thick dark plum outline (#2b2233), flat colors with one soft shade, subtle grain, playful rock-and-roll mood. Effect: paparazzi camera flash bursts around the edges. Transparent background. Effect only, no character. Keep the center area (x 205-830, y 300-900) empty; place the effect around the edges.
```

### 돈 비 · 쾌락 · 캐릭터 앞

- 파일명: `effect__money_rain.png`

```text
Cute chunky cartoon sticker style, thick dark plum outline (#2b2233), flat colors with one soft shade, subtle grain, playful rock-and-roll mood. Effect: falling green paper money bills without readable text around the edges. Transparent background. Effect only, no character. Keep the center area (x 205-830, y 300-900) empty; place the effect around the edges.
```

### 후광 · 극락 · 캐릭터 뒤

- 파일명: `effect__soft_glow.png`

```text
Cute chunky cartoon sticker style, thick dark plum outline (#2b2233), flat colors with one soft shade, subtle grain, playful rock-and-roll mood. Effect: soft white radial glow with small sparkles. Transparent background. Effect only, no character. Keep the center area (x 205-830, y 300-900) empty; place the effect around the edges.
```

### 황금 오라 · (보너스) 미니게임 2개 모두 S · 캐릭터 뒤

- 파일명: `effect__golden_aura.png`

```text
Cute chunky cartoon sticker style, thick dark plum outline (#2b2233), flat colors with one soft shade, subtle grain, playful rock-and-roll mood. Effect: golden radial aura glow centered behind where the character stands. Transparent background. Effect only, no character. Keep the center area (x 205-830, y 300-900) empty; place the effect around the edges.
```
