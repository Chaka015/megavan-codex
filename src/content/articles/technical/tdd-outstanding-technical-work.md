---
title: "TDD: Outstanding technical work"
type: "tdd"
canon: "Canon"
summary: "1. Guards: guard states (idle, suspect, alert), then guard combat. Crew AI shares the same layer, and pinned down follows once guards can fire. Nothing in the prologue fights back yet.   2. Movement: GASP's speeds are..."
tags: ["technical"]
fields: {"doc": "TDD", "area": "Whole game", "part_of": "[[Technical design (TDD)]]", "order": 800, "updated": "2026-12-21"}
related: ["Technical design (TDD)"]
source: "Moved from Google Docs on Dec 21, 2026 (Jordan: the Codex holds everything, GDD and TDD included)"
source_url: "https://docs.google.com/document/d/1O3lnee7PM_bGEEbpJZRB64psoq0_ldZAyd2hBJpfX0Q/edit"
---
1. **Guards:** guard states (idle, suspect, alert), then guard combat. Crew AI shares the same layer, and pinned down follows once guards can fire. Nothing in the prologue fights back yet.  
2. **Movement:** GASP's speeds are signed off (Jordan, Dec 1). Still to decide: how sprint is limited.  
3. **Regression pass:** the 31-check pass was recorded on the pre-GASP pawn. Re-baseline it on the merged build or retire it (Tony's call; Trello card, Dec 1).  
4. **Tony's interaction branch:** Jordan's call on crew-ordered hacking, security terminals and visible holsters, then merge. Hands-on PIE test and lock for cover version 1\.  
5. **Lu's decking minigame:** no design and no Trello card yet.  
6. Docks caveats from the Nov 29 wrap (section 7).  
7. **Characters:** grooms (GUI only), coats, Lu's jaw implant and ears, Brannock's braided beard, and the elf pilot's ears, eyes and flight gear.  
8. Rename Pacifica to Pacific Crown: done on the containers (Dec 22). Still to do: the precinct signs and the 18 truck and machine boxes in old paint (Trello card, Dec 1).  
9. Keep merging each session's logs into the reference docs. The Nov 18 to Dec 5 backlog was merged on Dec 5, and the Dec 5 harbour and sign logs on Dec 7\. The Dec 7 and Dec 8 harbour logs were merged on Dec 9; the skyline and booth logs stay in 04 Claude Logs while that work is live.
