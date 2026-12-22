---
title: "Clothing history: Materials"
type: "tdd"
canon: "Canon"
summary: "Cloth: tint in Unreal. Z-Weave gives every panel its own material and its own texture set (a sample of 40 panels on Brannock's shirt returned 40 distinct triples), so there is nothing to share: 592 material slots across..."
tags: ["technical"]
fields: {"doc": "TDD", "area": "Characters", "part_of": "[[Clothing and gear (history)]]", "order": 1000, "updated": "2026-12-21"}
related: ["Clothing and gear (history)"]
source: "Moved from Google Docs on Dec 21, 2026 (Jordan: the Codex holds everything, GDD and TDD included)"
source_url: "https://docs.google.com/document/d/1v4PWyX-v4toL8D_0RFcEa7hjQMxUcTPMeiaNiZTG-V4/edit"
---
**Cloth: tint in Unreal.** Z-Weave gives every panel its own material and its own texture set (a sample of 40 panels on Brannock's shirt returned 40 distinct triples), so there is nothing to share: 592 material slots across the eleven cream-baked garments (Wren's coat alone is 115, Ray's vest 103, Ray's and Brannock's trousers 57 each, shirts 42). All are driven by material instances of one master, /Game/Megavan/Materials/M\_Megavan\_Garment, with BaseColor, Normal and Roughness texture samplers (the normal sampler needs samplerType: SAMPLERTYPE\_Normal or the shader won't compile) and a Tint vector multiplied over the base colour. Instances live in a Tinted subfolder beside each character's garments, named MI\_\<slot name\>, which makes the pass idempotent. The index convention is UvAtlasNormal\_ncl1\_N and UvAtlasRoughness\_Glossiness\_ncl1\_N for slot suffix N with base colour at 2N, but read the dependencies rather than deriving names, since shirt and trouser ranges overlap inside a shared folder. Tints over the cream bake:

| Garment | Tint (R, G, B) | Reads as   |
| :---- | :---- | :---- |
| Wren coat | 0.16, 0.15, 0.09 | dark olive waxed canvas |
| Wren shirt | 0.22, 0.24, 0.12 | olive |
| Wren trousers | 0.10, 0.10, 0.10 | dark |
| Lu coat | 0.30, 0.30, 0.32 | grey waxed leather |
| Lu shirt and trousers | 0.05, 0.05, 0.06 | black |
| Ray shirt | 0.13, 0.13, 0.14 | worn charcoal |
| Ray vest | 0.38, 0.34, 0.24 | faded canvas |
| Ray trousers | 0.10, 0.10, 0.11 | heavy dark |
| Brannock shirt | 0.11, 0.11, 0.12 | dark charcoal |
| Brannock trousers | 0.12, 0.12, 0.11 | dark cargo |

Gabe's trench and jeans baked black and are left alone. **Gabe's shirt** was assumed already white but carries large black front and side panels in the bake (pointing all 42 slots at one panel material changed nothing, which proves it is the texture). It is fixed with a flat master /Game/Megavan/Materials/M\_Megavan\_Cloth (BaseColor and Roughness, no textures) on all 42 slots at off-white 0.78, 0.76, 0.72; it loses the baked weave, invisible under his trench. The original mapping is backed up at /home/claude/megavan/backups/gabe\_shirt\_materials.json. Ray's trousers and vest also rendered black and white after a \_fit re-import pointed all 202 slots at the untinted per-panel materials; they are re-pointed to the Tinted/MI\_\* instances and his folder swept of 203 unreferenced materials (320 assets remain, all referenced).  
**Rigid parts.** /Game/Megavan/Materials/M\_Megavan\_Surface is the master (params BaseColor vector, RoughLow, RoughHigh, Specular; a Noise expression, scale 2.5 and 3 levels, drives a LinearInterpolate between the roughness values into MP\_Roughness to break up uniform plastic sheen; the Noise inputs are World Position and FilterWidth, and LinearInterpolate takes A, B, Alpha). MI\_Megavan\_Leather is 0.030, 0.025, 0.023 with roughness 0.28 to 0.52 and specular 0.35, on all five boots, the three belts and Wren's gloves. MI\_Megavan\_Nylon is 0.042, 0.042, 0.047 with roughness 0.62 to 0.88 and specular 0.22, on Brannock's knee pads and plate carrier and Lu's plates. These replaced the earlier flat M\_Megavan\_HardPart.  
**Gotchas.** Reload the level after material changes. A long batch that times out still finishes, so check for existing instances before creating. Throughput is about three seconds per slot once the shader compiler is backed up.
