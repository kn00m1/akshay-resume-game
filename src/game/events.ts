// Events WorldScene emits on this.game.events; UIScene listens.
export const EVT = {
  FACT: 'fact-collected',   // payload: { id, text, collected, total }
  EGG:  'egg-collected'     // payload: { id, eggs }
} as const;
