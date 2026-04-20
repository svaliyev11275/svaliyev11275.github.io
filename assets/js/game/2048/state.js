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

export function update(state, action) {
  switch (action.type) {
    default:
      return state;
  }
}
