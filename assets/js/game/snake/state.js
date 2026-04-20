/* snake/state.js — pure reducer.
   Status FSM: "idle" | "playing" | "paused" | "over"
   Reference: CLAUDE.md §B.6, §A.6. */

const DIRS = {
  up:    { x: 0, y: -1 },
  down:  { x: 0, y:  1 },
  left:  { x: -1, y: 0 },
  right: { x: 1,  y: 0 },
};

function randEmptyCell(state) {
  const occupied = new Set(state.snake.map(s => `${s.x},${s.y}`));
  const empties = [];
  for (let y = 0; y < state.rows; y++) {
    for (let x = 0; x < state.cols; x++) {
      if (!occupied.has(`${x},${y}`)) empties.push({ x, y });
    }
  }
  return empties[Math.floor(Math.random() * empties.length)];
}

export function initial(config) {
  const cx = Math.floor(config.cols / 2);
  const cy = Math.floor(config.rows / 2);
  const snake = [
    { x: cx,     y: cy },
    { x: cx - 1, y: cy },
    { x: cx - 2, y: cy },
  ];
  const seed = {
    cols: config.cols,
    rows: config.rows,
    snake,
    dir: { x: 1, y: 0 },
    pendingDir: null,
    food: { x: 0, y: 0 },
    score: 0,
    hiscore: 0,
    status: "idle",
    tickHz: config.tickHzStart,
    pellets: 0,
    _scorePerPellet: config.scorePerPellet,
    _pelletsPerStep: config.pelletsPerStep,
    _tickHzStart:    config.tickHzStart,
    _tickHzMax:      config.tickHzMax,
    _tickHzStep:     config.tickHzStep,
  };
  seed.food = randEmptyCell(seed);
  return seed;
}

function isReversal(currentDir, nextDir) {
  return currentDir.x + nextDir.x === 0 && currentDir.y + nextDir.y === 0;
}

export function update(state, action) {
  switch (action.type) {
    case "turn": {
      const next = DIRS[action.dir];
      if (!next) return state;
      if (isReversal(state.dir, next)) return state;
      return { ...state, pendingDir: next };
    }

    case "start": {
      return { ...state, status: "playing" };
    }

    case "pause": {
      if (state.status === "playing") return { ...state, status: "paused" };
      if (state.status === "paused")  return { ...state, status: "playing" };
      return state;
    }

    case "reset": {
      const fresh = initial({
        cols:           state.cols,
        rows:           state.rows,
        scorePerPellet: state._scorePerPellet,
        pelletsPerStep: state._pelletsPerStep,
        tickHzStart:    state._tickHzStart,
        tickHzMax:      state._tickHzMax,
        tickHzStep:     state._tickHzStep,
      });
      return { ...fresh, hiscore: state.hiscore };
    }

    case "tick": {
      if (state.status !== "playing") return state;
      const dir = state.pendingDir || state.dir;
      const head = state.snake[0];
      const newHead = { x: head.x + dir.x, y: head.y + dir.y };

      const hitWall =
        newHead.x < 0 || newHead.x >= state.cols ||
        newHead.y < 0 || newHead.y >= state.rows;

      const ate = !hitWall && newHead.x === state.food.x && newHead.y === state.food.y;
      const bodyToCheck = ate ? state.snake : state.snake.slice(0, -1);
      const hitSelf = !hitWall && bodyToCheck.some(s => s.x === newHead.x && s.y === newHead.y);

      if (hitWall || hitSelf) {
        return {
          ...state,
          status: "over",
          hiscore: Math.max(state.hiscore, state.score),
        };
      }

      const newSnake = ate
        ? [newHead, ...state.snake]
        : [newHead, ...state.snake.slice(0, -1)];

      let next = { ...state, dir, pendingDir: null, snake: newSnake };

      if (ate) {
        next.score   = state.score + state._scorePerPellet;
        next.pellets = state.pellets + 1;
        next.food    = randEmptyCell(next);
        const steps  = Math.floor(next.pellets / state._pelletsPerStep);
        const speed  = state._tickHzStart + steps * state._tickHzStep;
        next.tickHz  = Math.min(speed, state._tickHzMax);
      }

      return next;
    }

    default:
      return state;
  }
}
