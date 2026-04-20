/* shared/loop.js — fixed-timestep accumulator loop
   Decouples simulation from rendering, deterministic across frame rates,
   safe against tab-blur jumps via delta clamping.

   Reference: CLAUDE.md §B.2.

   Usage:
     const loop = createLoop({
       update: (dtSeconds) => { ... },
       render: (alpha) => { ... },
       tickHz: 60,           // simulation rate
       maxFrameMs: 250,      // delta clamp
     });
     loop.start();
*/

export function createLoop({ update, render, tickHz = 60, maxFrameMs = 250 }) {
  const stepMs = 1000 / tickHz;
  let last = 0;
  let acc = 0;
  let running = false;
  let rafId = 0;

  function frame(now) {
    if (!running) return;
    let delta = now - last;
    last = now;
    if (delta > maxFrameMs) delta = maxFrameMs;
    acc += delta;
    while (acc >= stepMs) {
      update(stepMs / 1000);
      acc -= stepMs;
    }
    if (acc < 0) acc = 0;            // floating-point drift safety
    render(acc / stepMs);
    rafId = requestAnimationFrame(frame);
  }

  return {
    start() {
      if (running) return;
      running = true;
      last = performance.now();
      rafId = requestAnimationFrame(frame);
    },
    stop() {
      running = false;
      cancelAnimationFrame(rafId);
    },
    toggle() {
      if (running) this.stop();
      else this.start();
    },
  };
}
