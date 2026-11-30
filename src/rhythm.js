// 15초 2레인 리듬게임. 판정 기준 시계는 오디오 클럭(가능할 때)이라 소리와 음표가 어긋나지 않는다.
// 모바일: 화면 왼쪽/오른쪽 탭 · PC: F(또는 D, ←) / J(또는 K, →), Space는 가까운 음표 쪽

let actx = null;
// 캔버스 글꼴: 판정(PERFECT·GOOD·MISS) = 배민 기랑해랑, 나머지 = Pretendard Black
const SCORE_FONT = "'Kirang Haerang', 'Pretendard', sans-serif";
const UI_FONT = "'Pretendard', -apple-system, sans-serif";

export function unlockAudio() {
  try {
    if (!actx) actx = new (window.AudioContext || window.webkitAudioContext)();
    if (actx.state === 'suspended') actx.resume();
  } catch {
    actx = null;
  }
}

function kick(t) {
  const o = actx.createOscillator();
  const g = actx.createGain();
  o.frequency.setValueAtTime(150, t);
  o.frequency.exponentialRampToValueAtTime(40, t + 0.12);
  g.gain.setValueAtTime(0.9, t);
  g.gain.exponentialRampToValueAtTime(0.001, t + 0.15);
  o.connect(g).connect(actx.destination);
  o.start(t);
  o.stop(t + 0.16);
}
let noiseBuf = null;
function hat(t, vol = 0.22) {
  if (!noiseBuf) {
    noiseBuf = actx.createBuffer(1, Math.floor(actx.sampleRate * 0.05), actx.sampleRate);
    const d = noiseBuf.getChannelData(0);
    for (let i = 0; i < d.length; i++) d[i] = (Math.random() * 2 - 1) * (1 - i / d.length);
  }
  const src = actx.createBufferSource();
  src.buffer = noiseBuf;
  const hp = actx.createBiquadFilter();
  hp.type = 'highpass';
  hp.frequency.value = 7000;
  const g = actx.createGain();
  g.gain.value = vol;
  src.connect(hp).connect(g).connect(actx.destination);
  src.start(t);
}

const WIN = { perfect: 0.06, good: 0.15 };
const LANE_COLORS = ['#ff3d7f', '#ffd400'];

/**
 * @param {HTMLElement} root  .rhythm 요소 (안에 canvas가 생김)
 * @param {{difficulty:number, durationSec:number, onDone:(r:{accuracy:number, perfect:number, good:number, miss:number})=>void}} opts
 */
export function runRhythm(root, { difficulty = 1, durationSec = 15, onDone }) {
  const canvas = document.createElement('canvas');
  root.appendChild(canvas);
  const g2 = canvas.getContext('2d');
  document.fonts?.load(`40px ${SCORE_FONT}`); // 캔버스는 글꼴이 없으면 기본 글꼴로 그리므로 미리 불러둔다
  const finePointer = matchMedia('(pointer: fine)').matches;

  const bpm = 104 + difficulty * 14;
  const beat = 60 / bpm;
  const countIn = 4 * beat;
  const playLen = durationSec;
  const end = countIn + playLen;
  const travel = 1.3 - difficulty * 0.1;
  const extraP = [0.12, 0.28, 0.42][difficulty] ?? 0.3;

  const notes = [];
  for (let t = countIn; t < end - 0.2; t += beat) {
    if (Math.random() < 0.12 && notes.length) continue;
    const lane = Math.random() < 0.5 ? 0 : 1;
    notes.push({ t, lane });
    if (Math.random() < extraP && t + beat / 2 < end - 0.2) notes.push({ t: t + beat / 2, lane: 1 - lane });
  }

  unlockAudio();
  // 한 판 동안 시계 기준을 고정한다 (중간에 오디오가 켜져도 판정 기준이 바뀌지 않게)
  const useAudio = !!actx && actx.state === 'running';
  const clock = useAudio ? () => actx.currentTime : () => performance.now() / 1000;
  const t0 = clock() + 0.25;
  if (useAudio) {
    for (let k = 0, t = 0; t < end + 0.01; k++, t = k * beat) {
      if (t < countIn) hat(t0 + t, 0.35);
      else {
        kick(t0 + t);
        hat(t0 + t + beat / 2);
      }
    }
  }

  let W = 0, H = 0, dpr = 1;
  const resize = () => {
    dpr = Math.min(window.devicePixelRatio || 1, 2);
    const r = canvas.getBoundingClientRect();
    W = r.width;
    H = r.height;
    canvas.width = Math.round(W * dpr);
    canvas.height = Math.round(H * dpr);
  };
  resize();
  window.addEventListener('resize', resize);

  const stats = { perfect: 0, good: 0, miss: 0 };
  let combo = 0;
  let feedback = null; // {text, color, at}
  const flashes = []; // {lane, at}

  const now = () => clock() - t0;

  function hit(lane) {
    const t = now();
    let best = null;
    for (const n of notes) {
      if (n.done || n.lane !== lane) continue;
      const d = Math.abs(n.t - t);
      if (d <= WIN.good && (!best || d < Math.abs(best.t - t))) best = n;
    }
    flashes.push({ lane, at: t });
    if (!best) return;
    best.done = true;
    if (Math.abs(best.t - t) <= WIN.perfect) {
      stats.perfect++;
      feedback = { text: 'PERFECT', color: '#ffd400', at: t };
    } else {
      stats.good++;
      feedback = { text: 'GOOD', color: '#37e0ff', at: t };
    }
    combo++;
  }

  const onPointer = (e) => {
    e.preventDefault();
    const r = canvas.getBoundingClientRect();
    hit(e.clientX - r.left < r.width / 2 ? 0 : 1);
  };
  const onKey = (e) => {
    if (e.repeat) return;
    const k = e.code;
    if (k === 'KeyF' || k === 'KeyD' || k === 'ArrowLeft') hit(0);
    else if (k === 'KeyJ' || k === 'KeyK' || k === 'ArrowRight') hit(1);
    else if (k === 'Space') {
      e.preventDefault();
      const t = now();
      const next = notes.filter((n) => !n.done).sort((a, b) => Math.abs(a.t - t) - Math.abs(b.t - t))[0];
      hit(next ? next.lane : 0);
    } else return;
    e.preventDefault();
  };
  canvas.addEventListener('pointerdown', onPointer);
  window.addEventListener('keydown', onKey);

  let raf = 0;
  let finished = false;

  function draw() {
    const t = now();
    for (const n of notes) {
      if (!n.done && t - n.t > WIN.good) {
        n.done = n.missed = true;
        stats.miss++;
        combo = 0;
        feedback = { text: 'MISS', color: '#8e88a3', at: t };
      }
    }

    g2.setTransform(dpr, 0, 0, dpr, 0, 0);
    g2.fillStyle = '#07050b';
    g2.fillRect(0, 0, W, H);

    const laneW = W / 2;
    const hitY = H * 0.8;
    const r = Math.min(laneW * 0.3, 44);

    for (let l = 0; l < 2; l++) {
      const cx = laneW * l + laneW / 2;
      const grad = g2.createLinearGradient(0, 0, 0, H);
      grad.addColorStop(0, 'transparent');
      grad.addColorStop(1, LANE_COLORS[l] + '22');
      g2.fillStyle = grad;
      g2.fillRect(laneW * l + 6, 0, laneW - 12, H);
      const fl = flashes.filter((f) => f.lane === l && t - f.at < 0.15).length;
      g2.beginPath();
      g2.arc(cx, hitY, r, 0, Math.PI * 2);
      g2.lineWidth = 4;
      g2.strokeStyle = LANE_COLORS[l];
      g2.fillStyle = fl ? LANE_COLORS[l] + '66' : 'transparent';
      g2.fill();
      g2.stroke();
      g2.fillStyle = '#ffffffaa';
      g2.font = `900 ${finePointer ? 18 : 14}px ${UI_FONT}`;
      g2.textAlign = 'center';
      g2.textBaseline = 'middle';
      g2.fillText(finePointer ? (l ? 'J' : 'F') : 'TAP', cx, hitY);
    }

    for (const n of notes) {
      if (n.done) continue;
      const dt = n.t - t;
      if (dt > travel || dt < -WIN.good) continue;
      const y = hitY - (dt / travel) * hitY;
      const cx = laneW * n.lane + laneW / 2;
      g2.beginPath();
      g2.arc(cx, y, r * 0.78, 0, Math.PI * 2);
      g2.fillStyle = LANE_COLORS[n.lane];
      g2.fill();
      g2.fillStyle = '#0008';
      g2.font = `${Math.round(r * 0.8)}px system-ui`;
      g2.fillText('♪', cx, y + 1);
    }

    // 상단 진행바 + 콤보
    const progress = Math.max(0, Math.min(1, (t - countIn) / playLen));
    g2.fillStyle = '#ffffff22';
    g2.fillRect(16, 16, W - 32, 6);
    g2.fillStyle = '#ff3d7f';
    g2.fillRect(16, 16, (W - 32) * progress, 6);
    if (combo >= 3) {
      g2.fillStyle = '#fff';
      g2.font = `900 16px ${UI_FONT}`;
      g2.fillText(`${combo} COMBO`, W / 2, 44);
    }

    if (feedback && t - feedback.at < 0.45) {
      g2.globalAlpha = 1 - (t - feedback.at) / 0.45;
      g2.fillStyle = feedback.color;
      g2.font = `${Math.round(Math.min(W, 440) / 7)}px ${SCORE_FONT}`; // PERFECT · GOOD · MISS
      g2.fillText(feedback.text, W / 2, H * 0.42);
      g2.globalAlpha = 1;
    }

    if (t < countIn) {
      const n = 3 - Math.floor(t / beat);
      g2.fillStyle = '#fff';
      g2.font = `900 ${Math.round(Math.min(W, 440) / 3.5)}px ${UI_FONT}`;
      g2.fillText(t < 0 ? '' : n > 0 ? String(n) : 'GO!', W / 2, H * 0.4);
      g2.font = `900 15px ${UI_FONT}`;
      g2.fillStyle = '#ffffffaa';
      g2.fillText(finePointer ? 'F / J 키로 연주' : '왼쪽 · 오른쪽을 탭해서 연주', W / 2, H * 0.4 + 70);
    }

    if (t > end + 0.4 && !finished) return finish();
    raf = requestAnimationFrame(draw);
  }

  function finish() {
    finished = true;
    cancelAnimationFrame(raf);
    canvas.removeEventListener('pointerdown', onPointer);
    window.removeEventListener('keydown', onKey);
    window.removeEventListener('resize', resize);
    const accuracy = notes.length ? (stats.perfect + stats.good * 0.6) / notes.length : 0;
    onDone({ accuracy, ...stats });
  }

  raf = requestAnimationFrame(draw);
}
