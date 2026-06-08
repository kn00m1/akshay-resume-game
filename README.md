# Akshay Rawat — Playable Résumé

An interactive, xkcd-Hoverboard-inspired résumé. Ride a stick-figure-on-a-board
through a bounded world, collect coins to reveal résumé facts, read the "writings
on the wall," and find the easter eggs — or just **Read it** (one-page résumé) or
**Download it** (ATS PDF) from the opening screen.

🎮 **Live:** https://work.akshayraw.com

Built with **Phaser 4 + TypeScript + Vite**. The art is deliberately minimal and
**code-drawn** — zero image assets; every visual is a texture generated at load time.

## Develop

```bash
npm install
npm run dev      # http://localhost:8080  (copies the résumé in first)
npm test         # Vitest unit suite
npm run build    # production build -> dist/
```

## Deploy (Cloudflare Pages, git-connected)

Push to `main` → Cloudflare Pages auto-builds and deploys.

- **Build command:** `npm run build`
- **Output directory:** `dist`
- **Node:** pinned via `.node-version`

The deployed site serves the résumé from `/resume/` — a committed snapshot in
`public/resume/`. To publish a résumé update, run `npm run copy-resume` (refreshes
the snapshot from the canonical files at the PARA project root) and push.

## Layout

- `src/content/` — the zone content manifest (the résumé facts live here)
- `src/state/` — progress (localStorage) + milestone messages (unit-tested)
- `src/game/objects/` — the art kit (code-drawn textures), the player, jump logic
- `src/game/scenes/` — Preloader → Menu → World + HUD
