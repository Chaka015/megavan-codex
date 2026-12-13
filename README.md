# Megavan Codex

Private worldbuilding wiki for Project Megavan. Built with Astro, searched with Pagefind, hosted on Cloudflare Pages at https://codex.yachtmoneygames.com behind a shared code (default `666`, set by the `CODEX_PASSWORD` environment variable; the gate is `functions/_middleware.js`).

- Articles: `src/content/articles/<type folder>/<slug>.md`. The file name is the page address: `/wiki/<slug>/`.
- Link other articles with `[[Article Name]]`, `[[Article Name|label]]` or `[[Article Name#Section]]`. Names and aliases both work.
- Secrets: a blockquote that starts with `> [!secret]`.
- Types and their infobox fields: `src/lib/types.mjs`.
- Build: `npm install`, then `npm run build` (output in `dist/`). Local preview: `npm run dev`.
- The folder opens as an Obsidian vault too: point Obsidian at `src/content/articles`.

Rules: the Codex is master for detail; the Google Docs are master for summaries and locked facts. Canon status on every article is Canon, Draft or Proposed.
