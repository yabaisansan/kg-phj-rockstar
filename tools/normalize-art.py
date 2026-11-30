#!/usr/bin/env python3
"""raw 이미지 → 1024×1024 규격 에셋 (v3: 엔딩 완성 일러스트 + 투명 캐릭터).

사용: python3 tools/normalize-art.py
입력: assets/raw/manifest.json (raw 파일 → 에셋 id), data/art-assets.json (에셋 목록)
출력: assets/art/<kind>__<name>.png, docs/art-check_v3.png (진행 상황 확인 시트)

ending.*  : 배경까지 그린 완성 일러스트. 가운데를 정사각형으로 잘라 1024로 맞춘다.
            시트(grid)는 칸마다 흰 여백·둥근 모서리를 자동으로 걷어낸다.
stage.*, boulder.* : 투명 배경 캐릭터.
  - 정사각형 1000px 이상(편집 결과 캔버스 그대로) → 1024로 리사이즈만.
  - 잘린 이미지 → 기본 돌(stage.pebble)과 같은 배율로 키우고 바닥·돌 왼쪽 끝을 맞춘다.
  - manifest에서 scale, dx, dy로 미세 조정 가능.
"""
import json
import os
import sys

from PIL import Image, ImageChops, ImageDraw, ImageFilter, ImageFont

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
RAW = os.path.join(ROOT, 'assets', 'raw')
OUT = os.path.join(ROOT, 'assets', 'art')
CHECK = os.path.join(ROOT, 'docs', 'art-check_v3.png')
C = 1024
STONE = (205, 358, 830, 891)  # 돌 몸통 목표 영역
warnings = []


def fname(aid):
    kind, name = aid.split('.', 1)
    return f'{kind}__{name}.png'


def trim(im, thr=8):
    box = im.getchannel('A').point(lambda v: 255 if v > thr else 0).getbbox()
    return im.crop(box) if box else im


def blank():
    return Image.new('RGBA', (C, C), (0, 0, 0, 0))


def is_full_canvas(im):
    return abs(im.width - im.height) <= 4 and im.width >= 1000


# ---------- 엔딩 일러스트 ----------
def content_box(cell):
    """칸 안에서 가장자리 여백색(흰색 등)과 다른 영역."""
    rgb = cell.convert('RGB')
    bg = Image.new('RGB', rgb.size, rgb.getpixel((2, 2)))
    diff = ImageChops.difference(rgb, bg).convert('L').point(lambda v: 255 if v > 28 else 0)
    return diff.getbbox() or (0, 0, rgb.width, rgb.height)


def place_ending(aid, im, from_sheet):
    im = im.convert('RGB')
    if from_sheet:
        im = im.crop(content_box(im))
        inset = round(min(im.size) * 0.025)  # 둥근 모서리 걷어내기
        im = im.crop((inset, inset, im.width - inset, im.height - inset))
    s = min(im.size)
    if s < 800:
        warnings.append(f'{aid}: 원본 {im.width}×{im.height}px → {C / s:.1f}배 확대 (1024px 이상 권장)')
    if abs(im.width - im.height) > s * 0.06:
        warnings.append(f'{aid}: 정사각형이 아니라 가운데를 잘라냄 ({im.width}×{im.height})')
    l, t = (im.width - s) // 2, (im.height - s) // 2
    return im.crop((l, t, l + s, t + s)).convert('RGBA').resize((C, C), Image.LANCZOS)


# ---------- 투명 캐릭터 ----------
def stone_left(p):
    a = p.getchannel('A').load()
    row = round(p.height * 0.8)
    return next((x for x in range(p.width) if a[x, row] > 128), 0)


def pebble_scale(im):
    p = trim(im)
    bw, bh = STONE[2] - STONE[0], STONE[3] - STONE[1]
    return bw / p.width if p.width / p.height >= bw / bh else bh / p.height


def place_character(aid, im, k_ref, opt):
    im = im.convert('RGBA')
    canvas = blank()
    if im.getchannel('A').getextrema()[0] == 255:
        warnings.append(f'{aid}: 배경이 투명하지 않음 → 투명 배경으로 다시 받아야 해요')
    if is_full_canvas(im) and 'scale' not in opt:
        canvas.alpha_composite(im.resize((C, C), Image.LANCZOS))
        return canvas
    if k_ref is None:
        sys.exit(f'{aid}: 기본 돌은 전체 캔버스인데 이 이미지는 잘려 있어요. 편집 결과를 자르지 말고 주세요')
    p = trim(im)
    k = k_ref * opt.get('scale', 1)
    p = p.resize((round(p.width * k), round(p.height * k)), Image.LANCZOS)
    x, y = STONE[0] - stone_left(p), STONE[3] - p.height
    canvas.alpha_composite(p, (x + opt.get('dx', 0), y + opt.get('dy', 0)))
    if p.width > C or y < 0:
        warnings.append(f'{aid}: 캔버스 밖으로 잘림 → manifest에 "scale": 0.9 등으로 조정')
    return canvas


def compose_ref(ims):
    """레퍼런스 캐릭터 여러 장 → 밝은 배경 2×2 시트 (생성 API 화풍 기준 그림)"""
    sheet = Image.new('RGBA', (C, C), (236, 236, 242, 255))
    cell = C // 2
    for i, im in enumerate(ims[:4]):
        p = trim(im.convert('RGBA'))
        p.thumbnail((cell - 60, cell - 60), Image.LANCZOS)
        cx, cy = (i % 2) * cell, (i // 2) * cell
        sheet.alpha_composite(p, (cx + (cell - p.width) // 2, cy + cell - 30 - p.height))
    return sheet


def front_mask(base, box, grow=9):
    """base 그림에서 box 안의 채도 높은 부분(기타 등)과 그 외곽선 → 액세서리 위에 다시 올릴 마스크"""
    hsv = base.convert('RGB').convert('HSV')
    sat = hsv.getchannel('S').point(lambda v: 255 if v > 70 else 0)
    keep = Image.new('L', base.size, 0)
    keep.paste(sat.crop(box), box[:2])
    keep = keep.filter(ImageFilter.MaxFilter(grow * 2 + 1))
    return ImageChops.multiply(keep, base.getchannel('A'))


def place_overlay(im, base, ov):
    """투명 액세서리 조각을 base 캐릭터 위에 얹기. ov: cx, cy(중심), w(가로 px), front(기타 영역 box)"""
    canvas = base.copy()
    p = trim(im.convert('RGBA'))
    k = ov['w'] / p.width
    p = p.resize((round(p.width * k), round(p.height * k)), Image.LANCZOS)
    canvas.alpha_composite(p, (round(ov['cx'] - p.width / 2), round(ov['cy'] - p.height / 2)))
    if ov.get('front'):
        canvas.paste(base, (0, 0), front_mask(base, tuple(ov['front'])))
    return canvas


def recolor(base, box, hue, sat, val):
    """box 안의 빨간 부분(기타 몸통)만 다른 색으로. hue는 PIL HSV 0~255"""
    H, S, V = base.convert('RGB').convert('HSV').split()
    m = ImageChops.multiply(H.point(lambda h: 255 if (h < 10 or h > 242) else 0), S.point(lambda v: 255 if v > 110 else 0))
    m = ImageChops.multiply(m, V.point(lambda v: 255 if v > 90 else 0))
    b = Image.new('L', base.size, 0)
    b.paste(255, tuple(box))
    m = ImageChops.multiply(m, b)
    H2 = Image.composite(Image.new('L', base.size, hue), H, m)
    S2 = Image.composite(S.point(lambda v: min(255, int(v * sat))), S, m)
    V2 = Image.composite(V.point(lambda v: min(255, int(v * val))), V, m)
    rgb = Image.merge('HSV', (H2, S2, V2)).convert('RGB')
    return Image.merge('RGBA', (*rgb.split(), base.getchannel('A')))


def grid(im, cols, rows):
    tw, th = im.width / cols, im.height / rows
    return [im.crop((round(c * tw), round(r * th), round((c + 1) * tw), round((r + 1) * th)))
            for r in range(rows) for c in range(cols)]


# ---------- 확인 시트 ----------
def checker():
    im = Image.new('RGBA', (C, C), (235, 235, 240, 255))
    d = ImageDraw.Draw(im)
    for y in range(0, C, 32):
        for x in range(0, C, 32):
            if (x // 32 + y // 32) % 2:
                d.rectangle((x, y, x + 31, y + 31), fill=(210, 210, 218, 255))
    return im


def check_sheet(A, status_ko):
    try:
        font = ImageFont.truetype('/System/Library/Fonts/AppleSDGothicNeo.ttc', 15)
    except OSError:
        font = ImageFont.load_default()
    groups = [('진화 단계', A['stages']), ('짱돌 + 액세서리', A['boulderAccessories']), ('엔딩 일러스트', A['endings'])]
    cols, cell, label, head = 6, 240, 24, 34
    rows_total = sum((len(g) + cols - 1) // cols for _, g in groups)
    sheet = Image.new('RGB', (cols * cell, rows_total * (cell + label) + head * len(groups)), (14, 11, 20))
    d = ImageDraw.Draw(sheet)
    y = 0
    for title, items in groups:
        done = sum(os.path.exists(os.path.join(OUT, fname(x['id']))) for x in items)
        d.text((8, y + 8), f'{title}  {done}/{len(items)}', font=font, fill=(255, 61, 127))
        y += head
        for i, x in enumerate(items):
            cx, cy = (i % cols) * cell, y + (i // cols) * (cell + label)
            path = os.path.join(OUT, fname(x['id']))
            has = os.path.exists(path)
            t = checker()
            if has:
                t.alpha_composite(Image.open(path).convert('RGBA'))
            else:
                t = Image.new('RGBA', (C, C), (36, 29, 51, 255))
            sheet.paste(t.convert('RGB').resize((cell - 8, cell - 8), Image.LANCZOS), (cx + 4, cy + label))
            txt = x['ko'] if has else f"{x['ko']} · {status_ko[x['status']].split(' (')[0]}"
            while font.getlength(txt) > cell - 14 and len(txt) > 2:
                txt = txt[:-2] + '…'
            d.text((cx + 6, cy + 3), txt, font=font, fill=(255, 212, 0) if has else (150, 140, 170))
        y += ((len(items) + cols - 1) // cols) * (cell + label)
    sheet.save(CHECK)


def save(img, name):
    """PNG(원본·API 입력용) + WebP(게임 화면용, 용량 1/5 정도)"""
    img.save(os.path.join(OUT, name))
    img.save(os.path.join(OUT, name[:-4] + '.webp'), 'WEBP', quality=85, method=6)


def main():
    A = json.load(open(os.path.join(ROOT, 'data', 'art-assets.json'), encoding='utf-8'))
    M = json.load(open(os.path.join(RAW, 'manifest.json'), encoding='utf-8'))
    known = {x['id'] for x in A['stages'] + A['boulderAccessories'] + A['endings']} | {'style.ref'}
    os.makedirs(OUT, exist_ok=True)

    jobs = []  # (id, image, opt, from_sheet)
    for it in M['items']:
        if 'srcs' in it:  # 여러 장을 한 장으로 묶기 (style.ref)
            jobs.append((it['id'], compose_ref([Image.open(os.path.join(RAW, f)) for f in it['srcs']]), {'src': '+'.join(it['srcs'])}, None))
            continue
        src = Image.open(os.path.join(RAW, it['src']))
        if it.get('sheet') == 'grid':
            cells = grid(src, it['cols'], it['rows'])
            ids = it['ids']
            if len(cells) != len(ids):
                sys.exit(f"{it['src']}: 칸 {len(cells)}개 ≠ id {len(ids)}개 (빈 칸은 null)")
            jobs += [(aid, c, {'src': it['src']}, True) for aid, c in zip(ids, cells) if aid]
        else:
            jobs.append((it['id'], src, it, False))
    for aid, *_ in jobs:
        if aid not in known:
            sys.exit(f'{aid}: data/art-assets.json에 없는 id')

    peb = next((j for j in jobs if j[0] == 'stage.pebble'), None)
    if not peb:
        sys.exit('stage.pebble(기본 돌)이 manifest에 있어야 해요')
    peb_im = peb[1].convert('RGBA')
    k_ref = None if is_full_canvas(peb_im) else pebble_scale(peb_im)

    for aid, im, opt, from_sheet in jobs:
        if from_sheet is None:  # 이미 완성된 시트
            img = im
        elif 'overlay' in opt:  # 액세서리 조각 → 기준 캐릭터 위에 얹기
            base_id = opt['overlay']['base']
            img = place_overlay(im, Image.open(os.path.join(OUT, fname(base_id))).convert('RGBA'), opt['overlay'])
        elif aid.startswith('ending.') or aid == 'style.ref':  # style.ref = 생성 API 화풍 기준 그림
            img = place_ending(aid, im, from_sheet)
        else:
            img = place_character(aid, im, k_ref, opt)
        save(img, fname(aid))
        print(f"{aid} ← {opt.get('src')}")
        gc = M.get('guitarColors')
        if gc and (aid == 'stage.boulder' or aid.startswith('boulder.')):  # 짱돌 기타 색 변형
            for color, (hue, sat, val) in gc['colors'].items():
                save(recolor(img, gc['box'], hue, sat, val), fname(aid)[:-4] + f'--{color}.png')

    check_sheet(A, A['status'])
    print(f'\n에셋 {len(jobs)}개 → assets/art/, 확인 시트 → docs/art-check_v3.png')
    for w in warnings:
        print('경고:', w)


if __name__ == '__main__':
    main()
