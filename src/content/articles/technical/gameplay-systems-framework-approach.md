---
title: "Gameplay systems: Framework approach"
type: "tdd"
canon: "Canon"
summary: "Decided (Jordan, Nov 25)."
tags: ["technical"]
fields: {"doc": "TDD", "area": "Gameplay code and Blueprints", "part_of": "[[Gameplay systems]]", "order": 200, "updated": "2026-12-21"}
related: ["Gameplay systems"]
source: "Moved from Google Docs on Dec 21, 2026 (Jordan: the Codex holds everything, GDD and TDD included)"
source_url: "https://docs.google.com/document/d/1P0MS0CSFxvjVcw5yVJ_F79ME9T7jk5Gga3rTIaAZbnI/edit"
---
**Decided (Jordan, Nov 25).**

* The project gets one small C++ module that holds the attribute sets (health, ammo, the Focus meter). Everything else stays Blueprint. No port of Lyra's framework. Tony will have Visual Studio.  
* Single-player. No replication.  
* No paid kits; own build. Consistent with the standing rule that everything bought or downloaded is free.  
* Third-person over-the-shoulder camera, Mass Effect style. Shots trace from the camera and fire from the muzzle; shoulder swap; a camera that works in cover.  
* Hitscan guns. Weapons are data assets (pistol, SMG, Wren's rifle) with ammo, reload, recoil and spread.

**Approach (signed off by Jordan, Nov 25).** Use the Gameplay Ability System for the parts Epic documents as Blueprint-friendly: Gameplay Abilities, Gameplay Tags, Gameplay Cues, and Gameplay Effects that grant tags or run for a duration. The numbers (health, ammo, the Focus meter) live in attribute sets written in C++, which is the route Epic documents. Each step still has to be confirmed as a proven workflow before the build. Proven means documented by whoever makes the thing we are using (Epic for the engine, the plugin's author for a plugin), or shown working by a credible source and confirmed by us in PIE. It does not have to be Epic's documentation (Jordan, Nov 25).  
**Why the attribute sets are C++.** Epic's Gameplay Effects documentation states that Attributes and Attribute Sets must be created in native code and cannot be created in Blueprints. A test on Nov 25 (section 3\) shows the 5.9 editor will create one in Blueprint and Epic's own GAS tool lists its attributes, and a PIE test changed a value with a Gameplay Effect, but no source backs it and Epic's page contradicts it. It is not a proven workflow, so the attribute sets are written in C++ as Epic documents. That is also where clamping lives.  
**Why the C++ stays small.** Unreal Engine 6 removes Blueprints, Actors and the C++ gameplay framework and moves gameplay to Verse (announced at Unreal Fest Tokyo, Nov 3 to 4, 2026, per press coverage; Epic's own post was not readable on Nov 25). So C++ buys no future-proofing, and it is kept to the one module the documented workflow needs. Every collaborator needs Visual Studio to open the project. UE 5.9 and later 5.x releases stay supported, so the slice is not at risk.  
**What carries forward to any engine.** The design: data-asset weapons, gameplay tags, cue-style feedback hooks, and logic kept separate from presentation. Framework code is expected to be rebuilt.  
**Lyra.** Epic's Lyra Starter Game is an optional reference only. Its Fab listing covers UE 5.0 to 5.8 and has no install option in the 5.9 editor. Its most concrete value to us would be free weapon animations and meshes, if they retarget to the MetaHumans (Epic says the UE5 mannequins share the core skeleton hierarchy with MetaHumans; untested here).
