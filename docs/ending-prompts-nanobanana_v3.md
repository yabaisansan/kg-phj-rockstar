# 엔딩 일러스트 · 나노 바나나(Flow)용 프롬프트 (v3)

`data/art-assets.json`에서 자동 생성한 문서예요. `node tools/export-art-prompts.mjs`로 다시 만들어요.

**쓰는 법**

1. 비율은 화면에서 **1:1(정사각형)**로 골라요.
2. **참고 이미지를 같이 넣어요.** 돌멩이 엔딩은 `assets/art/stage__pebble.png` + 화풍 기준이 될 완성 시안 1장(예: 극락). 락스타·락스·도시락은 화풍 기준 시안만.
3. 프롬프트 = **공통 프롬프트 + 엔딩별 프롬프트**. 공통을 먼저 붙여 넣고, 한 칸 띄운 뒤 엔딩별 코드박스를 이어 붙여요.
4. 글자가 생기면 "시안 고치기"로 한 번 더 편집해요. 결과는 `assets/raw/`에 넣고 어떤 엔딩인지 알려주세요.

> 장르 엔딩 11개는 게임이 OpenAI API로 조합 생성해요 (`data/illustration.json`). 여기는 **고정 그림을 쓰는 개그 엔딩 9개**만 있어요.

## 공통 프롬프트 (모든 엔딩 앞에)

```text
Use the attached reference images and match their illustration style exactly. If the character is the gray pebble, keep the same round gray pebble body and proportions as the pebble reference; face, hair and outfit follow the description. Square 1:1 illustration that fills the whole frame, with a full background. The character stands in the lower center and takes up about 60% of the image width, clearly readable even as a tiny thumbnail. Absolutely no text, letters, numbers, logos, signs or watermarks anywhere in the image. No real people, no real brands. Cute chunky cartoon sticker style, thick dark plum outline (#2b2233), flat colors with one soft shade, subtle grain, playful rock-and-roll mood.
```

## 1. 새로 만들 엔딩 (0)

## 2. 시안 고치기

고칠 시안을 넣고 **편집**으로 요청해요. 새로 생성하지 않아요. **편집 공통 + 고칠 내용**을 이어 붙여요.

### 편집 공통

```text
Edit the attached image. Keep the scene, character, colors and illustration style exactly the same. Do not add any text. Only change this:
```

### 화풍 통일 (이것만 단독으로 써요)

참고 이미지: ① 고칠 시안 ② 기준이 될 시안 (넣는 순서 중요)

```text
Redraw the first attached image in the exact illustration style of the second attached image: thick dark plum outline, flat colors with one soft shade, subtle grain. Keep the composition, character, pose and background of the first image the same. No text anywhere.
```

## 3. 시안 다시 뽑을 때 (9)

시안이 이미 있는 엔딩이에요. 처음부터 다시 만들고 싶을 때만 공통 프롬프트와 이어 붙여 써요.

### 1. 락스

참고 이미지: 화풍 기준 시안

```text
Character: a cute white plastic detergent bottle character with a blue cap and the same dot eyes and smile, holding a mop with a microphone taped on top, soap bubbles around. Plain label without any text, not resembling any real product. Background: spotless white bathroom tiles with soft mint light.
```

### 2. 락스타

참고 이미지: 화풍 기준 시안

```text
Character: a lanky human-shaped cartoon punk rock star whose skin is gray pebble stone with darker speckles, a glossy highlight and a tiny crack, about 5 to 6 heads tall, short spiky dark hair, eyes shut, singing loudly into a microphone stand, right fist punched up to the sky, legs spread wide, black studded vest with patches over a white tank top, ripped black jeans, sneakers, a beat-up red electric guitar slung on the body. Background: dark concert stage with blue and orange spotlights, truss, a drum kit and crowd silhouettes with horns-up hands.
```

### 3. 나락

참고 이미지: `stage__pebble.png` + 화풍 기준 시안

```text
Character: the gray pebble character with black rectangular sunglasses and a nervous wavy mouth, camera flash bursts around. Background: tabloid newspaper collage with blurred unreadable text blocks and photo boxes, paparazzi cameras.
```

### 4. 탈락

참고 이미지: `stage__pebble.png` + 화풍 기준 시안

```text
Character: the gray pebble character with a shocked face (wide dot eyes, small open mouth), a big red X stamp mark at the lower right. Background: TV audition show stage with red X lights on the back wall, an empty judge desk and red alarm lights in the corners.
```

### 5. 추락

참고 이미지: `stage__pebble.png` + 화풍 기준 시안

```text
Character: the gray pebble character, slightly darker, with a jagged crack from the top, blank dazed eyes and a flat mouth, sitting at the bottom of the pit, large enough to read as a thumbnail. Background: deep dark pit seen from above, rocky walls, entirely grayscale.
```

### 6. 오락

참고 이미지: `stage__pebble.png` + 화풍 기준 시안

```text
Character: the gray pebble character with a purple gaming headset with a mic boom, a happy smile, a retro arcade joystick with a red ball top at the lower right. Background: neon retro arcade with game cabinets, purple and cyan glow.
```

### 7. 쾌락

참고 이미지: `stage__pebble.png` + 화풍 기준 시안

```text
Character: the gray pebble character with smug half-closed eyes, a thick gold chain necklace with a round coin medallion around its lower part, a champagne bottle without label spraying foam at the lower right, paper money bills without text falling around. Background: luxury party with a disco ball, confetti, an ice bucket and purple and gold glow.
```

### 8. 극락

참고 이미지: `stage__pebble.png` + 화풍 기준 시안

```text
Character: the gray pebble character with peacefully closed eyes and a calm smile, a glowing golden halo above, sitting in a big pink lotus flower. Background: serene lotus pond with lily pads, pink clouds and soft golden sun rays.
```

### 9. 도시락

참고 이미지: 화풍 기준 시안

```text
Character: a stainless steel Korean lunch box character with the same dot eyes and smile on its lid, the lid half open showing rice, sausages, egg roll and broccoli. Background: cozy office desk by a window with afternoon light, a monitor, a plant, sticky notes and a coffee mug.
```
