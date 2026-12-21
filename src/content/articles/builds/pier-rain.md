---
title: "Pier rain"
type: "build"
canon: "Canon"
summary: "How the rain on the pier is built today (HLSL shells, no Niagara), what's wrong with it, and the free and paid options checked before it was parked."
aliases: ["Rain", "Rain rework", "Weather"]
tags: ["production", "vfx", "pier", "weather"]
fields: {"area": "Game-wide weather (pier first)", "level": "LVL_MV_Prologue_Pier", "status": "Paused", "lead": "VFX Lead", "updated": "2026-12-08"}
related: ["Parked to-do", "The Flying Otter build"]
source: "Dec 8 read-only check in the editor"
unreal: {"level": "LVL_MV_Prologue_Pier", "assets": ["M_MV_RainStreaks", "M_MV_Glass_Rain"], "actors": ["Rain_Shell_0", "Rain_Shell_1", "Rain_Shell_2", "Bar_Glass_*"], "notes": "No Niagara rain exists. The TDD weather line implies a Niagara drizzle; fix it when this resumes."}
decisions: [{"date": "2026-12-08", "text": "Rain rework parked: not the most important thing right now.", "quote": "not the most important right now"}, {"date": "2026-12-08", "text": "Rain is game-wide. Check free Fab packs first before building our own Niagara rain.", "quote": "check free Fab packs first"}]
---
## Now
Parked since Dec 8. Nothing in the level changed.

## How it's built today
Rain is M_MV_RainStreaks on three camera-following cylinder shells (Rain_Shell_0-2, WPO) and M_MV_Glass_Rain on 42 Bar_Glass_* panes. Both are custom HLSL with hard floor() cells and no textures: glass drops are 2.4 cm hard squares (the "pixel grid" Jordan disliked) and streaks are 1.1 cm sub-pixel strips that shimmer.

## Options checked (Dec 8)
- Free: Naiuma "Weather System" (full project, UE 5.6-5.8, needs a migrate), Epic Niagara Examples (no rain; mist and reference; installed then deleted), UB Advanced Glass (Personal tier only), JVAD3D Simple Water Puddles (CC-BY).
- Paid (needs Jordan to lift the free-only rule): EasyRain (leads' pick) plus our own wet-glass material and a shared wetness parameter collection; KOFT Rain & Wet Surfaces as runner-up. Ultra Dynamic Sky fights our lighting.
- In-rule plan: our own Niagara rain, 6-10 sessions (falling rain, lamp drizzle and mist first), Naiuma as reference.

## Open
Jordan's pick of route; whether the Fab Personal licence covers Megavan.
