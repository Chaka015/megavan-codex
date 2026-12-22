# Megavan Codex

Private worldbuilding wiki for Project Megavan. Built with Astro, searched with Pagefind, hosted on Cloudflare Pages at https://codex.yachtmoneygames.com behind a shared code (default `666`, set by the `CODEX_PASSWORD` environment variable; the gate is `functions/_middleware.js`).

- Articles: `src/content/articles/<type folder>/<slug>.md`. The file name is the page address: `/wiki/<slug>/`.
- Link other articles with `[[Article Name]]`, `[[Article Name|label]]` or `[[Article Name#Section]]`. Names and aliases both work.
- Secrets: a blockquote that starts with `> [!secret]`.
- Types and their infobox fields: `src/lib/types.mjs`.
- Editing from the site: Edit links save through `functions/api/gh/` with one shared key (`CODEX_GH_TOKEN`) for anyone holding an edit code listed in `CODEX_EDITORS` (both Cloudflare secrets). See the About the Codex guide.
- Build: `npm install`, then `npm run build` (output in `dist/`). Local preview: `npm run dev`.
- The folder opens as an Obsidian vault too: point Obsidian at `src/content/articles`.

- Sections: World (lore), Story (missions, scenes and scripts), Design (GDD and TDD), Production (one Build page per area, plus /decisions/), Studio (Guides & Rules: how we work).
- Decisions: Jordan's dated calls go in an article's `decisions` front matter; /decisions/ lists them all, newest first.
- Lookups without loading everything: `npm run codex -- find <words>`, `npm run codex -- show <slug>`, `npm run codex -- decisions`, or the built catalog at `/index.json`. See `CLAUDE.md`.

Rules (Jordan, Dec 21, 2026): the Codex is the single source of truth: game design (GDD), technical design (TDD), lore, brands, characters, places, scripts and barks, art, production state and decisions. The GDD and TDD moved in from Google Docs on Dec 21 (Design section); /design-docs/ maps every old Google Doc to its Codex page. The lore and art Google Docs (World Bible, Brand Bible, Art Bible and the rest) are kept as summaries; where they disagree with the Codex, the newest dated decision wins. Canon status on every article is Canon, Draft or Proposed.
