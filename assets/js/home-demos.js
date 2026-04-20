/* home-demos.js — looping mini-trailers for home featured cards.
   Self-contained; no imports from game modules (keeps Home lightweight).
   Pause when off-screen via IntersectionObserver.
   Honor prefers-reduced-motion — render one static frame, stop.

   All canvases use a 600x400 buffer (exact 3:2) to match card cover aspect.
   Each demo draws its natural geometry centered inside; margins fill with
   a demo-specific background color. No CSS object-fit needed. */

const CANVAS_W = 600;
const CANVAS_H = 400;

const reduceMotion = matchMedia("(prefers-reduced-motion: reduce)").matches;

function setup(canvas, bgColor) {
  const dpr = Math.min(window.devicePixelRatio || 1, 2);
  canvas.width  = CANVAS_W * dpr;
  canvas.height = CANVAS_H * dpr;
  const ctx = canvas.getContext("2d");
  ctx.scale(dpr, dpr);
  ctx.fillStyle = bgColor;
  ctx.fillRect(0, 0, CANVAS_W, CANVAS_H);
  return { ctx, w: CANVAS_W, h: CANVAS_H };
}

// ---------- Snake trailer ----------

function demoSnake(canvas) {
  const COLS = 20, ROWS = 13, CELL = 25;
  const GRID_W = COLS * CELL;         // 500
  const GRID_H = ROWS * CELL;         // 325
  const OX = (CANVAS_W - GRID_W) / 2; // 50
  const OY = (CANVAS_H - GRID_H) / 2; // 37.5
  const C = { bg: "#0F1A1A", body: "#1E8A8A", head: "#3FB5B5", food: "#D69A2E" };
  const { ctx, w, h } = setup(canvas, C.bg);

  let snake, food, dir, raf = 0, last = 0;

  function spawnFood() {
    while (true) {
      const p = { x: (Math.random() * COLS) | 0, y: (Math.random() * ROWS) | 0 };
      if (!snake.some(s => s.x === p.x && s.y === p.y)) return p;
    }
  }

  function reset() {
    snake = [{ x: 10, y: 6 }, { x: 9, y: 6 }, { x: 8, y: 6 }];
    dir = { x: 1, y: 0 };
    food = spawnFood();
  }

  function chooseDir() {
    const head = snake[0];
    const opts = [{ x: 1, y: 0 }, { x: -1, y: 0 }, { x: 0, y: 1 }, { x: 0, y: -1 }]
      .filter(d => (d.x + dir.x !== 0 || d.y + dir.y !== 0))
      .filter(d => {
        const nx = head.x + d.x, ny = head.y + d.y;
        if (nx < 0 || nx >= COLS || ny < 0 || ny >= ROWS) return false;
        return !snake.slice(0, -1).some(s => s.x === nx && s.y === ny);
      });
    opts.sort((a, b) =>
      (Math.abs(head.x + a.x - food.x) + Math.abs(head.y + a.y - food.y))
      - (Math.abs(head.x + b.x - food.x) + Math.abs(head.y + b.y - food.y))
    );
    return opts[0] || dir;
  }

  function tick() {
    dir = chooseDir();
    const head = snake[0];
    const nx = head.x + dir.x, ny = head.y + dir.y;
    const ate = nx === food.x && ny === food.y;
    snake = ate ? [{ x: nx, y: ny }, ...snake] : [{ x: nx, y: ny }, ...snake.slice(0, -1)];
    if (ate) food = spawnFood();
    if (snake.length > 18) reset();
  }

  function render() {
    ctx.fillStyle = C.bg; ctx.fillRect(0, 0, w, h);
    for (let i = 0; i < snake.length; i++) {
      ctx.fillStyle = i === 0 ? C.head : C.body;
      ctx.fillRect(OX + snake[i].x * CELL + 2, OY + snake[i].y * CELL + 2, CELL - 4, CELL - 4);
    }
    ctx.fillStyle = C.food;
    ctx.fillRect(OX + food.x * CELL + 5, OY + food.y * CELL + 5, CELL - 10, CELL - 10);
  }

  function frame(now) {
    if (now - last >= 130) { tick(); last = now; }
    render();
    raf = requestAnimationFrame(frame);
  }

  reset();
  render();
  return {
    start() { last = performance.now(); raf = requestAnimationFrame(frame); },
    stop()  { cancelAnimationFrame(raf); },
  };
}

// ---------- 2048 trailer ----------

function demo2048(canvas) {
  const SIZE = 4, CELL = 72, GAP = 6;
  const BOARD = SIZE * CELL + (SIZE + 1) * GAP;  // 318
  const OX = (CANVAS_W - BOARD) / 2;             // 141
  const OY = (CANVAS_H - BOARD) / 2;             // 41
  const BG = "#E7E4DC";
  const { ctx, w, h } = setup(canvas, BG);
  const colors = { 2: "#F5ECD7", 4: "#EADFBE", 8: "#E0C89A", 16: "#D69A2E", 32: "#C27F20", 64: "#A66418", 128: "#8A4A12", 256: "#6E3B10", 512: "#532C0C" };
  const inkLight = { 2: "#2E2A20", 4: "#2E2A20" };
  let board = new Array(16).fill(0), raf = 0, last = 0, step = 0;
  const dirs = ["left", "up", "right", "down"];

  function spawn() {
    const empties = [];
    for (let i = 0; i < 16; i++) if (board[i] === 0) empties.push(i);
    if (empties.length === 0) return;
    board[empties[(Math.random() * empties.length) | 0]] = Math.random() < 0.9 ? 2 : 4;
  }

  function moveLeft() {
    let changed = false;
    for (let r = 0; r < 4; r++) {
      const row = board.slice(r * 4, r * 4 + 4).filter(v => v !== 0);
      for (let i = 0; i < row.length - 1; i++) if (row[i] === row[i + 1]) { row[i] *= 2; row.splice(i + 1, 1); }
      while (row.length < 4) row.push(0);
      for (let c = 0; c < 4; c++) { if (board[r * 4 + c] !== row[c]) changed = true; board[r * 4 + c] = row[c]; }
    }
    return changed;
  }

  function rotateCW() {
    const n = new Array(16).fill(0);
    for (let r = 0; r < 4; r++) for (let c = 0; c < 4; c++) n[c * 4 + (3 - r)] = board[r * 4 + c];
    board = n;
  }

  function move(dir) {
    const rots = { left: 0, up: 3, right: 2, down: 1 }[dir];
    for (let i = 0; i < rots; i++) rotateCW();
    const changed = moveLeft();
    for (let i = 0; i < (4 - rots) % 4; i++) rotateCW();
    return changed;
  }

  function nextStep() {
    for (let i = 0; i < 4; i++) { if (move(dirs[step++ % 4])) { spawn(); return; } }
    board = new Array(16).fill(0); spawn(); spawn();
  }

  function render() {
    ctx.fillStyle = BG; ctx.fillRect(0, 0, w, h);
    for (let r = 0; r < SIZE; r++) {
      for (let c = 0; c < SIZE; c++) {
        const v = board[r * SIZE + c];
        const x = OX + GAP + c * (CELL + GAP);
        const y = OY + GAP + r * (CELL + GAP);
        ctx.fillStyle = v === 0 ? "rgba(17,17,17,0.08)" : (colors[v] || "#1E8A8A");
        ctx.beginPath(); ctx.roundRect(x, y, CELL, CELL, 5); ctx.fill();
        if (v !== 0) {
          ctx.fillStyle = inkLight[v] || "#FAFAF7";
          ctx.font = `700 ${v < 100 ? 28 : v < 1000 ? 22 : 18}px "Fraunces", Georgia, serif`;
          ctx.textAlign = "center"; ctx.textBaseline = "middle";
          ctx.fillText(String(v), x + CELL / 2, y + CELL / 2);
        }
      }
    }
  }

  spawn(); spawn(); render();
  function frame(now) {
    if (now - last >= 650) { nextStep(); last = now; }
    render();
    raf = requestAnimationFrame(frame);
  }

  return {
    start() { last = performance.now(); raf = requestAnimationFrame(frame); },
    stop()  { cancelAnimationFrame(raf); },
  };
}

// ---------- Flow Field trailer ----------

function demoFlow(canvas) {
  const { ctx, w, h } = setup(canvas, "#0B0C14");
  const count = 1800;
  const P = new Float32Array(count * 4);
  for (let i = 0; i < count; i++) {
    P[i * 4]     = Math.random() * w;
    P[i * 4 + 1] = Math.random() * h;
  }
  let raf = 0;

  function frame(now) {
    const t = now * 0.001;
    ctx.globalCompositeOperation = "source-over";
    ctx.fillStyle = "rgba(11,12,20,0.08)"; ctx.fillRect(0, 0, w, h);
    ctx.globalCompositeOperation = "lighter";
    ctx.fillStyle = `hsl(${280 + Math.sin(t / 6) * 60}, 70%, 60%)`;
    const k = 0.012;
    for (let i = 0; i < count; i++) {
      const b = i * 4;
      let x = P[b], y = P[b + 1];
      const a = Math.sin(x * k) * Math.cos(y * k + t * 0.3) * Math.PI * 2;
      x += Math.cos(a) * 1.0; y += Math.sin(a) * 1.0;
      if (x < 0) x += w; else if (x >= w) x -= w;
      if (y < 0) y += h; else if (y >= h) y -= h;
      P[b] = x; P[b + 1] = y;
      ctx.fillRect(x | 0, y | 0, 1, 1);
    }
    ctx.globalCompositeOperation = "source-over";
    raf = requestAnimationFrame(frame);
  }

  return {
    start() { raf = requestAnimationFrame(frame); },
    stop()  { cancelAnimationFrame(raf); },
  };
}

// ---------- Wire trailers to data-demo canvases ----------

const DEMOS = { snake: demoSnake, "2048": demo2048, flow: demoFlow };

const io = "IntersectionObserver" in window
  ? new IntersectionObserver((entries) => {
      for (const e of entries) {
        const ctrl = e.target._demo;
        if (!ctrl) continue;
        if (e.isIntersecting) ctrl.start(); else ctrl.stop();
      }
    }, { threshold: 0.1 })
  : null;

document.querySelectorAll("canvas[data-demo]").forEach((canvas) => {
  const fn = DEMOS[canvas.dataset.demo];
  if (!fn) return;
  const ctrl = fn(canvas);
  canvas._demo = ctrl;
  if (reduceMotion) return;   // static first frame only
  if (io) io.observe(canvas);
  else    ctrl.start();
});
