/* 2048/config.js — all tunables for 2048 Origami. */

export const CONFIG = {
  size: 4,
  winTile: 2048,
  startTiles: 2,
  spawnProbs: { 2: 0.9, 4: 0.1 },

  storageKey: "2048:hiscore",

  swipeThresholdPx: 20,
};
