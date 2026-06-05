# games.coop — brain

A simple project-brain surface over the `games-coop` Parachute vault. Read-first: the story, meetings (with verbatim transcripts), the work board, decisions, and the people roster.

Built deliberately lean — five small views, one stylesheet, no state library.

## Stack

- React 19 + Vite + TypeScript
- `@openparachute/surface-client` — OAuth (DCR + PKCE) against the Parachute hub + the one resilient `VaultClient` (cold-load client_id seeding + single-flight refresh, pattern from parachute-brain)
- `@openparachute/surface-render` — `NoteRenderer` for markdown, wikilinks, auth'd media

## Run

```bash
npm install
npm run dev      # http://localhost:5173
npm run build    # type-check + production build to dist/
```

Sign in via **Connect to the vault** — the OAuth dance goes through the hub (`techne.parachute.computer`) and back to `/oauth/callback`.

## Design

games.coop brand (from `coordination-games/packages/web`): bone paper, warm-black ink, mint `#02e2ac` + hot `#ff5a1f`, Space Grotesk display, IBM Plex Mono tracking-tags, Source Serif editorial body. A faint flat-top hex grid (Capture the Lobster's board) sits behind everything; hex pips mark series, columns, and roles. Transcripts render as mono terminal logs.

## Map

```
src/
  vault/
    surface.ts    auth wiring (ONE module-scope client; see header comment)
    Session.tsx   signed-in context (hasStoredSession-based gate)
    api.ts        queryNotes/getNote through the live client
    useNotes.ts   query hook with in-memory session cache
  lib/
    NoteBody.tsx  surface-render NoteRenderer + react-router wikilinks
    domain.ts     metadata helpers, series/work vocabularies
    format.ts     dates, hrefs, titles
  views/          Today · Meetings · Work · Decisions · People · NoteView
                  Connect · OAuthCallback
```

The vault schema this reads: `meeting(series, held_on, status)`, `work(status, priority, assignee)`, `decision(status, decided_on)`, `person(role, org)`, `org(kind)` — all with `summary` via the `entity` parent. Transcripts live at `Meetings/<slug>/transcript` tagged `capture/text`.
