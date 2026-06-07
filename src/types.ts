// World coordinates are in pixels within a single zone's bounds.
export interface Fact {
  id: string;        // stable, unique, prefixed by zone id (e.g. "failsafe-mcp")
  text: string;      // the résumé fact revealed on collection
  x: number;
  y: number;
}

export interface WallLine {
  text: string;      // "writing on the wall" — ambient lore
  x: number;
  y: number;
}

export interface LinkSpec {
  id: string;
  label: string;     // shown text, e.g. "github.com/kn00m1"
  url: string;       // absolute http(s)
  x: number;
  y: number;
}

export interface Egg {
  id: string;        // e.g. "homage"
  label: string;
  url?: string;      // optional outbound link (the Homage links to xkcd)
  x: number;
  y: number;
}

export interface Zone {
  id: string;
  title: string;
  accent: string;    // one per-zone accent, "#rrggbb"
  width: number;     // world width (px) for this zone
  height: number;    // world height (px)
  ground: number;    // y of the ground line
  walls: WallLine[];
  facts: Fact[];
  links: LinkSpec[];
  eggs: Egg[];
}
