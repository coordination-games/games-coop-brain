# games.coop brain — agent notes

Project-brain surface over the `games-coop` Parachute vault (hub: `techne.parachute.computer`). See README.md for the map.

Conventions:

- **Keep it simple.** This app is deliberately smaller than parachute-brain: no demo mode, no proposals/weave UI, no offline outbox. Add views only when the vault grows a real need.
- **surface-client + surface-render are the way** — don't hand-roll REST fetch or markdown/wikilink rendering. The auth resilience shims in `src/vault/surface.ts` (client_id seeding, single-flight refresh) work around surface-client 0.2.0 gaps; check whether newer versions fix them before extending.
- **No model layer.** Views read `note.metadata` through `lib/domain.ts` helpers. Sorting by metadata fields happens client-side.
- **Style lives in one file** (`src/styles.css`), tokens at the top, brand palette from `coordination-games/packages/web/src/index.css`. Hex pips + mono tracking-tags are the identity — keep them.
- Vault writes from this app: none yet. If adding writes, go through `getLiveClient()`.
- Verify with `npm run build` (tsc + vite) before calling work done.
