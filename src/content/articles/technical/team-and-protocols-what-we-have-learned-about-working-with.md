---
title: "Team and protocols: What we have learned about working with Claude"
type: "tdd"
canon: "Canon"
summary: "Dated one-liners, newest first. Each says what it changed."
tags: ["technical"]
fields: {"doc": "TDD", "area": "Studio", "part_of": "[[Team, protocols and Claude tooling]]", "order": 600, "updated": "2026-12-21"}
related: ["Team, protocols and Claude tooling"]
source: "Moved from Google Docs on Dec 21, 2026 (Jordan: the Codex holds everything, GDD and TDD included)"
source_url: "https://docs.google.com/document/d/1wy_HurzqWmktVq9Ycb3oJJNRAYzV-RL8bgR8yiN2zDA/edit"
---
Dated one-liners, newest first. Each says what it changed.

* Dec 5: A new lead follows the same path every time: research what already exists (in-editor skills, outside packs, our own method docs), merge it into one lead, review with a separate agent, then wire it into the other leads' hand-offs. The Lead Writer review caught a naming clash between line ids and audio event names before it shipped.  
* Dec 5: Suggestions without research are not good enough. Claude's first answer on improving the environment lead was its own opinion. The better answer came from searching the plugin catalogue, the web and the live editor.  
* Dec 5: The best source was already installed. UE 5.9 ships about 70 official in-editor Agent Skills (PCG, Niagara, MetaSound, Sequencer, capture diagnostics and more) that no lead knew about.  
* Dec 5: Skill packs are sorted by tool, our team is sorted by job. A single Unreal or Blender pack spans most leads, so packs are split across leads rather than given to one.  
* Dec 5: Never install overlapping packs side by side. Filter, verify, combine, then give each lead one companion pack, with Epic's skills on top.  
* Dec 5: Fan the reading out to one agent per lead, then review with a separate agent that did not write the work. The review found real conflicts: rain had two owners, logos were banned in one place and allowed in another, three packs used three different FBX scale settings.  
* Dec 5: Licences matter. MIT material can be adapted with credit; unlicensed material can only give facts and links in our own words.  
* Dec 5: The 5.9 toolset names are long and exact (PCGToolset.PCGToolset, not PCGToolset). Short names fail.  
* Dec 5: Blender FBX export arguments were checked in bpy 5.3; the one rule is apply\_unit\_scale True, FBX\_SCALE\_UNITS, no leaf bones on armatures, proven with a 1 m cube import before relying on it.  
* Dec 5: For guards, Behavior Trees are fully editable over MCP in 5.9; StateTree cannot add transitions.  
* Dec 5: At Medium scalability, Heterogeneous Volumes, refraction and SSR are off, so effects built on them will not show.  
* Dec 5: MegaLights needs hardware ray tracing and is experimental; ignore it unless we run ray tracing at Medium.  
* Dec 5: Wwise had no UE 5.9 integration that we could find. Build audio around named events now, so the switch is clean when support lands.  
* Dec 5: Weather and sky shells must have collision off; one swallowed the player camera.  
* Dec 4: Several Claude agents on one editor at once caused a crash and lost edits.  
* Dec 2: A solo agent doing everything causes problems; use the team, with each lead filled with the knowledge it needs.  
* Dec 1: Gemini has no strict word limit; write full prompts. Art Director locks still need Jordan.  
* Nov 25: Follow only proven workflows, from the vendor's own documentation, plugins included. Our notes do not count as a reference.

Engine and tool gotchas live in the discipline TDD docs and in each lead's references; this list is about the way of working.
