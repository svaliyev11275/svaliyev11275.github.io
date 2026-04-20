/* flow-field/particles.js — Float32Array particle pool + advection. */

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

export function advect(particles, width, height, t, config) {
  const count = particles.length / 4;
  const k = config.flowScale;
  const ts = config.timeScale;
  const s  = config.speed;

  for (let i = 0; i < count; i++) {
    const base = i * 4;
    const x = particles[base + 0];
    const y = particles[base + 1];

    const angle = (Math.sin(x * k) * Math.cos(y * k + t * ts)) * Math.PI * 2;
    const vx = Math.cos(angle) * s;
    const vy = Math.sin(angle) * s;

    let nx = x + vx;
    let ny = y + vy;

    if (nx < 0) nx += width;
    else if (nx >= width) nx -= width;
    if (ny < 0) ny += height;
    else if (ny >= height) ny -= height;

    particles[base + 0] = nx;
    particles[base + 1] = ny;
    particles[base + 2] = vx;
    particles[base + 3] = vy;
  }
}
