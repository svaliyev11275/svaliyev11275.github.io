/* flow-field/render.js — canvas setup + additive-blend draw.
   Velocity-reactive palette with 16 quantized buckets for batching.
   Renders cursor ring + expanding burst rings for input feedback. */

export function createRenderer(canvas, config, onResize) {
  const dpr = Math.min(window.devicePixelRatio || 1, 2);
  const bucketPool = Array.from({ length: config.PALETTE_STEPS }, () => []);
  let palette = new Array(config.PALETTE_STEPS);
  let lastPaletteShift = -Infinity;

  function resize() {
    const rect = canvas.getBoundingClientRect();
    const w = Math.max(1, Math.floor(rect.width));
    const h = Math.max(1, Math.floor(rect.height));
    canvas.width  = w * dpr;
    canvas.height = h * dpr;
    const ctx = canvas.getContext("2d", { willReadFrequently: false });
    if (!ctx) {
      console.error("flow: 2d context unavailable");
      return null;
    }
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    return { ctx, w, h };
  }

  let rs = resize();
  if (!rs) throw new Error("flow: initial resize failed");
  let { ctx, w, h } = rs;
  ctx.fillStyle = config.bgColor;
  ctx.fillRect(0, 0, w, h);

  function rebuildPalette(timeShift) {
    const steps = config.PALETTE_STEPS;
    for (let i = 0; i < steps; i++) {
      const t = i / (steps - 1);
      const hue        = ((config.BASE_HUE + t * config.HUE_RANGE + timeShift) % 360 + 360) % 360;
      const saturation = 60 + t * 25;
      const lightness  = 35 + t * 35;
      palette[i] = `hsl(${hue.toFixed(1)}, ${saturation.toFixed(1)}%, ${lightness.toFixed(1)}%)`;
    }
  }

  function drawFrame(particles, t, pointer, bursts) {
    const timeShift = Math.sin(t / config.HUE_TIME_SCALE) * 15;
    if (Math.abs(timeShift - lastPaletteShift) > 0.5) {
      rebuildPalette(timeShift);
      lastPaletteShift = timeShift;
    }

    // 1. Fade overlay.
    ctx.globalCompositeOperation = "source-over";
    ctx.fillStyle = `rgba(${config.bgColorRGB}, ${config.fadeAlpha})`;
    ctx.fillRect(0, 0, w, h);

    // 2. Bucket particles by speed.
    for (let b = 0; b < bucketPool.length; b++) bucketPool[b].length = 0;
    const count = particles.length / 4;
    const steps = config.PALETTE_STEPS;
    const vNorm = config.V_NORM;
    for (let i = 0; i < count; i++) {
      const base = i * 4;
      const vx = particles[base + 2];
      const vy = particles[base + 3];
      const speed = Math.sqrt(vx * vx + vy * vy);
      let bi = (speed / vNorm * (steps - 1)) | 0;
      if (bi < 0) bi = 0;
      else if (bi >= steps) bi = steps - 1;
      bucketPool[bi].push(particles[base + 0], particles[base + 1]);
    }

    // 3. Draw each bucket in one fillStyle pass (additive).
    ctx.globalCompositeOperation = "lighter";
    for (let b = 0; b < steps; b++) {
      const pts = bucketPool[b];
      if (pts.length === 0) continue;
      ctx.fillStyle = palette[b];
      for (let p = 0; p < pts.length; p += 2) {
        ctx.fillRect(pts[p] | 0, pts[p + 1] | 0, 1, 1);
      }
    }

    // 4. Cursor ring.
    ctx.globalCompositeOperation = "source-over";
    if (pointer.active) {
      ctx.strokeStyle = `rgba(250, 250, 247, ${config.cursorRingAlpha})`;
      ctx.lineWidth = 1;
      ctx.beginPath();
      ctx.arc(pointer.x, pointer.y, config.cursorRingRadius, 0, Math.PI * 2);
      ctx.stroke();
    }

    // 5. Burst rings.
    for (let bi = 0; bi < bursts.length; bi++) {
      const bu = bursts[bi];
      const age = t - bu.born;
      const radius = age * config.burstRingSpeed;
      const alpha = (bu.strength / config.BURST_STRENGTH_INIT) * config.burstRingAlpha;
      if (alpha < 0.005) continue;
      ctx.strokeStyle = `rgba(250, 250, 247, ${alpha.toFixed(3)})`;
      ctx.beginPath();
      ctx.arc(bu.x, bu.y, radius, 0, Math.PI * 2);
      ctx.stroke();
    }
  }

  function handleResize() {
    const next = resize();
    if (!next) return;
    ({ ctx, w, h } = next);
    ctx.fillStyle = config.bgColor;
    ctx.fillRect(0, 0, w, h);
    lastPaletteShift = -Infinity;
    if (typeof onResize === "function") onResize(w, h);
  }

  window.addEventListener("resize", handleResize);
  if ("ResizeObserver" in window) {
    const ro = new ResizeObserver(handleResize);
    ro.observe(canvas);
  }

  return {
    get width()  { return w; },
    get height() { return h; },
    drawFrame,
  };
}
