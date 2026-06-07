import { describe, it, expect } from 'vitest';
import { failsafeZone, allFactIds } from '../src/content/zones';

describe('failsafeZone manifest', () => {
  it('has an id, title and accent color', () => {
    expect(failsafeZone.id).toBe('failsafe');
    expect(failsafeZone.title.length).toBeGreaterThan(0);
    expect(failsafeZone.accent).toMatch(/^#[0-9a-fA-F]{6}$/);
  });

  it('has at least 3 facts, each with a unique id and in-bounds position', () => {
    expect(failsafeZone.facts.length).toBeGreaterThanOrEqual(3);
    for (const f of failsafeZone.facts) {
      expect(f.id).toMatch(/^failsafe-/);
      expect(f.text.length).toBeGreaterThan(0);
      expect(f.x).toBeGreaterThanOrEqual(0);
      expect(f.x).toBeLessThanOrEqual(failsafeZone.width);
      expect(f.y).toBeGreaterThanOrEqual(0);
      expect(f.y).toBeLessThanOrEqual(failsafeZone.height);
    }
  });

  it('has unique fact ids', () => {
    expect(new Set(allFactIds()).size).toBe(failsafeZone.facts.length);
  });

  it('has at least one wall line and one real link', () => {
    expect(failsafeZone.walls.length).toBeGreaterThanOrEqual(1);
    expect(failsafeZone.links.length).toBeGreaterThanOrEqual(1);
    for (const l of failsafeZone.links) expect(l.url).toMatch(/^https?:\/\//);
  });

  it('includes the Homage egg pointing at the live xkcd comic', () => {
    const homage = failsafeZone.eggs.find(e => e.id === 'homage');
    expect(homage).toBeDefined();
    expect(homage!.url).toBe('https://xkcd.com/1608');
  });
});
