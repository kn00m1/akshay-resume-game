interface Saved { facts: string[]; eggs: string[]; }

export class Progress {
  private facts = new Set<string>();
  private eggs = new Set<string>();

  constructor(private storageKey = 'arr-game-progress') {
    this.load();
  }

  collectFact(id: string): boolean {
    if (this.facts.has(id)) return false;
    this.facts.add(id);
    this.save();
    return true;
  }
  hasFact(id: string): boolean { return this.facts.has(id); }
  factCount(): number { return this.facts.size; }

  collectEgg(id: string): boolean {
    if (this.eggs.has(id)) return false;
    this.eggs.add(id);
    this.save();
    return true;
  }
  eggCount(): number { return this.eggs.size; }

  reset(): void {
    this.facts.clear();
    this.eggs.clear();
    this.save();
  }

  private load(): void {
    try {
      const raw = localStorage.getItem(this.storageKey);
      if (!raw) return;
      const data = JSON.parse(raw) as Saved;
      (data.facts ?? []).forEach(f => this.facts.add(f));
      (data.eggs ?? []).forEach(e => this.eggs.add(e));
    } catch {
      // Corrupt/unavailable storage: start fresh rather than crash the game.
    }
  }

  private save(): void {
    try {
      const data: Saved = { facts: [...this.facts], eggs: [...this.eggs] };
      localStorage.setItem(this.storageKey, JSON.stringify(data));
    } catch {
      // Private mode / quota: progress just won't persist this session.
    }
  }
}

// Module singleton shared by WorldScene + UIScene (and exposed as a dev hook).
export const progress = new Progress();
