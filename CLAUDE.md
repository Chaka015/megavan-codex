# Megavan Codex: notes for Claude

This repo is Project Megavan's source of truth for everything outside the GDD and TDD (Jordan, Dec 21, 2026): lore, brands, characters, places, scripts and barks, art, the state of every build, and Jordan's decisions. Nothing should live only in Claude's memory or project files. If you learn a lasting fact, it goes here.

The GDD and TDD stay in Google Docs; their ids are in `src/lib/docs.mjs` (shown at /design-docs/).

## Look things up without loading everything

Don't read the whole articles folder. Use the catalog:

- `npm run codex` lists every article, one line each (type, canon, slug, title). Add `-- --section production` or `-- --type build` to narrow it.
- `npm run codex -- find <words>` searches titles, aliases, tags and summaries first, then bodies.
- `npm run codex -- show <slug>` prints one article.
- `npm run codex -- decisions [--since 2026-12-01] [--all]` lists Jordan's dated decisions, newest first (`--all` includes superseded ones).
- The built site serves the same catalog at `/index.json`.

## Where things go

| What | Where |
|---|---|
| World lore (peoples, houses, factions, places, items, concepts, terms, events, brands, characters) | the matching type folder under `src/content/articles/` |
| Missions, scenes, scripts and barks | `missions/`, `scenes/` (see the Story section) |
| The state of an area or asset build: status, files, Unreal paths, gotchas, open questions | `builds/` (type `build`) |
| How we work: Jordan's standing rules, pipelines, Unreal gotchas | `guides/` (type `guide`) |
| A dated call from Jordan | the `decisions` list in the front matter of the article it's about |

Keep pages small: one page per area, build or rule, so either reader can open one page and get the answer. Split a page that grows past a few screens.

## Rules

- When a newer dated decision from Jordan disagrees with a page, the newest decision wins: fix the page and mark the older decision `superseded: true` (don't delete it).
- Every article has `canon`: Canon (Jordan said so), Draft (being worked out) or Proposed (Claude's or a lead's idea, waiting on Jordan). Never write a proposal as Canon.
- Changes go through a pull request; Jordan merges.
- Never delete, empty or archive a Google Doc unless Jordan says so.
- Pictures: follow `docs/adding-pictures.md`.
- After changing articles, check whether a lore Google Doc states the same fact: `docs/docs-sync.md`.
- Run `npm run build` before pushing; it fails on bad front matter.
