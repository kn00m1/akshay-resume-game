import { describe, it, expect, beforeEach } from 'vitest';
import { Progress } from '../src/state/progress';

describe('Progress', () => {
  beforeEach(() => localStorage.clear());

  it('collects a fact once and reports counts', () => {
    const p = new Progress('test-key');
    expect(p.collectFact('a')).toBe(true);    // newly collected
    expect(p.collectFact('a')).toBe(false);   // already had it
    expect(p.hasFact('a')).toBe(true);
    expect(p.factCount()).toBe(1);
  });

  it('tracks eggs independently of facts', () => {
    const p = new Progress('test-key');
    p.collectFact('a');
    expect(p.collectEgg('homage')).toBe(true);
    expect(p.eggCount()).toBe(1);
    expect(p.factCount()).toBe(1);
  });

  it('persists across instances via localStorage', () => {
    const p1 = new Progress('test-key');
    p1.collectFact('a');
    p1.collectEgg('homage');
    const p2 = new Progress('test-key');     // fresh instance, same key
    expect(p2.hasFact('a')).toBe(true);
    expect(p2.eggCount()).toBe(1);
  });

  it('reset() clears everything', () => {
    const p = new Progress('test-key');
    p.collectFact('a');
    p.reset();
    expect(p.factCount()).toBe(0);
    expect(p.eggCount()).toBe(0);
  });
});
