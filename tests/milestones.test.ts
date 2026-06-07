import { describe, it, expect } from 'vitest';
import { milestoneFor } from '../src/state/milestones';

describe('milestoneFor', () => {
  it('gives a first-coin message at 1', () => {
    expect(milestoneFor(1, 4)).toBe("It's a start.");
  });
  it('celebrates the halfway mark', () => {
    expect(milestoneFor(2, 4)).toBe('Halfway. The résumé is filling in.');
  });
  it('returns the hire-me line at 100%', () => {
    expect(milestoneFor(4, 4)).toBe("That's the whole résumé. Now — let's talk.");
  });
  it('returns null for non-threshold counts', () => {
    expect(milestoneFor(0, 4)).toBeNull();
    expect(milestoneFor(3, 4)).toBeNull();
  });
});
