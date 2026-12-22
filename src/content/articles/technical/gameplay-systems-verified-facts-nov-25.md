---
title: "Gameplay systems: Verified facts (Nov 25)"
type: "tdd"
canon: "Canon"
summary: "Before the conversion, MEGAVAN.uproject had no code modules and the project had no Source or Plugins folder (Blueprint-only). It is now a code project with one module, MEGAVAN. Engine 5.9.0.    The Gameplay Abilities..."
tags: ["technical"]
fields: {"doc": "TDD", "area": "Gameplay code and Blueprints", "part_of": "[[Gameplay systems]]", "order": 300, "updated": "2026-12-21"}
related: ["Gameplay systems"]
source: "Moved from Google Docs on Dec 21, 2026 (Jordan: the Codex holds everything, GDD and TDD included)"
source_url: "https://docs.google.com/document/d/1P0MS0CSFxvjVcw5yVJ_F79ME9T7jk5Gga3rTIaAZbnI/edit"
---
* Before the conversion, MEGAVAN.uproject had no code modules and the project had no Source or Plugins folder (Blueprint-only). It is now a code project with one module, MEGAVAN. Engine 5.9.0.  
* The Gameplay Abilities plugin was running only because GASToolsets pulls it in; it is now listed as enabled in MEGAVAN.uproject.  
* The 5.9 editor exposes GAS tools over MCP: create Gameplay Ability Blueprints, Gameplay Cue tools, attribute set discovery, a runtime Ability System inspector, plus Gameplay Tags.  
* Blueprint attribute set test: a Blueprint child of AttributeSet with two GameplayAttributeData variables (Health, MaxHealth) was created, compiled and saved at /Game/Megavan/\_Scratch/GASTest/BP\_AS\_Test, and FindAttributeSetClasses listed both attributes. PIE test, same night: on a summoned AbilitySystemTestPawn, InitStats registered the Blueprint set and an instant Gameplay Effect (BP\_GE\_Test\_Damage25, Health add \-25) took Health from 0 to \-25 to \-50, with MaxHealth untouched. So it works at runtime in 5.9.0 for the basic case. Not tested: a packaged build, starting values, clamping (nothing stopped Health going below zero), and whether the Gameplay Effect editor's attribute picker lists Blueprint attributes (the modifier was set by script). No source was found that says 5.9 supports Blueprint attribute sets. Both test assets were deleted after the framework was built.  
* Jordan's machine has Visual Studio Community 2026 (18.12) with MSVC 14.52, Windows SDK 10.0.26100 and the three workloads Epic's Visual Studio setup page lists: Game development with C++, Desktop development with C++ and .NET desktop development (the last two added by Jordan on Nov 25). Every collaborator needs the same three.
