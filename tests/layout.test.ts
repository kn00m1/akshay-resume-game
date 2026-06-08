import { describe, it, expect } from 'vitest';
import {
  overlap, gapBetween, findOverlaps, below, rightOf, row,
} from '../src/game/objects/layout';

const box = (x: number, y: number, w: number, h: number) => ({ x, y, width: w, height: h });

describe('overlap', () => {
  it('detects overlapping boxes with penetration depths', () => {
    expect(overlap(box(0, 0, 100, 50), box(90, 40, 100, 50))).toEqual({ x: 10, y: 10 });
  });
  it('returns null for separated boxes', () => {
    expect(overlap(box(0, 0, 100, 50), box(120, 0, 100, 50))).toBeNull();
  });
  it('treats edge-touching as NOT overlapping', () => {
    expect(overlap(box(0, 0, 100, 50), box(100, 0, 100, 50))).toBeNull();
  });
});

describe('gapBetween', () => {
  it('measures vertical separation', () => {
    expect(gapBetween(box(0, 0, 100, 50), box(0, 78, 100, 50))).toBe(28);
  });
  it('is 0 for overlapping boxes', () => {
    expect(gapBetween(box(0, 0, 100, 50), box(10, 10, 100, 50))).toBe(0);
  });
  it('measures diagonal separation as corner distance (3,4,5)', () => {
    expect(gapBetween(box(0, 0, 10, 10), box(13, 14, 10, 10))).toBeCloseTo(5);
  });
});

describe('findOverlaps', () => {
  it('returns each overlapping index pair exactly once', () => {
    const boxes = [box(0, 0, 50, 50), box(40, 40, 50, 50), box(200, 200, 10, 10)];
    expect(findOverlaps(boxes)).toEqual([[0, 1]]);
  });
  it('returns nothing when all boxes are clear', () => {
    expect(findOverlaps([box(0, 0, 10, 10), box(40, 0, 10, 10)])).toEqual([]);
  });
});

describe('below / rightOf / row', () => {
  it('below stacks with the given gap and indent', () => {
    expect(below(box(100, 100, 200, 50), 120, 40, 28, 10))
      .toEqual({ x: 110, y: 178, width: 120, height: 40 }); // y = 100 + 50 + 28
  });
  it('rightOf places past the right edge with the gap', () => {
    expect(rightOf(box(100, 100, 200, 50), 80, 40, 16))
      .toEqual({ x: 316, y: 100, width: 80, height: 40 }); // x = 100 + 200 + 16
  });
  it('row separates widths by the peer gap', () => {
    const r = row([38, 38], 0, 600, 51, 28);
    expect(r[1].x).toBe(66); // 0 + 38 + 28
    expect(gapBetween(r[0], r[1])).toBe(28);
  });
  it('a below()-placed reply never overlaps its anchor (the egg-bug regression)', () => {
    const ask = box(2900, 484, 221, 54);
    const reply = below(ask, 132, 37, 28, 40);
    expect(overlap(ask, reply)).toBeNull();
    expect(gapBetween(ask, reply)).toBe(28);
  });
});
