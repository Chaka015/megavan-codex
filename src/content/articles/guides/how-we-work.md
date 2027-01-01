---
title: "How we work"
type: "guide"
canon: "Canon"
summary: "Jordan's standing rules for running Megavan work: leads first, propose before building, one thing at a time, where things are written down, and how to treat Tony's work."
aliases: ["Working preferences", "Team rules"]
tags: ["studio", "rules", "claude"]
fields: {"topic": "Working method", "applies_to": "Everyone, every Claude thread", "updated": "2026-12-31"}
related: ["Art direction rules", "Weapons direction", "Unreal working rules", "Source of truth", "Hero zone and poly budgets"]
decisions: [{"date": "2026-12-31", "text": "Add a Weapons Director who specialises in weaponry and helps us navigate it. Jordan also asked for an art director; that role already exists.", "quote": "lets have an art director and a weapons directior added to the proejct - and someone who can specilaize in helping us navigate weaponry"}, {"date": "2026-12-21", "text": "Never overwrite Tony's work. Edit Tony's files only by adding on top of the current version, keep a copy first, and never restore an older backup over them."}, {"date": "2026-12-21", "text": "Character work is Tony's. Don't raise character art or Gabe's coat here.", "quote": "i'm done with characters that's for tony"}, {"date": "2026-12-21", "text": "Ignore the Trello due dates until Jordan and Tony redo the schedule. Don't call cards late."}, {"date": "2026-12-21", "text": "A dedicated graphic designer (skill megavan-graphic-designer) owns logos, lettering, signs, packaging, print, graffiti, screens and the wordmark. The Art Director still reviews separately."}, {"date": "2026-12-17", "text": "Plans, beat maps, layouts and reviews go on the Megavan Miro board, matching the existing boards' formatting, not in Google Docs. Tabular work (beat maps, scope, asset and cast lists, schedules) goes in Google Sheets.", "quote": "I hate docs here."}, {"date": "2026-12-10", "text": "Claude threads run on Opus 5.5 at high effort."}, {"date": "2026-12-09", "text": "Area and build jobs get target concept art (a Gemini concept round and an Art Director-locked sheet) before the AAA pass, not only lead plans."}, {"date": "2026-12-08", "text": "Any art or level-dressing pass goes through the matching lead skill for a plan and an independent Art Director review before Jordan sees it. Propose before placing."}, {"date": "2026-12-05", "text": "No level is owned by anybody and Jordan needs nobody's permission to change anything. Tony only needs a heads-up when Jordan's work touches Tony's systems."}, {"date": "2026-12-04", "text": "Design work order: Jordan and Claude lock the description together, then the team reviews and suggests fixes, then align, then build."}, {"date": "2026-12-01", "text": "An Art Director lock never stands on its own: every art lock still needs Jordan's approval (except where he hands it over for a named overnight run)."}, {"date": "2026-11-25", "text": "Trello (board \"Megavan: Prologue Prototype\") is the only task tracker."}, {"date": "2026-11-25", "text": "Gameplay systems are built one at a time: look at Fab options, discuss, align, plan (with execution tickets), build, review."}, {"date": "2026-11-23", "text": "Run everything at Medium quality (for example MetaHuman Assembly Quality Medium) until there is money for better machines."}]
---
These are the standing rules for how Megavan work gets done, collected from Jordan's calls since November. Newer calls win over older ones; each one is dated in the Decisions list below.

## Leads and reviews
- Use the team. Every job goes to the matching Megavan lead skill (Environment Art, Props and Vehicles, Character Art, Gameplay, Lead Writer, Cinematics, Audio, VFX, Graphic Designer, Weapons Director), and art is reviewed by an independent Art Director pass before Jordan sees it. Working as a solo agent "causes a lot of problems" (Dec 2).
- Every role follows the official documentation of the tools it uses (Epic for Unreal and MetaHuman, the vendor for plugins and other tools). Check every step of a pipeline against those docs before starting. Our own notes do not count as a reference.
- Propose before placing. Plans and reviews come first, then Jordan's yes, then the build.
- Area and build jobs get target concept art before the AAA pass: a Gemini concept round and an Art Director-locked sheet.
- An Art Director lock still needs Jordan's approval.

## Order of work
- Lock the description with Jordan first (Claude asks, Jordan answers), then team review, then align, then build.
- Finish one asset before starting the next. When something is a real blocker, move on and report it rather than grinding.
- When Claude asks numbered questions with recommended answers, any question Jordan doesn't answer means he agrees with the recommendation.
- In level build-outs he would "rather have too much and subtract than revise too much": get it all in, then assess and cut.
- Everything must stay performant. There is no light budget and no rule against adding lights; watch performance, not a count.
- Overnight or away runs: ask every question up front, then work through the list unattended. He likes a full list and welcomes suggested extras. Leave decision cards for the morning and keep going on the recommended option.
- Housekeeping matters: bring Trello and the docs in line with what exists before resuming new work.

## Where things are written down
- The Codex is the single source of truth, the GDD and TDD included. See [[Source of truth]].
- Plans, beat maps, layouts and reviews go on the Megavan Miro board, matching the existing boards' formatting. Tabular work goes in Google Sheets. Jordan doesn't want new Google Docs for plans.
- Proven workflows are written up as step-by-step recipes (TDD for technical recipes, the Codex Studio section for how we work), so how-to knowledge is never lost. Record learnings as they happen, without being asked.
- Gemini images that belong in a doc or the Codex are captured and filed, never left as a link to a Gemini chat (teammates can't open Jordan's Gemini).
- Don't delete old docs. Move superseded ones to the 99 Archive folder.
- Session logs and handoffs live in Drive, docs > 04 Claude Logs. After a session, merge anything lasting into the Codex (or the GDD/TDD), then move the log to 99 Archive.

## Tony
- Tony de Waal is Jordan's partner on Megavan and works in the same Unreal project.
- Never overwrite Tony's work. Add on top of the current version, keep a copy first, and never restore an older backup over his files.
- No level is "owned"; Jordan changes anything he likes and only lets Tony know when it touches Tony's systems. Jordan tells Tony himself.
- Character work is Tony's (Dec 21).

## Using Jordan's computer
- Prefer browser and Unreal MCP routes over taking control of the screen: computer use hides all his other windows.
- Jordan frames review cameras himself (HB_Cam_* actors, Pilot); leave them alone unless asked.
- Several Claude agents working at once has caused clashes. Check whether someone else is using the editor before touching it.

## Tools and money
- Everything must be free: owned Fab packs first, Blender-made parts next, a single small free download for simple needs. No paid services or packs.
- Blender is always a welcome use of Claude's time.
- Characters wear free, ready-made MetaHuman wardrobe items; garments are not built in Z-Weave (Nov 22).
- Write full Gemini prompts; there is no word limit.
