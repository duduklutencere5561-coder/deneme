// ---------- 2048 ----------
(function () {
  const SIZE = 4, GAP = 12, TILE = 72;
  const COLORS = {
    2: '#e8d9c8', 4: '#e3cbb0', 8: '#e8a06a', 16: '#e08245', 32: '#d96a3a',
    64: '#c4502e', 128: '#d6c267', 256: '#d4ba4a', 512: '#cdae33',
    1024: '#c6a31d', 2048: '#bd9700'
  };

  let grid, score = 0;
  let best = Number(localStorage.getItem('best2048') || 0);

  const boardEl = document.getElementById('board');
  const tilesEl = document.getElementById('tiles');
  const scoreEl = document.getElementById('score');
  const bestEl = document.getElementById('best');
  bestEl.textContent = best;

  for (let i = 0; i < SIZE * SIZE; i++) {
    const c = document.createElement('div');
    c.className = 'cell';
    boardEl.appendChild(c);
  }

  function init() {
    grid = Array.from({ length: SIZE }, () => Array(SIZE).fill(0));
    score = 0;
    scoreEl.textContent = 0;
    addTile();
    addTile();
    render();
  }

  function addTile() {
    const empty = [];
    for (let r = 0; r < SIZE; r++)
      for (let c = 0; c < SIZE; c++)
        if (grid[r][c] === 0) empty.push([r, c]);
    if (!empty.length) return;
    const [r, c] = empty[Math.floor(Math.random() * empty.length)];
    grid[r][c] = Math.random() < .9 ? 2 : 4;
  }

  function render() {
    tilesEl.innerHTML = '';
    for (let r = 0; r < SIZE; r++)
      for (let c = 0; c < SIZE; c++) {
        const v = grid[r][c];
        if (!v) continue;
        const t = document.createElement('div');
        t.className = 'tile';
        t.textContent = v;
        t.style.left = c * (TILE + GAP) + 'px';
        t.style.top = r * (TILE + GAP) + 'px';
        t.style.background = COLORS[v] || '#1c1a17';
        if (v >= 8 && v < 128) t.style.color = '#fff';
        if (v > 4) t.style.fontSize = (v >= 1000 ? '22px' : '28px');
        tilesEl.appendChild(t);
      }
    scoreEl.textContent = score;
    if (score > best) {
      best = score;
      bestEl.textContent = best;
      localStorage.setItem('best2048', best);
    }
  }

  function slide(row) {
    let arr = row.filter(x => x);
    for (let i = 0; i < arr.length - 1; i++) {
      if (arr[i] === arr[i + 1]) {
        arr[i] *= 2;
        score += arr[i];
        arr.splice(i + 1, 1);
      }
    }
    while (arr.length < SIZE) arr.push(0);
    return arr;
  }

  function move(dir) {
    const old = JSON.stringify(grid);
    if (dir === 'left') grid = grid.map(slide);
    if (dir === 'right') grid = grid.map(r => slide(r.reverse()).reverse());
    if (dir === 'up') {
      for (let c = 0; c < SIZE; c++) {
        let col = slide(grid.map(r => r[c]));
        for (let r = 0; r < SIZE; r++) grid[r][c] = col[r];
      }
    }
    if (dir === 'down') {
      for (let c = 0; c < SIZE; c++) {
        let col = slide(grid.map(r => r[c]).reverse()).reverse();
        for (let r = 0; r < SIZE; r++) grid[r][c] = col[r];
      }
    }
    if (old !== JSON.stringify(grid)) {
      addTile();
      render();
    }
  }

  document.addEventListener('keydown', e => {
    const k = { ArrowLeft: 'left', ArrowRight: 'right', ArrowUp: 'up', ArrowDown: 'down' }[e.key];
    if (k) { e.preventDefault(); move(k); }
  });

  // dokunmatik
  let sx, sy;
  boardEl.addEventListener('touchstart', e => {
    sx = e.touches[0].clientX;
    sy = e.touches[0].clientY;
  }, { passive: true });
  boardEl.addEventListener('touchend', e => {
    const dx = e.changedTouches[0].clientX - sx;
    const dy = e.changedTouches[0].clientY - sy;
    if (Math.max(Math.abs(dx), Math.abs(dy)) < 25) return;
    if (Math.abs(dx) > Math.abs(dy)) move(dx > 0 ? 'right' : 'left');
    else move(dy > 0 ? 'down' : 'up');
  });

  document.getElementById('newgame').addEventListener('click', init);
  init();
})();
