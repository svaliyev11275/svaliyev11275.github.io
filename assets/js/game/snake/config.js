/* snake/config.js — all tunables for Neon Snake.
   Reference: CLAUDE.md §A.6. */

export const CONFIG = {
  cols: 20,
  rows: 20,
  cellPx: 24,                 // logical canvas = cols*cellPx × rows*cellPx = 480×480

  tickHzStart: 8,             // initial moves per second
  tickHzMax:   16,            // hard cap
  tickHzStep:  0.5,           // increment per pelletsPerStep pellets
  pelletsPerStep: 5,          // accelerate every N pellets

  scorePerPellet: 10,

  storageKey: "snake:hiscore",

  colors: {
    bg:        "#0F1A1A",
    grid:      "#16282A",
    snake:     "#1E8A8A",
    snakeHead: "#3FB5B5",
    food:      "#D69A2E",
    text:      "#FAFAF7",
    ghost:     "rgba(250, 250, 247, 0.18)",
  },
};
