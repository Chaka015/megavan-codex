# Megavan Codex: notes for Claude

This repo is Project Megavan's single source of truth (Jordan, Dec 21, 2026): game design (GDD), technical design (TDD), lore, brands, characters, places, scripts and barks, art, the state of every build, and Jordan's decisions. Nothing should live only in Claude's memory or project files. If you learn a lasting fact, it goes here.

The GDD and TDD moved in from Google Docs on Dec 21: `design/` (type `gdd`) and `technical/` (type `tdd`), one page per section, each with `fields.part_of` pointing at its doc's overview page. The old Google Docs stay in Drive as frozen history; never edit them. `src/lib/docs.mjs` maps each Doc to its Codex page (shown at /design-docs/).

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
| A story thread: something planted early to pay off later | `threads/` (type `thread`); tracker at /types/thread/ |
| The state of an area or asset build: status, files, Unreal paths, gotchas, open questions | `builds/` (type `build`) |
| Game design: how the game plays, systems, the demo plan | `design/` (type `gdd`) |
| Technical design: how it's built, recipes, engine gotchas, onboarding | `technical/` (type `tdd`) |
| How we work: Jordan's standing rules, pipelines, Unreal gotchas | `guides/` (type `guide`) |
| A dated call from Jordan | the `decisions` list in the front matter of the article it's about |

Keep pages small: one page per area, build or rule, so either reader can open one page and get the answer. Split a page that grows past a few screens.

## Rules

- When a newer dated decision from Jordan disagrees with a page, the newest decision wins: fix the page and mark the older decision `superseded: true` (don't delete it).
- Every article has `canon`: Canon (Jordan said so), Draft (being worked out) or Proposed (Claude's or a lead's idea, waiting on Jordan). Never write a proposal as Canon.
- Every script and bark is an unreviewed draft until a person marks the scene Reviewed on its /dialogue/ page. Never set `review` in a scene yourself, polish the wording of a draft unasked, or record voice or build cutscenes from one. Exception (Jordan, Dec 28): the docks lines may get temp voices before review; redo any that change.
- Every spoken line has a permanent voice ID (`# vo: GAB_OTR_001`) that ties it to its recording. Keep it when a line is reworded, never type or reuse one, and run `npm run voice` after editing a scene (`docs/dialogue.md`).
- Mission charts will run conversations in the game (Jordan, Dec 22); the words are still written here. Inkpot and `BP_DialogueDirector` stay until a chart can play all of Declan's pitch: see `conversation-player-build`.
- Changes go through a pull request. Claude merges its own Codex pull requests once checks pass, as long as they hold nothing Jordan hasn't settled; a proposal marked Draft, Proposed or Working is fine (Jordan, Dec 23). This doesn't cover Diversion commits or marking scripts reviewed.
- Never delete, empty or archive a Google Doc unless Jordan says so.
- Pictures: follow `docs/adding-pictures.md`.
- After changing articles, check whether a lore Google Doc states the same fact: `docs/docs-sync.md`.
- Run `npm run build` before pushing; it fails on bad front matter.
