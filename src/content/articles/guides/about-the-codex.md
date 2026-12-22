---
title: "About the Codex"
type: "guide"
canon: "Canon"
summary: "What the Megavan Codex is, how it's built and hosted, who can open it, and what each page does."
aliases: ["Codex", "Megavan Codex", "Worldbuilding app"]
tags: ["studio", "codex"]
fields: {"topic": "The Codex", "applies_to": "Everyone", "updated": "2026-12-21"}
related: ["Source of truth"]
decisions: [{"date": "2026-12-21", "text": "The Codex is where all information is kept going forward, the GDD and TDD included.", "quote": "i want the codex to be where all info is kept going forward. TDD and GDD as well"}, {"date": "2026-12-21", "text": "The Codex is the single source of truth outside the GDD and TDD, and must stay light to use for Jordan and for Claude.", "superseded": true}, {"date": "2026-12-13", "text": "The whole site sits behind one shared code that anyone can be told, at codex.yachtmoneygames.com."}, {"date": "2026-12-10", "text": "In-page editing is critical; the year is 1989; Ink scripts live in the Codex and go to Unreal."}, {"date": "2026-12-09", "text": "Build it free: Markdown in a private GitHub repo, an Astro static site on Cloudflare Pages. Skip Google sign-in for now."}]
---
## What it is
A free, self-built worldbuilding wiki in the style of World Anvil, made for Megavan. It is the single source of truth for the project, the GDD and TDD included (see [[Source of truth]]).

## How it's built
- Articles are Markdown files in the private GitHub repo Chaka015/megavan-codex, under src/content/articles/<type folder>/<slug>.md. The file name is the page address /wiki/<slug>/.
- An Astro static site, searched with Pagefind, hosted on Cloudflare Pages. Every push to main goes live in about a minute.
- Address: https://codex.yachtmoneygames.com (also megavan-codex.pages.dev).
- The folder also opens as an Obsidian vault (point Obsidian at src/content/articles).

## Who can open it
Every page, picture and file sits behind one shared code (functions/_middleware.js). The code comes from the CODEX_PASSWORD setting in the Cloudflare Pages project and falls back to 666 if that isn't set, so set a real code before sharing anything sensitive. Pages also carry noindex.

## Sections
- **World:** characters, houses, factions, institutions, peoples, places, vehicles, items, brands, concepts, events, glossary, languages.
- **Story:** missions and scenes. Scenes hold scripts (```script blocks) and branching dialogue (```ink blocks) that play on the page and export .ink files for Unreal.
- **Production:** one Build page per area or asset in progress, plus the Decisions page.
- **Studio:** guides like this one: how we work, rules, pipelines.
- **Design:** the GDD and TDD, one page per section, moved in from Google Docs on Dec 21. The Google Docs page maps each old Doc to its Codex page.

## Views
Gallery (the picture bible), maps (region, Victoria, pier), timeline, relationship web, family trees, org charts, calendar, languages, tags, change log, needs-work list and search. A Reader view hides secrets, drafts and editing tools.

## Editing
- Every article has an Edit link (in-page editor with Text, Details and Preview tabs). /new/ makes a new article. Picture statuses, comments and the conversation editor use the same sign-in.
- Signing in: each editor gets their own **edit code** from Jordan and types it once per browser. No GitHub account is needed: the site saves through its own key, and every commit carries the editor's name. A personal GitHub token still works in the same box.
- Giving someone access (Jordan): in Cloudflare, Pages > megavan-codex > Settings > Variables and secrets, edit the secret `CODEX_EDITORS` (Name=code pairs separated by commas, e.g. `Jordan=amber-77, Tony=otter-12`) and redeploy. Remove a pair to take access away. The site key itself is the secret `CODEX_GH_TOKEN`.
- /admin is Sveltia CMS, generated from src/lib/types.mjs. It still signs in with GitHub; the Edit links are the easy route.
- Comments are GitHub issues labelled codex-comments.
- Picture status pills (Locked, Approved, Working, Exploration, Superseded) change with a click.

## Writing conventions
- Link with `[[Article Name]]`, `[[Article Name|label]]` or `[[Article Name#Section]]`.
- Secrets: a blockquote that starts with > [!secret].
- Canon status on every article: Canon (locked by Jordan), Draft or Proposed.
- Decisions go in the article's decisions list with a date; they show on the article and on the Decisions page.
- Pictures: public/images/<slug>/ as JPEGs, 2000 px at most; steps in the repo at docs/adding-pictures.md.
