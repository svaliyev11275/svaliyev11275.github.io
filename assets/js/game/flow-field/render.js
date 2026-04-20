/* flow-field/render.js — canvas setup + additive-blend particle draw. */

export function createRenderer(canvas, config) {
  const dpr = Math.min(window.devicePixelRatio || 1, 2);

  function resize() {
    const rect = canvas.getBoundingClientRect();
    const w = Math.max(1, Math.floor(rect.width));
    const h = Math.max(1, Math.floor(rect.height));
    canvas.width  = w * dpr;
    canvas.height = h * dpr;
    const ctx = canvas.getContext("2d", { willReadFrequently: false });
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    return { ctx, w, h };
  }

  let { ctx, w, h } = resize();

  ctx.fillStyle = config.bgColor;
  ctx.fillRect(0, 0, w, h);

  function drawFrame(particles, t) {
    ctx.globalCompositeOperation = "source-over";
    ctx.fillStyle = `rgba(11, 12, 20, ${config.fadeAlpha})`;
    ctx.fillRect(0, 0, w, h);

    ctx.globalCompositeOperation = "lighter";

    const count = particles.length / 4;
    const hue = config.hueBase + Math.sin(t / config.hueTimeScale) * config.hueRange;
    ctx.fillStyle = `hsl(${hue}, 70%, 60%)`;
    for (let i = 0; i < count; i++) {
      const base = i * 4;
      const x = particles[base + 0] | 0;
      const y = particles[base + 1] | 0;
      ctx.fillRect(x, y, 1, 1);
    }

    ctx.globalCompositeOperation = "source-over";
  }

  function handleResize() {
    ({ ctx, w, h } = resize());
    ctx.fillStyle = config.bgColor;
    ctx.fillRect(0, 0, w, h);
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
