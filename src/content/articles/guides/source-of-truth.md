---
title: "Source of truth"
type: "guide"
canon: "Canon"
summary: "Where each kind of Megavan information lives. The Codex holds everything, the GDD and TDD included; nothing is kept only in Claude."
aliases: ["Single source", "Where things live"]
tags: ["studio", "rules", "codex", "claude"]
fields: {"topic": "Documentation", "applies_to": "Everyone, every Claude thread", "updated": "2026-12-21"}
related: ["How we work", "About the Codex"]
decisions: [{"date": "2026-12-21", "text": "The Codex is where all information is kept going forward, the GDD and TDD included. The Google Docs stay as frozen history.", "quote": "i want the codex to be where all info is kept going forward. TDD and GDD as well"}, {"date": "2026-12-21", "text": "The Codex is the source of truth and the reference for everything outside the GDD and TDD: lore, brands, characters, places, scripts and barks, art, production state and decisions. No information should live only in Claude.", "quote": "the codex is king for everything outside gdd and tdd", "superseded": true}, {"date": "2026-12-21", "text": "The GDD and TDD stay in Google Docs; the Codex links to them.", "superseded": true}, {"date": "2026-12-17", "text": "\"Google is master\" means the whole Google suite: Sheets for tabular work.", "superseded": true}, {"date": "2026-12-10", "text": "The Codex is the picture bible: every locked or approved logo, sign and concept is filed in the matching article's gallery."}, {"date": "2026-12-09", "text": "Codex is master for detail, Google Docs master for summaries and locked facts.", "superseded": true}]
---
## The rule
The Codex is the one place everyone references, for everything: game design and technical design included. Claude's chats, memory and project files are never the only home of a fact: anything decided or learned goes into the Codex the same day.

## What lives where
| What | Lives in |
|---|---|
| Lore: peoples, places, factions, houses, brands, items, history, languages | Codex, World section |
| Missions, scenes, scripts, barks, dialogue trees and their consequences | Codex, Story section |
| Art direction rules, locked art, logos and signs (the picture bible) | Codex: [[Art direction rules]] and each article's Pictures |
| Production state of each area or build: status, files, Unreal paths, open questions | Codex, Production section (Builds) |
| Jordan's dated decisions | On the page they are about, gathered on the Decisions page |
| How we work, pipelines, tool gotchas | Codex, Studio section (Guides) |
| Game design (GDD) and technical design (TDD) | Codex, Design section: [[Game design (GDD)]] and [[Technical design (TDD)]]. The old Google Docs are frozen history (see the Google Docs page). |
| Plans, beat maps, layouts, reviews in progress | Miro (the Megavan board); tabular work in Google Sheets |
| Tasks | Trello |
| Session logs and handoffs | Drive, docs > 04 Claude Logs, then 99 Archive once merged |
| Daily record | Megavan Dev Log (Google Doc) |

## When sources disagree
The newest dated decision from Jordan wins. Fix whichever page is out of date, and mark the older decision superseded rather than deleting it.

## For Claude
- Look things up in the Codex first. From a clone of the repo: `node scripts/codex.mjs find <words>`, `node scripts/codex.mjs --section production`, `node scripts/codex.mjs decisions --since 2026-12-01`, then `node scripts/codex.mjs show <slug>`. The repo's CLAUDE.md has the rest. The site also serves /index.json.
- Write new facts to the Codex in the same session, through a pull request on the megavan-codex repo.
- Claude's own memory holds only pointers into the Codex and short-lived notes about the current thread.
