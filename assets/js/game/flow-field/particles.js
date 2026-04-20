/* flow-field/particles.js — Float32Array particle pool + force computation.
   Layout: 4 floats per particle (x, y, vx, vy).
   advect() is the mutating driver; computeParticleForces() is the pure helper
   that can be unit-tested without a canvas. */

export function seed(width, height, count) {
  const arr = new Float32Array(count * 4);
  for (let i = 0; i < count; i++) {
    const base = i * 4;
    arr[base + 0] = Math.random() * width;
    arr[base + 1] = Math.random() * height;
    arr[base + 2] = 0;
    arr[base + 3] = 0;
  }
  return arr;
}

// Pure helper — given particle state + world state, return next velocity.
// No mutation. No globals. Deterministic.
export function computeParticleForces(x, y, vx, vy, pointer, bursts, t, config) {
  // 1. Base field
  const baseAngle = Math.sin(x * config.flowScale)
                  * Math.cos(y * config.flowScale + t * config.timeScale)
                  * Math.PI * 2;
  let fvx = Math.cos(baseAngle) * config.FIELD_STRENGTH;
  let fvy = Math.sin(baseAngle) * config.FIELD_STRENGTH;

  // 2. Magnet — attracts toward pointer.
  if (pointer.active) {
    const dx = pointer.x - x;
    const dy = pointer.y - y;
    const d2 = Math.max(config.MIN_DIST_SQ, dx * dx + dy * dy);
    const invD = 1 / Math.sqrt(d2);
    const pull = config.MAGNET_STRENGTH / d2;
    fvx += dx * invD * pull;
    fvy += dy * invD * pull;
  }

  // 3. Bursts — push outward from each active burst point.
  for (let bi = 0; bi < bursts.length; bi++) {
    const b = bursts[bi];
    const dx = x - b.x;
    const dy = y - b.y;
    const d2 = Math.max(config.MIN_DIST_SQ, dx * dx + dy * dy);
    const invD = 1 / Math.sqrt(d2);
    const push = b.strength / d2;
    fvx += dx * invD * push;
    fvy += dy * invD * push;
  }

  // 4. Integrate velocity with damping.
  let nvx = vx * config.DAMPING + fvx;
  let nvy = vy * config.DAMPING + fvy;

  // 5. Speed cap — prevents runaway on aggressive cursor drag.
  const s2 = nvx * nvx + nvy * nvy;
  if (s2 > config.V_MAX_SQ) {
    const scale = config.V_MAX / Math.sqrt(s2);
    nvx *= scale;
    nvy *= scale;
  }

  return { vx: nvx, vy: nvy };
}

// advect() — mutating driver. Wraps computeParticleForces() over the whole pool.
export function advect(particles, width, height, t, config, pointer, bursts) {
  const count = particles.length / 4;
  for (let i = 0; i < count; i++) {
    const base = i * 4;
    const x  = particles[base + 0];
    const y  = particles[base + 1];
    const vx = particles[base + 2];
    const vy = particles[base + 3];

    const f = computeParticleForces(x, y, vx, vy, pointer, bursts, t, config);

    let nx = x + f.vx;
    let ny = y + f.vy;
    if (nx < 0) nx += width;
    else if (nx >= width) nx -= width;
    if (ny < 0) ny += height;
    else if (ny >= height) ny -= height;

    particles[base + 0] = nx;
    particles[base + 1] = ny;
    particles[base + 2] = f.vx;
    particles[base + 3] = f.vy;
  }
}
