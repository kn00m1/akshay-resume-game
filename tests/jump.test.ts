import { describe, it, expect } from 'vitest';
import { canJump } from '../src/game/objects/jump';

describe('canJump (multi-jump cooldown)', () => {
  const COOLDOWN = 250;
  it('allows the first jump', () => {
    expect(canJump(1000, -Infinity, COOLDOWN)).toBe(true);
  });
  it('blocks a re-jump inside the cooldown', () => {
    expect(canJump(1100, 1000, COOLDOWN)).toBe(false);
  });
  it('allows another jump once the cooldown has elapsed (Hoverboard-style climbing)', () => {
    expect(canJump(1300, 1000, COOLDOWN)).toBe(true);
  });
});
