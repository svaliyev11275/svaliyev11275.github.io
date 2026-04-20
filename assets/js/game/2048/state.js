/* 2048/state.js — pure reducer.
   Board is a flat Array(size*size) of 0 or power-of-2.
   Index i = r*size + c where r, c in [0, size).

   Status FSM: "playing" | "won" | "over" */

function randomEmptyIndex(board) {
  const empties = [];
  for (let i = 0; i < board.length; i++) if (board[i] === 0) empties.push(i);
  if (empties.length === 0) return -1;
  return empties[Math.floor(Math.random() * empties.length)];
}

function spawnTile(board, probs) {
  const i = randomEmptyIndex(board);
  if (i === -1) return board;
  const roll = Math.random();
  const value = roll < probs[4] ? 4 : 2;
  const next = board.slice();
  next[i] = value;
  return next;
}

export function initial(config) {
  let board = new Array(config.size * config.size).fill(0);
  for (let i = 0; i < config.startTiles; i++) {
    board = spawnTile(board, config.spawnProbs);
  }
  return {
    size: config.size,
    board,
    score: 0,
    hiscore: 0,
    status: "playing",
    continueAfterWin: false,
    _winTile: config.winTile,
    _spawnProbs: config.spawnProbs,
  };
}

export function rotateCW(board, size) {
  const next = new Array(board.length).fill(0);
  for (let r = 0; r < size; r++) {
    for (let c = 0; c < size; c++) {
      next[c * size + (size - 1 - r)] = board[r * size + c];
    }
  }
  return next;
}

function slideRowLeft(row) {
  const nonZero = row.filter(v => v !== 0);
  const merged = [];
  let scoreGained = 0;
  let i = 0;
  while (i < nonZero.length) {
    if (i + 1 < nonZero.length && nonZero[i] === nonZero[i + 1]) {
      const sum = nonZero[i] * 2;
      merged.push(sum);
      scoreGained += sum;
      i += 2;
    } else {
      merged.push(nonZero[i]);
      i++;
    }
  }
  while (merged.length < row.length) merged.push(0);
  return { row: merged, scoreGained };
}

export function moveLeft(board, size) {
  const nextBoard = new Array(board.length);
  let totalScore = 0;
  let changed = false;
  for (let r = 0; r < size; r++) {
    const row = board.slice(r * size, r * size + size);
    const { row: slid, scoreGained } = slideRowLeft(row);
    for (let c = 0; c < size; c++) {
      nextBoard[r * size + c] = slid[c];
      if (slid[c] !== row[c]) changed = true;
    }
    totalScore += scoreGained;
  }
  return { board: nextBoard, scoreGained: totalScore, changed };
}

// Rotate trick: rotate board so the requested direction becomes "left",
// call moveLeft, then rotate back. Avoids writing four near-identical move
// functions. Rotations are CW; left=0, down=1, right=2, up=3.
const ROTATIONS_BEFORE = { left: 0, up: 3, right: 2, down: 1 };
const ROTATIONS_AFTER  = { left: 0, up: 1, right: 2, down: 3 };

function rotateN(board, size, n) {
  let b = board;
  for (let i = 0; i < n; i++) b = rotateCW(b, size);
  return b;
}

export function update(state, action) {
  switch (action.type) {
    case "move": {
      if (state.status === "over") return state;
      const dir = action.dir;
      if (!(dir in ROTATIONS_BEFORE)) return state;

      const pre = rotateN(state.board, state.size, ROTATIONS_BEFORE[dir]);
      const { board: after, scoreGained, changed } = moveLeft(pre, state.size);
      if (!changed) return state;

      const rolledBack = rotateN(after, state.size, ROTATIONS_AFTER[dir]);
      const withSpawn = spawnTile(rolledBack, state._spawnProbs);

      let next = {
        ...state,
        board: withSpawn,
        score: state.score + scoreGained,
      };

      if (next.score > next.hiscore) next.hiscore = next.score;

      if (!next.continueAfterWin && next.board.includes(state._winTile)) {
        next.status = "won";
      }

      return next;
    }

    case "continue": {
      return { ...state, continueAfterWin: true, status: "playing" };
    }

    case "checkGameOver": {
      const hasEmpty = state.board.some(v => v === 0);
      if (hasEmpty) return state;
      const s = state.size;
      for (let r = 0; r < s; r++) {
        for (let c = 0; c < s; c++) {
          const i = r * s + c;
          if (c + 1 < s && state.board[i] === state.board[i + 1]) return state;
          if (r + 1 < s && state.board[i] === state.board[i + s]) return state;
        }
      }
      return { ...state, status: "over" };
    }

    case "reset": {
      const fresh = initial({
        size:       state.size,
        startTiles: 2,
        spawnProbs: state._spawnProbs,
        winTile:    state._winTile,
      });
      return { ...fresh, hiscore: state.hiscore };
    }

    default:
      return state;
  }
}
