import type { Zone } from '../types';

// Single-zone world for the vertical slice. Coordinates: a wide, short side-scroller.
export const failsafeZone: Zone = {
  id: 'failsafe',
  title: 'Failsafe Solutions — Founder & AI Engineer (2023–present)',
  accent: '#2a9d8f',
  width: 3200,
  height: 768,
  ground: 700,
  walls: [
    { text: 'I hunt automation bottlenecks and kill them with code.', x: 360, y: 240 },
    { text: 'Eval-driven, not vibes-driven.', x: 1500, y: 220 }
  ],
  facts: [
    { id: 'failsafe-mcp',     text: '3 production MCP servers (Python/FastMCP + Rust)',                         x: 700,  y: 560 },
    { id: 'failsafe-eval',    text: 'Eval-driven model selection: local LLM beat Claude Sonnet 1.00 vs 0.93, ~27× faster', x: 1180, y: 470 },
    { id: 'failsafe-whisper', text: 'Local Whisper dictation app — ~1.5s latency',                              x: 1750, y: 560 },
    { id: 'failsafe-honey',   text: 'AI scam-honeypot (Firebase, keyless WIF CI/CD) — shown at GUVI Buildathon', x: 2350, y: 430 }
  ],
  links: [
    { id: 'failsafe-gh', label: 'github.com/kn00m1', url: 'https://github.com/kn00m1', x: 900, y: 600 }
  ],
  eggs: [
    // "The Homage" — signature 4th-wall egg at the right edge.
    { id: 'homage', label: 'here →', url: 'https://xkcd.com/1608', x: 3040, y: 600 }
  ]
};

export const allFactIds = (): string[] => failsafeZone.facts.map(f => f.id);
export const TOTAL_FACTS = failsafeZone.facts.length;
