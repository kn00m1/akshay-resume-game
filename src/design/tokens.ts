// Canonical numeric source of truth for scene art-direction & composition.
// Rationale + rules: _notes/resume-game-art-direction.md — keep in sync (same commit).
// Consumed by: scenes (to draw), objects/layout.ts (to place), the reviewer (to check).

export const VIEWPORT = { w: 1024, h: 768 } as const;

export const SIZE = {
  coin:   { w: 32, h: 32 },
  avatar: { w: 48, h: 64 },
  figure: { w: 38, h: 51 },   // avatar @ 0.8 scale (egg NPCs)
  sign:   { w: 280, h: 60 },
} as const;

// Locked type scale — introducing a 6th size is a spec change, not a scene decision.
export const TYPE = { display: 52, title: 22, bodyL: 20, link: 18, body: 16 } as const;

export const SPACING = {
  clearance: 16,        // min gap between ANY two boxes (overlap < 0 = fail; 0..16 = warn)
  peerGap: 28,          // sibling small-object separation (0.75 × 38px figure)
  clusterSpacing: 480,  // min x between interactive clusters (density budget)
  edgeMargin: 40,       // screen-space camera-edge margin
} as const;

export const FIGURE_SCALE = { minPctH: 0.06, maxPctH: 0.12 } as const;

// Physics → reachability (mirrors main.ts gravity + Player.ts JUMP_V).
export const PHYS = { gravity: 900, jumpV: 420 } as const;
export const JUMP_APEX = Math.round((PHYS.jumpV ** 2) / (2 * PHYS.gravity)); // 98
export const REACH_SINGLE = SIZE.avatar.h + JUMP_APEX + SIZE.coin.w / 2;     // 178

export const HUD_SAFE = { topBand: 110, skipLinkWFromRight: 130, skipLinkH: 50 } as const;

export const COLOR = {
  ink: '#1a1a1a', paper: '#fbfbf2', gold: '#ffd54a', goldEdge: '#b8860b',
  red: '#e53e3e', mute: '#5b5b54',
} as const;
