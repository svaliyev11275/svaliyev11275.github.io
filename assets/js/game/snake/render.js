/* snake/render.js — canvas drawing only. No game logic.
   DPR-aware setup, integer pixel coords, batched fills. */

export function createRenderer(canvas, config) {
  const dpr = Math.min(window.devicePixelRatio || 1, 2);
  const cssW = config.cols * config.cellPx;
  const cssH = config.rows * config.cellPx;

  canvas.width  = cssW * dpr;
  canvas.height = cssH * dpr;
  // Display size capped by .pd__canvas CSS (min(100%, 512px), aspect-ratio 1/1).
  // Don't set canvas.style.width here — would override responsive CSS.

  const ctx = canvas.getContext("2d", { willReadFrequently: false });
  ctx.scale(dpr, dpr);

  const c = config.colors;
  const cell = config.cellPx;

  function drawGrid() {
    ctx.fillStyle = c.bg;
    ctx.fillRect(0, 0, cssW, cssH);

    ctx.fillStyle = c.grid;
    for (let y = 0; y <= config.rows; y++) {
      ctx.fillRect(0, y * cell - 0.5, cssW, 1);
    }
    for (let x = 0; x <= config.cols; x++) {
      ctx.fillRect(x * cell - 0.5, 0, 1, cssH);
    }
  }

  function drawFood(food) {
    ctx.fillStyle = c.food;
    const pad = 4;
    ctx.fillRect(
      Math.floor(food.x * cell + pad),
      Math.floor(food.y * cell + pad),
      cell - pad * 2,
      cell - pad * 2,
    );
  }

  function drawSnake(snake) {
    for (let i = 0; i < snake.length; i++) {
      const seg = snake[i];
      ctx.fillStyle = i === 0 ? c.snakeHead : c.snake;
      const pad = i === 0 ? 1 : 2;
      ctx.fillRect(
        Math.floor(seg.x * cell + pad),
        Math.floor(seg.y * cell + pad),
        cell - pad * 2,
        cell - pad * 2,
      );
    }
  }

  function drawOverlay(text, sub) {
    ctx.fillStyle = "rgba(15, 26, 26, 0.78)";
    ctx.fillRect(0, 0, cssW, cssH);

    ctx.fillStyle = c.text;
    ctx.font = `700 28px "Fraunces", Georgia, serif`;
    ctx.textAlign = "center";
    ctx.fillText(text, cssW / 2, cssH / 2 - 8);

    if (sub) {
      ctx.font = `400 12px "JetBrains Mono", monospace`;
      ctx.fillStyle = c.ghost;
      ctx.fillText(sub, cssW / 2, cssH / 2 + 18);
    }
  }

  return {
    render(state /*, alpha */) {
      drawGrid();
      drawFood(state.food);
      drawSnake(state.snake);

      if (state.status === "idle")    drawOverlay("Press a direction", "ARROWS · WASD · TAP A D-PAD");
      if (state.status === "paused")  drawOverlay("Paused", "P · ESC TO RESUME");
      if (state.status === "over")    drawOverlay("Game over", `SCORE ${state.score} · BEST ${state.hiscore}`);
    },
  };
}
