/* 2048/render.js — DOM renderer. Tiles are absolutely positioned via percent
   offsets inside #tiles (the static cell grid behind it uses CSS Grid, but
   that's in p2048.css). Clear via replaceChildren() — no innerHTML, no XSS
   surface. No game logic in here. */

export function createRenderer(tilesContainer, overlayEl, overlayTitleEl, overlayBtnEl, overlaySubEl, config) {
  const size = config.size;
  let prevBoard = new Array(size * size).fill(0);

  function percentCoord(index) {
    const r = Math.floor(index / size);
    const c = index % size;
    const step = 100 / size;
    return { left: `${c * step}%`, top: `${r * step}%` };
  }

  function render(state, flags = {}) {
    tilesContainer.replaceChildren();

    for (let i = 0; i < state.board.length; i++) {
      const v = state.board[i];
      if (v === 0) continue;
      const { left, top } = percentCoord(i);
      const tile = document.createElement("div");
      tile.className = "p2048-tile";
      tile.dataset.v = String(v);
      tile.style.left = left;
      tile.style.top = top;
      tile.textContent = String(v);

      if (flags.newTileIndex === i && prevBoard[i] === 0) {
        tile.classList.add("is-new");
      }
      if (prevBoard[i] !== 0 && prevBoard[i] !== v && v === prevBoard[i] * 2) {
        tile.classList.add("is-merged");
      }
      tilesContainer.appendChild(tile);
    }

    if (state.status === "won") {
      overlayTitleEl.textContent = "You win.";
      overlaySubEl.textContent = "Tap Continue to keep merging.";
      overlayBtnEl.textContent = "Continue";
      overlayBtnEl.dataset.action = "continue";
      overlayEl.classList.add("is-visible");
    } else if (state.status === "over") {
      overlayTitleEl.textContent = "Game over.";
      overlaySubEl.textContent = `Score ${state.score} · Best ${state.hiscore}`;
      overlayBtnEl.textContent = "Play again";
      overlayBtnEl.dataset.action = "reset";
      overlayEl.classList.add("is-visible");
    } else {
      overlayEl.classList.remove("is-visible");
    }

    prevBoard = state.board.slice();
  }

  return { render };
}
