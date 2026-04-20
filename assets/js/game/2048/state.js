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

// Stubs — replaced with real implementations in Task 4.
export function moveLeft(board, size) {
  return { board: board.slice(), scoreGained: 0, changed: false };
}

export function rotateCW(board, size) {
  return board.slice();
}

export function update(state, action) {
  switch (action.type) {
    default:
      return state;
  }
}
