// 미니게임 1: 사운드체크.
// 튜닝 미터 바늘이 좌우로 움직이고, 초록 구간에 들어왔을 때 탭(또는 아무 키)해서 멈춘다. 3라운드.
// 노란 가운데 구간 = PERFECT, 초록 구간 = GOOD, 그 밖 = MISS

/**
 * @param {HTMLElement} root
 * @param {{cfg: object, onDone: (r:{accuracy:number, perfect:number, good:number, miss:number}) => void}} opts
 */
export function runSoundcheck(root, { cfg, onDone }) {
  const fine = matchMedia('(pointer: fine)').matches;
  root.innerHTML = `
    <div class="sc">
      <p class="eyebrow">Sound Check</p>
      <h2 class="sc-round">라운드 1 / ${cfg.rounds}</h2>
      <p class="muted small">${fine ? '아무 키나 눌러' : '화면을 탭해서'} 바늘을 <b class="g">초록 구간</b>에 멈춰요. 가운데 <b class="y">노란 구간</b>이면 퍼펙트!</p>
      <div class="meter" aria-hidden="true">
        <div class="zone good"><div class="zone perfect"></div></div>
        <div class="needle"></div>
      </div>
      <div class="sc-dots">${Array.from({ length: cfg.rounds }, () => '<i></i>').join('')}</div>
      <p class="sc-feedback" aria-live="polite">준비…</p>
    </div>`;
  const meter = root.querySelector('.meter');
  const good = root.querySelector('.zone.good');
  const perfect = root.querySelector('.zone.perfect');
  const needle = root.querySelector('.needle');
  const roundEl = root.querySelector('.sc-round');
  const fb = root.querySelector('.sc-feedback');
  const dots = [...root.querySelectorAll('.sc-dots i')];

  const stats = { perfect: 0, good: 0, miss: 0 };
  let round = 0;
  let zone = { start: 0, width: 0 };
  let running = false;
  let startAt = 0;
  let pos = 0;
  let raf = 0;

  function setupRound() {
    const w = cfg.goodZone[round];
    zone = { start: 0.08 + Math.random() * (0.84 - w), width: w };
    good.style.left = `${zone.start * 100}%`;
    good.style.width = `${w * 100}%`;
    const pw = cfg.perfectRatio * 100;
    perfect.style.left = `${(100 - pw) / 2}%`;
    perfect.style.width = `${pw}%`;
    roundEl.textContent = `라운드 ${round + 1} / ${cfg.rounds}`;
    fb.textContent = '준비…';
    fb.className = 'sc-feedback';
    setTimeout(() => {
      fb.textContent = '지금!';
      running = true;
      startAt = performance.now() + Math.random() * 400; // 시작 위치를 매번 다르게
      raf = requestAnimationFrame(tick);
    }, 700);
  }

  function tick(now) {
    const t = Math.max(0, now - startAt) / 1000;
    const phase = (t * cfg.speeds[round]) % 2; // 0→1→0 왕복
    pos = phase < 1 ? phase : 2 - phase;
    needle.style.left = `${pos * 100}%`;
    if (running) raf = requestAnimationFrame(tick);
  }

  function stop(e) {
    if (!running) return;
    if (e) e.preventDefault();
    running = false;
    cancelAnimationFrame(raf);
    const center = zone.start + zone.width / 2;
    const half = zone.width / 2;
    const d = Math.abs(pos - center);
    let res;
    if (d <= half * cfg.perfectRatio) res = 'perfect';
    else if (d <= half) res = 'good';
    else res = 'miss';
    stats[res]++;
    dots[round].className = res;
    fb.textContent = { perfect: 'PERFECT!', good: 'GOOD', miss: 'MISS…' }[res];
    fb.className = `sc-feedback ${res}`;
    meter.classList.add('hit');
    setTimeout(() => meter.classList.remove('hit'), 200);
    round++;
    if (round < cfg.rounds) setTimeout(setupRound, 800);
    else setTimeout(finish, 900);
  }

  const onKey = (e) => {
    if (e.repeat || e.metaKey || e.ctrlKey) return;
    stop(e);
  };
  root.addEventListener('pointerdown', stop);
  window.addEventListener('keydown', onKey);

  function finish() {
    root.removeEventListener('pointerdown', stop);
    window.removeEventListener('keydown', onKey);
    onDone({ accuracy: (stats.perfect + stats.good * 0.6) / cfg.rounds, ...stats });
  }

  setupRound();
}
