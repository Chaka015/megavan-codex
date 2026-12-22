---
title: "Team and protocols: Protocols every role follows"
type: "tdd"
canon: "Canon"
summary: "New gameplay systems also go through the six stages: Fab options, discussion, alignment, planning (execution tickets), execution, review."
tags: ["technical"]
fields: {"doc": "TDD", "area": "Studio", "part_of": "[[Team, protocols and Claude tooling]]", "order": 300, "updated": "2026-12-21"}
related: ["Team, protocols and Claude tooling"]
source: "Moved from Google Docs on Dec 21, 2026 (Jordan: the Codex holds everything, GDD and TDD included)"
source_url: "https://docs.google.com/document/d/1wy_HurzqWmktVq9Ycb3oJJNRAYzV-RL8bgR8yiN2zDA/edit"
---
## Order of work
1. Lock the description with Jordan first: Claude asks, Jordan answers. Unanswered numbered questions with a recommended answer count as agreement.  
2. Team review: the relevant leads suggest fixes.  
3. Align with Jordan.  
4. Build.  
5. Review as a separate pass (Art Director for anything visual, Gameplay Lead for gameplay). Nobody grades their own work. Locks need Jordan.

New gameplay systems also go through the six stages: Fab options, discussion, alignment, planning (execution tickets), execution, review.

## The preflight pillar
Nothing is built, placed, imported or saved until the brief carries a preflight block:

1. Tools list: every program and engine feature the work touches.  
2. Skill search: load the lead's Skill kit first, then any other skill that fits, and list what was loaded. A gap is a candidate for a new skill.  
3. Official documentation, fetched that session: the vendor's own pages (Epic, Blender manual, Audiokinetic, the Fab listing). Our notes and the skills' references are leads, not references.  
4. Plan mapped to sources, with any departure flagged before the work.  
5. Owner check: one owning lead per problem.

When a fault turns out to be something a documented step would have prevented, it goes into the TDD and into a proposed edit to the owning lead's skill.

## Standing rules
* Free assets only: owned packs, Fab free or CC-BY with credit, Poly Haven CC0, or made in Blender. Fab content lives under /Game/Fab.  
* Medium quality everywhere until there is funding; everything stays performant, and cost is measured, not guessed.  
* One Unreal MCP call at a time, and check Play is not running before an edit. Running several Claude agents against one editor caused a crash and lost edits on Dec 4\.  
* One asset at a time. When something is a real blocker, report it and move to the next task.  
* Google Drive is the master for docs. Reference docs win over dated logs. After each session, fold anything lasting into its reference doc, Drive first.  
* Session logs live in Drive, not in the Claude Project (Jordan, Dec 5). Write each dated log as a Google Doc in docs \> 04 Claude Logs: one log per workstream per day, added to as you go, and handoffs go there too. The Project holds only the synced reference docs. At the end of a session, merge anything lasting into its reference doc (Drive first), then move the log to 99 Archive. Never write a new claude/ file in the Project; the ones already there are a backlog being archived.  
* Trello ("Megavan: Prologue Prototype") is the only tracker. Diversion is version control.  
* Prefer browser or MCP routes over taking control of Jordan's screen.
