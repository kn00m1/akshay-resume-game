// Pure-geometry layout helpers. NO Phaser imports => unit-testable in isolation,
// and reused verbatim by the composition reviewer against the live scene graph.
// Scenes use below()/rightOf()/row() to PLACE; the reviewer uses overlap()/
// gapBetween()/findOverlaps() to CHECK. One geometry core, two consumers.
import { SPACING } from '../../design/tokens';

export interface Box { x: number; y: number; width: number; height: number; }

export const right = (b: Box): number => b.x + b.width;
export const bottom = (b: Box): number => b.y + b.height;

// Axis-aligned overlap. Returns penetration depths if the boxes overlap, else null.
// Edge-touching (gap exactly 0) counts as NOT overlapping.
export function overlap(a: Box, b: Box): { x: number; y: number } | null {
  const ix = Math.min(right(a), right(b)) - Math.max(a.x, b.x);
  const iy = Math.min(bottom(a), bottom(b)) - Math.max(a.y, b.y);
  return ix > 0 && iy > 0 ? { x: ix, y: iy } : null;
}

// Smallest gap between two boxes: 0 if overlapping or edge-touching; the axis gap
// if separated along one axis; the corner (Euclidean) distance if separated on both.
export function gapBetween(a: Box, b: Box): number {
  const dx = Math.max(0, a.x - right(b), b.x - right(a));
  const dy = Math.max(0, a.y - bottom(b), b.y - bottom(a));
  if (dx === 0 && dy === 0) return 0;
  if (dx > 0 && dy > 0) return Math.hypot(dx, dy);
  return dx + dy; // one term is 0, so this is the non-zero axis gap
}

// Every overlapping index pair in a set of boxes (each pair reported once).
export function findOverlaps(boxes: Box[]): Array<[number, number]> {
  const pairs: Array<[number, number]> = [];
  for (let i = 0; i < boxes.length; i++) {
    for (let j = i + 1; j < boxes.length; j++) {
      if (overlap(boxes[i], boxes[j])) pairs.push([i, j]);
    }
  }
  return pairs;
}

// Place a (w×h) box directly below `anchor`, `gap` px down, with optional x `indent`.
export function below(anchor: Box, w: number, h: number,
                      gap: number = SPACING.clearance, indent = 0): Box {
  return { x: anchor.x + indent, y: bottom(anchor) + gap, width: w, height: h };
}

// Place a (w×h) box just past `anchor`'s right edge, `gap` px across, optional `dy`.
export function rightOf(anchor: Box, w: number, h: number,
                        gap: number = SPACING.clearance, dy = 0): Box {
  return { x: right(anchor) + gap, y: anchor.y + dy, width: w, height: h };
}

// Lay out a horizontal row of `widths` at baseline `y`, each `gap` px apart, from `x`.
export function row(widths: number[], x: number, y: number, h: number,
                    gap: number = SPACING.peerGap): Box[] {
  const out: Box[] = [];
  let cx = x;
  for (const w of widths) {
    out.push({ x: cx, y, width: w, height: h });
    cx += w + gap;
  }
  return out;
}
