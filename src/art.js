// SVG 플레이스홀더 렌더러.
// 파츠 ID(endings.json의 skin)를 받아 레이어 순서대로 그린다.
// 최종 아트가 오면 각 파츠를 같은 ID의 이미지로 교체하면 된다.
// 레이어 순서: 배경 → 뒤 이펙트 → 돌/인간 → 의상 → 얼굴 → 머리 → 소품 → 앞 이펙트

let uidN = 0;
const uid = (p) => `${p}${++uidN}`;
const emo = (ch, x, y, size, extra = '') =>
  `<text x="${x}" y="${y}" font-size="${size}" text-anchor="middle" dominant-baseline="central" ${extra}>${ch}</text>`;

const STONE = 'M40,132 C34,96 62,72 100,72 C142,70 168,96 162,132 C158,162 130,174 100,172 C66,174 45,162 40,132 Z';

const STONES = {
  'stone.default': { fill: '#a3a3ad', shade: '#7f7f8b', stroke: '#5f5f6b' },
  'stone.bleached': { fill: '#ffffff', shade: '#e3ecef', stroke: '#b7c7cd' },
  'stone.cracked': { fill: '#8d8d97', shade: '#6c6c76', stroke: '#4a4a54' },
};

const HEAD = {
  'head.long_hair': ['long', '#1b1b1b'],
  'head.long_greasy_hair': ['long', '#6d4c41'],
  'head.mohawk': ['spikes', '#ff1744'],
  'head.big_hair': ['big', '#ffb300'],
  'head.messy_hair': ['messy', '#4e342e'],
  'head.bandana': ['bandana', '#e53935'],
  'head.bangs_cover_eyes': ['bangs', '#ce93d8'],
  'head.mod_cut': ['mod', '#3e2723'],
  'head.side_bangs': ['side', '#111111'],
  'head.cape_hood': ['hood', '#4527a0'],
  'head.beanie': ['beanie', '#558b2f'],
  'head.gaming_headset': ['headset', '#7c4dff'],
  'head.halo': ['halo', '#ffd54f'],
};

function headSvg(part) {
  const h = HEAD[part];
  if (!h) return '';
  const [shape, c] = h;
  switch (shape) {
    case 'spikes': return `<path d="M60,96 L66,54 L78,86 L88,40 L98,82 L108,36 L118,82 L128,48 L136,92 C120,80 80,80 60,96Z" fill="${c}"/>`;
    case 'long': return `<path d="M36,142 C28,80 62,58 100,58 C140,58 172,80 164,142 L152,164 C156,118 140,88 100,88 C60,88 44,118 48,164 Z" fill="${c}"/>`;
    case 'big': return [[58, 82, 26], [78, 62, 28], [100, 54, 30], [122, 62, 28], [142, 82, 26]].map(([x, y, r]) => `<circle cx="${x}" cy="${y}" r="${r}" fill="${c}"/>`).join('');
    case 'messy': return `<path d="M46,108 C44,74 70,60 100,60 C132,60 158,74 156,108 L146,92 L138,106 L128,86 L118,102 L108,84 L98,102 L88,84 L78,102 L68,88 L58,106 Z" fill="${c}"/>`;
    case 'bandana': return `<path d="M42,104 C70,86 132,86 160,104 L158,118 C130,102 72,102 44,118 Z" fill="${c}"/><path d="M156,108 L182,96 L178,124 Z" fill="${c}"/><circle cx="80" cy="102" r="2.5" fill="#fff"/><circle cx="100" cy="99" r="2.5" fill="#fff"/><circle cx="120" cy="102" r="2.5" fill="#fff"/>`;
    case 'bangs': return `<path d="M36,130 C30,80 64,60 100,60 C138,60 172,80 164,130 C152,122 142,126 132,120 C122,128 112,122 100,126 C90,122 80,128 70,120 C60,126 50,122 36,130Z" fill="${c}"/>`;
    case 'side': return `<path d="M42,112 C42,76 70,60 104,60 C140,60 164,82 160,110 C140,94 120,94 98,98 C112,110 112,126 104,134 C90,114 70,106 42,112Z" fill="${c}"/>`;
    case 'mod': return `<path d="M40,114 C38,76 66,60 100,60 C134,60 162,76 160,114 L150,104 L50,104 Z" fill="${c}"/>`;
    case 'hood': return `<path d="M24,176 C16,92 56,42 100,42 C144,42 184,92 176,176 L160,176 C164,112 140,82 100,82 C60,82 36,112 40,176 Z" fill="${c}"/><path d="M100,42 L94,30 L106,30 Z" fill="${c}"/>`;
    case 'beanie': return `<path d="M50,96 C50,62 74,48 100,48 C126,48 150,62 150,96 Z" fill="${c}"/><rect x="46" y="88" width="108" height="18" rx="9" fill="#33691e"/><circle cx="100" cy="44" r="10" fill="${c}"/>`;
    case 'headset': return `<path d="M44,118 C38,60 162,60 156,118" fill="none" stroke="${c}" stroke-width="9"/><rect x="30" y="104" width="22" height="34" rx="9" fill="${c}"/><rect x="148" y="104" width="22" height="34" rx="9" fill="${c}"/><path d="M40,136 Q54,156 84,150" stroke="${c}" stroke-width="4" fill="none"/>`;
    case 'halo': return `<ellipse cx="100" cy="50" rx="40" ry="10" fill="none" stroke="${c}" stroke-width="7"/>`;
    default: return '';
  }
}

const star = (cx, cy, r, fill) => {
  const pts = [];
  for (let i = 0; i < 10; i++) {
    const a = (Math.PI / 5) * i - Math.PI / 2;
    const rr = i % 2 ? r * 0.45 : r;
    pts.push(`${(cx + rr * Math.cos(a)).toFixed(1)},${(cy + rr * Math.sin(a)).toFixed(1)}`);
  }
  return `<polygon points="${pts.join(' ')}" fill="${fill}"/>`;
};

function faceSvg(part) {
  const mouth = '<path d="M92,138 Q100,145 108,138" stroke="#222" stroke-width="3" fill="none" stroke-linecap="round"/>';
  switch (part) {
    case 'eyes.sunglasses_hiding':
      return `<rect x="64" y="104" width="32" height="20" rx="7" fill="#111"/><rect x="104" y="104" width="32" height="20" rx="7" fill="#111"/><rect x="94" y="110" width="12" height="4" fill="#111"/><path d="M70,108 L80,108" stroke="#fff" stroke-width="2" opacity=".6"/>${mouth}`;
    case 'eyes.star_makeup':
      return `${star(82, 116, 11, '#ff4081')}${star(118, 116, 11, '#40c4ff')}<circle cx="82" cy="116" r="3.5" fill="#222"/><circle cx="118" cy="116" r="3.5" fill="#222"/>${mouth}`;
    case 'eyes.eyeliner':
      return `<circle cx="82" cy="116" r="5" fill="#222"/><circle cx="118" cy="116" r="5" fill="#222"/><path d="M72,112 L94,112 L98,106" stroke="#111" stroke-width="3" fill="none"/><path d="M108,112 L130,112 L134,106" stroke="#111" stroke-width="3" fill="none"/>${mouth}`;
    default:
      return `<circle cx="82" cy="116" r="5" fill="#222"/><circle cx="118" cy="116" r="5" fill="#222"/>${mouth}`;
  }
}

const OUTFIT = {
  'outfit.studded_leather': { c: '#1f1f1f', e: '⛓️' },
  'outfit.safety_pin_jacket': { c: '#455a64', e: '📌' },
  'outfit.sequin': { c: '#d500f9', e: '✨' },
  'outfit.denim_jacket': { c: '#1e88e5', e: '' },
  'outfit.hoodie': { c: '#424242', e: '' },
  'outfit.flannel': { c: '#b71c1c', plaid: true },
  'outfit.parka': { c: '#556b2f', e: '' },
  'outfit.black_hoodie': { c: '#111111', e: '🖤' },
  'outfit.detergent_bottle': { c: '#bbdefb', e: '🧴' },
  'outfit.gold_chain': { kind: 'chain', c: '#d4af37' },
  'outfit.lanyard': { kind: 'lanyard', c: '#1565c0' },
};

function outfitSvg(part, clipId) {
  const o = OUTFIT[part];
  if (!o) return '';
  if (o.kind === 'chain') {
    return `<path d="M60,138 Q100,170 140,138" stroke="${o.c}" stroke-width="5" fill="none" stroke-dasharray="7 3"/><circle cx="100" cy="158" r="9" fill="${o.c}" stroke="#8d6e00" stroke-width="2"/>${emo('$', 100, 158, 11, 'font-weight="900" fill="#5d4300"')}`;
  }
  if (o.kind === 'lanyard') {
    return `<path d="M74,124 L100,150 L126,124" stroke="${o.c}" stroke-width="4" fill="none"/><rect x="88" y="148" width="24" height="28" rx="3" fill="#fff" stroke="#90a4ae"/><rect x="88" y="148" width="24" height="7" fill="${o.c}"/><circle cx="100" cy="164" r="4" fill="#90a4ae"/>`;
  }
  const plaid = o.plaid
    ? [0, 1, 2, 3, 4, 5, 6, 7].map((i) => `<rect x="${i * 26}" y="146" width="8" height="40" fill="#000" opacity=".25"/>`).join('') + '<rect x="0" y="160" width="200" height="6" fill="#000" opacity=".25"/>'
    : '';
  return `<g clip-path="url(#${clipId})"><rect x="0" y="146" width="200" height="40" fill="${o.c}"/>${plaid}</g>${o.e ? emo(o.e, 100, 160, 16) : ''}`;
}

const PROP = {
  'prop.flying_v': '🎸', 'prop.beat_up_guitar': '🎸', 'prop.worn_guitar': '🎸', 'prop.acoustic_guitar': '🪕',
  'prop.doubleneck_guitar': '🎸', 'prop.mop_mic': '🧹', 'prop.x_stamp': '❌', 'prop.joystick': '🕹️',
  'prop.champagne': '🍾', 'prop.lunchbox': '🍱', 'prop.small_amp': '📻', 'prop.mic_grab': '🎤',
  'prop.pedalboard': '🎛️', 'prop.tambourine': '🥁', 'prop.diary': '📓', 'prop.stone_necklace': '',
};

function propSvg(part, gold) {
  const e = PROP[part];
  if (!e) return '';
  const glow = gold ? '<circle cx="164" cy="146" r="28" fill="#ffd54f" opacity=".45"/>' : '';
  const style = gold ? 'style="filter: sepia(1) saturate(5) hue-rotate(-12deg) brightness(1.1)"' : '';
  const extra = part === 'prop.doubleneck_guitar' ? emo('🎸', 150, 128, 34, `transform="rotate(-20 150 128)" ${style}`) : '';
  return `${glow}${extra}${emo(e, 164, 148, 46, `transform="rotate(-14 164 148)" ${style}`)}`;
}

const BG_EMOJI = {
  'bg.white_tiles': '🧼', 'bg.stadium': '🏟️', 'bg.pit': '🕳️', 'bg.audition_stage': '🎙️',
  'bg.news_headline': '📰', 'bg.arcade': '👾', 'bg.yacht': '🛥️', 'bg.lotus_pond': '🪷',
  'bg.office': '🏢', 'bg.graffiti': '🎨', 'bg.garage': '🔧', 'bg.rainy_city': '🌧️',
  'bg.pub_terrace': '🍺', 'bg.campfire': '🏕️',
};

const EFFECT = {
  'effect.bubbles': { e: '🫧' }, 'effect.spotlight': { s: 'spot' }, 'effect.mono_filter': { s: 'mono' },
  'effect.buzzer': { e: '🚨' }, 'effect.camera_flash': { e: '📸' }, 'effect.money_rain': { e: '💸' },
  'effect.soft_glow': { e: '✨', s: 'glow' }, 'effect.fire': { e: '🔥' }, 'effect.glitter': { e: '✨' },
  'effect.mosh': { e: '💥' }, 'effect.haze': { s: 'haze' }, 'effect.cosmic': { e: '🪐', s: 'stars' },
  'effect.golden_aura': { s: 'aura' },
};
const SCATTER = [[30, 40, 24], [172, 48, 20], [22, 158, 18], [178, 178, 22], [146, 22, 16], [58, 186, 14]];

const STAGES = {
  pebble: { skin: { base: 'stone.default' }, scale: 0.6 },
  gravel: { skin: { base: 'stone.default', head: 'head.bandana' }, scale: 0.8 },
  boulder: { skin: { base: 'stone.default', head: 'head.messy_hair', eyes: 'eyes.sunglasses_hiding', prop: 'prop.beat_up_guitar' }, scale: 1 },
};

function humanSvg() {
  // 락스타 인간 형태 플레이스홀더. 최종 아트는 극사실 일러스트로 교체.
  const skin = '#f2c9a7';
  return `
    <path d="M54,200 L62,132 C70,120 86,116 100,116 C114,116 130,120 138,132 L146,200 Z" fill="#111"/>
    <path d="M88,118 L100,150 L112,118 Z" fill="#fafafa"/>
    <path d="M62,132 L84,122 L96,170 L74,200 L54,200 Z" fill="#262626"/>
    <path d="M138,132 L116,122 L104,170 L126,200 L146,200 Z" fill="#262626"/>
    <rect x="91" y="94" width="18" height="26" rx="6" fill="${skin}"/>
    <path d="M74,70 C74,44 126,44 126,70 L124,92 C120,110 108,116 100,116 C92,116 80,110 76,92 Z" fill="${skin}"/>
    <path d="M70,76 C64,36 112,22 134,48 C142,60 138,78 132,94 C130,74 120,62 96,60 C86,62 78,68 74,90 Z" fill="#1a1a1a"/>
    <path d="M84,80 L96,82" stroke="#222" stroke-width="3" stroke-linecap="round"/>
    <path d="M106,82 L118,80" stroke="#222" stroke-width="3" stroke-linecap="round"/>
    <path d="M86,88 Q91,86 96,88" stroke="#222" stroke-width="2.2" fill="none"/>
    <path d="M106,88 Q111,86 116,88" stroke="#222" stroke-width="2.2" fill="none"/>
    <path d="M99,90 L97,100 L102,100" stroke="#c49377" stroke-width="2" fill="none"/>
    <path d="M94,106 Q100,109 107,105" stroke="#a0524a" stroke-width="2.4" fill="none" stroke-linecap="round"/>
    <path d="M84,120 Q100,146 116,120" stroke="#cfcfcf" stroke-width="1.6" fill="none"/>
    <path d="M94,136 C94,130 106,130 106,136 C107,142 93,142 94,136Z" fill="#a3a3ad" stroke="#5f5f6b" stroke-width="1.2"/>
    ${emo('✨', 138, 60, 18)}${emo('✨', 62, 104, 12)}
    ${emo('🎸', 156, 168, 50, 'transform="rotate(-24 156 168)"')}`;
}

/**
 * @param {object} o
 * @param {string} [o.stage]  pebble | gravel | boulder (진행 중 모습)
 * @param {object} [o.skin]   엔딩의 skin
 * @param {string[]} [o.bonus] bonusParts
 * @param {string[]} [o.palette] 배경 패널 색 (없으면 투명)
 * @param {boolean} [o.silhouette] 도감 잠금용 실루엣
 * @param {string} [o.attrs]  중첩 svg용 속성 (x, y, width, height)
 */
export function renderCharacter({ stage, skin, extra, bonus = [], palette, silhouette = false, attrs = '', viewBox = '0 0 200 200' } = {}) {
  const st = stage ? STAGES[stage] : null;
  const sk = { ...(skin || st.skin), ...(extra || {}) };
  const scale = st ? st.scale : 1;
  const id = uid('c');
  const defs = [`<clipPath id="${id}s"><path d="${STONE}"/></clipPath>`];
  const back = [];
  const front = [];
  let groupAttr = '';

  if (palette) {
    defs.push(`<linearGradient id="${id}p" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="${palette[0]}"/><stop offset="1" stop-color="${palette[1] || palette[0]}"/></linearGradient>`);
    back.push(`<rect width="200" height="200" rx="22" fill="url(#${id}p)"/>`);
    const be = BG_EMOJI[sk.background];
    if (be) [[34, 34], [166, 34], [34, 100], [166, 100]].forEach(([x, y]) => back.push(emo(be, x, y, 26, 'opacity=".28"')));
  }

  const fxParts = [sk.effect, ...bonus.filter((b) => b.startsWith('effect.'))].filter(Boolean);
  for (const p of fxParts) {
    const fx = EFFECT[p] || {};
    if (fx.s === 'aura') {
      defs.push(`<radialGradient id="${id}a"><stop offset=".4" stop-color="#ffd54f" stop-opacity=".9"/><stop offset="1" stop-color="#ffd54f" stop-opacity="0"/></radialGradient>`);
      back.push(`<circle cx="100" cy="122" r="92" fill="url(#${id}a)"/>`);
    }
    if (fx.s === 'glow') {
      defs.push(`<radialGradient id="${id}g"><stop offset="0" stop-color="#fff" stop-opacity=".8"/><stop offset="1" stop-color="#fff" stop-opacity="0"/></radialGradient>`);
      back.push(`<circle cx="100" cy="118" r="88" fill="url(#${id}g)"/>`);
    }
    if (fx.s === 'spot') {
      defs.push(`<linearGradient id="${id}l" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#fff" stop-opacity=".75"/><stop offset="1" stop-color="#fff" stop-opacity="0"/></linearGradient>`);
      back.push(`<polygon points="40,0 70,0 130,190 40,190" fill="url(#${id}l)"/><polygon points="130,0 160,0 160,190 70,190" fill="url(#${id}l)"/>`);
    }
    if (fx.s === 'stars') [[20, 70], [60, 22], [180, 120], [120, 14], [12, 120], [188, 80]].forEach(([x, y]) => back.push(`<circle cx="${x}" cy="${y}" r="2" fill="#fff"/>`));
    if (fx.s === 'haze') {
      defs.push(`<filter id="${id}h" x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation="8"/></filter>`);
      front.push(`<g filter="url(#${id}h)" opacity=".55"><ellipse cx="50" cy="170" rx="60" ry="18" fill="#fff"/><ellipse cx="160" cy="150" rx="50" ry="14" fill="#f8bbd0"/><ellipse cx="100" cy="70" rx="70" ry="12" fill="#b3e5fc"/></g>`);
    }
    if (fx.s === 'mono') {
      defs.push(`<filter id="${id}m"><feColorMatrix type="saturate" values="0"/></filter>`);
      groupAttr = `filter="url(#${id}m)"`;
    }
    if (fx.e) SCATTER.forEach(([x, y, s]) => front.push(emo(fx.e, x, y, s)));
  }

  if (silhouette) {
    defs.push(`<filter id="${id}x"><feColorMatrix type="matrix" values="0 0 0 0 0.18  0 0 0 0 0.15  0 0 0 0 0.25  0 0 0 1 0"/></filter>`);
    groupAttr = `filter="url(#${id}x)"`;
  }

  let body;
  if (sk.base === 'human.rockstar') {
    body = humanSvg();
  } else {
    const s = STONES[sk.base] || STONES['stone.default'];
    const gold = bonus.includes('prop_variant.gold');
    body = `
      <ellipse cx="100" cy="176" rx="58" ry="8" fill="#000" opacity=".25"/>
      <path d="${STONE}" fill="${s.fill}" stroke="${s.stroke}" stroke-width="3"/>
      <g clip-path="url(#${id}s)"><ellipse cx="114" cy="180" rx="84" ry="36" fill="${s.shade}"/><ellipse cx="74" cy="92" rx="18" ry="9" fill="#fff" opacity=".4"/></g>
      ${sk.base === 'stone.cracked' ? `<path d="M100,72 L93,96 L106,108 L95,134" stroke="${s.stroke}" stroke-width="3" fill="none"/>` : ''}
      ${sk.base === 'stone.bleached' ? emo('✨', 148, 84, 18) : ''}
      ${outfitSvg(sk.outfit, `${id}s`)}
      ${faceSvg(sk.eyes)}
      ${headSvg(sk.head)}
      ${propSvg(sk.prop, gold)}`;
  }

  const t = scale === 1 ? '' : `transform="translate(100 172) scale(${scale}) translate(-100 -172)"`;
  return `<svg viewBox="${viewBox}" xmlns="http://www.w3.org/2000/svg" ${attrs} role="img" aria-label="캐릭터"><defs>${defs.join('')}</defs><g ${groupAttr}>${back.join('')}<g ${t}>${body}</g>${front.join('')}</g></svg>`;
}

function luminance(hex) {
  const n = parseInt(hex.slice(1), 16);
  const [r, g, b] = [n >> 16, (n >> 8) & 255, n & 255].map((v) => v / 255);
  return 0.2126 * r + 0.7152 * g + 0.0722 * b;
}
const xml = (s) => String(s).replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' })[c]);

// 앨범아트 플레이스홀더. 실제 서비스에서는 배경만 이미지 생성 결과로 바꾸고 캐릭터·글자는 그대로 합성.
export function renderAlbum({ ending, bonus = [], band, album }) {
  const [p0, p1, p2] = ending.albumArt.palette;
  const id = uid('al');
  const ink = luminance(p0) > 0.55 ? '#111' : '#fff';
  const motif = BG_EMOJI[ending.skin.background] || (EFFECT[ending.skin.effect] || {}).e || PROP[ending.skin.prop] || '🎵';
  const grid = [];
  for (let r = 0; r < 4; r++) for (let c = 0; c < 4; c++) grid.push(emo(motif, 38 + c * 75 + (r % 2) * 18, 40 + r * 75, 44, 'opacity=".16"'));
  const bandSize = band.length > 10 ? 18 : 24;
  return `<svg viewBox="0 0 300 300" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="앨범아트">
    <defs><linearGradient id="${id}" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="${p0}"/><stop offset="1" stop-color="${p1}"/></linearGradient></defs>
    <rect width="300" height="300" fill="url(#${id})"/>
    ${grid.join('')}
    <circle cx="150" cy="166" r="84" fill="${p2}" opacity=".85"/>
    ${renderCharacter({ skin: ending.skin, bonus, attrs: 'x="62" y="78" width="176" height="176"' })}
    <text x="18" y="38" font-family="Black Han Sans, sans-serif" font-size="${bandSize}" fill="${ink}">${xml(band)}</text>
    <text x="18" y="58" font-size="10" letter-spacing="2" fill="${ink}" opacity=".7">1ST ALBUM</text>
    <text x="282" y="284" text-anchor="end" font-family="Black Han Sans, sans-serif" font-size="15" fill="${ink}">${xml(album)}</text>
  </svg>`;
}
