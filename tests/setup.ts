// Unit-test localStorage shim.
//
// The plan assumed vitest's jsdom environment would supply a working `localStorage`,
// but in this vitest + jsdom combination the global `localStorage` is a non-functional
// empty object (no getItem/setItem/clear). We install a faithful in-memory Storage so
// Progress exercises real getItem/setItem/removeItem/clear semantics — the same API a
// browser provides — without depending on jsdom internals.
class MemoryStorage {
  private store = new Map<string, string>();
  get length(): number { return this.store.size; }
  clear(): void { this.store.clear(); }
  getItem(key: string): string | null { return this.store.has(key) ? this.store.get(key)! : null; }
  setItem(key: string, value: string): void { this.store.set(key, String(value)); }
  removeItem(key: string): void { this.store.delete(key); }
  key(index: number): string | null { return [...this.store.keys()][index] ?? null; }
}

(globalThis as any).localStorage = new MemoryStorage();
