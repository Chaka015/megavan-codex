---
title: "TDD: Standing working rules"
type: "tdd"
canon: "Canon"
summary: "Production pillar, preflight (Jordan, Dec 2, 2026): this applies to every position on the team. No lead builds, changes or fixes anything until a preflight is written and the Art Director has approved it (Jordan, for..."
tags: ["technical"]
fields: {"doc": "TDD", "area": "Whole game", "part_of": "[[Technical design (TDD)]]", "order": 500, "updated": "2026-12-21"}
related: ["Technical design (TDD)"]
source: "Moved from Google Docs on Dec 21, 2026 (Jordan: the Codex holds everything, GDD and TDD included)"
source_url: "https://docs.google.com/document/d/1O3lnee7PM_bGEEbpJZRB64psoq0_ldZAyd2hBJpfX0Q/edit"
---
* Production pillar, preflight (Jordan, Dec 2, 2026): this applies to every position on the team. No lead builds, changes or fixes anything until a preflight is written and the Art Director has approved it (Jordan, for gameplay with no visual change). The preflight has five parts. Tools list: every piece of software and engine feature the work will touch. Skill search: search the skills and plugins available in the session for each tool and task, load the ones that fit, and list them; a tool with no skill is flagged as a gap. Official documentation read: the vendor's own pages for the exact steps planned, fetched that session and listed by title and link; our notes, TDD recipes and memory point the way but are not the reference. Plan mapped to sources: each step names the page it follows, and any departure is flagged with its reason before the work. Owner check: one owning lead per problem, and work that crosses into another lead's area is handed over as a brief. Reviews are a separate pass by the Art Director, who checks the result against the preflight as well as the Art Bible; work that skipped preflight is sent back. A fault that a documented step would have prevented is recorded in the owning TDD doc and in the owning lead's skill.  
* Art and level dressing (Jordan, Dec 8): every art or dressing pass is planned by the owning lead skill (for example megavan-environment-art-lead) and reviewed by an independent megavan-art-director pass before Jordan sees it, and it is proposed before anything is placed. A Dec 8 Otter dressing pass done without the leads looked random and was undone.  
* No new downloads for environment art (Jordan, Dec 8): use only assets already in the project, and propose any Fab install before starting it. When a pack is tried, only the parts we use get committed (section 7).  
* Save only the packages you touched, never Save All, because someone else may have unsaved work in the open editor. Don't commit to Diversion unless Jordan asks. Copy a material before changing it, and hide replaced actors on DL\_Pier\_OldLayout rather than deleting them unless Jordan says delete.  
* Placed dressing is one actor per object with its pivot on the object, never a group instanced mesh rooted at the world origin (Jordan, Dec 8). Moving traffic stays instanced, and grass clumps may be instanced foliage.  
* Finish one asset at a time before starting the next (Jordan's rule), and record workflow learnings in the docs as they are found.  
* When something is a real blocker, move on to the next task and report it rather than grinding.  
* Search the project docs before starting any pass; the colour pass was nearly rebuilt from scratch because nobody looked.  
* Look at the signed-off reference photo before modelling anything (Lu's plates took six wasted attempts).  
* Judge in Simulate or PIE, never from an editor screenshot, and from two or three metres, not across the level.  
* Always Save As before touching a Z-Weave template, and never export more MetaHuman bodies for Z-Weave (see the clothing doc).  
* Check relativeLocation and relativeScale3D (as full vectors) first whenever a garment looks wrong.  
* Import a rebuilt mesh as a new \_v2 asset and re-point the component rather than overwriting.
