---
title: "TDD: Targets and project"
type: "tdd"
canon: "Canon"
summary: "Engine: Unreal Engine 5.9.0, project MEGAVAN5.9 at C:Unreal ProjectsMEGAVAN5.9 (current as of Nov 26). It has one small C++ module (see Megavan TDD: Gameplay Systems and Megavan: C++ setup for collaborators) and is..."
tags: ["technical"]
fields: {"doc": "TDD", "area": "Whole game", "part_of": "[[Technical design (TDD)]]", "order": 100, "updated": "2026-12-21"}
related: ["Technical design (TDD)"]
source: "Moved from Google Docs on Dec 21, 2026 (Jordan: the Codex holds everything, GDD and TDD included)"
source_url: "https://docs.google.com/document/d/1O3lnee7PM_bGEEbpJZRB64psoq0_ldZAyd2hBJpfX0Q/edit"
---
* **Engine:** Unreal Engine 5.9.0, project MEGAVAN\_5.9 at C:\\Unreal Projects\\MEGAVAN\_5.9 (current as of Nov 26). It has one small C++ module (see Megavan TDD: Gameplay Systems and Megavan: C++ setup for collaborators) and is under Diversion source control. The rest of this bullet describes the earlier setup on 5.8.4, project MEGAVAN\_001. The original currently sits under Jordan's OneDrive Documents\\Unreal Projects; he wants his Unreal projects in C:\\Unreal Projects. A UE 5.9 test copy lives at C:\\Unreal Projects\\MEGAVAN\_001\_UE59 (he chose a test copy over upgrading in place) and has the same level.  
* **Renderer:** DX12, SM6, Lumen, Virtual Shadow Maps, Substrate; Lumen is software (r.DynamicGlobalIlluminationMethod=1, r.ReflectionMethod=1). Ray tracing is OFF since Nov 23 (Jordan): Config/DefaultEngine.ini has r.RayTracing=False and r.RayTracing.RayTracingProxies.ProjectEnabled=False, backup DefaultEngine.ini.bak\_raytracing\_2026-11-23 (restore it to undo); World Partition for the level.  
* **Quality target:** high definition but performant demo placeholders. Platform and frame rate are NOT decided; leads must ask before assuming. Prop poly budgets were set on Dec 8 (Jordan): Hero 120k, Mid 25k and Low 5k triangles, with Nanite on Hero and Mid. The AAA hero zone and the mid-poly zone around it are in Megavan TDD: Environment, section 6\. Working numbers in practice: tileable 1024 or 2048 px texture sets covering about 2 m through a world-aligned master material; garment budgets of 30,000 triangles for coats and trenches and 20,000 for shirts, trousers and vests (a 12,000 crowd-NPC budget flattened collars and seams); conform-source heads decimated to about 400k triangles. Medium budget (Jordan, Nov 23, until there is funding): MetaHuman Assembly at Medium, 1K to 2K textures, few fully dressed characters per level, NPC Face and Body min\_lod\_model 1\. If a level goes over budget after a restart, reapply these console settings, which do not persist: r.Streaming.PoolSize 1000, r.Streaming.LimitPoolSizeToVRAM 1, r.Shadow.Virtual.MaxPhysicalPages 2048\.  
* **Characters** are MetaHumans; the dwarf body may eventually move to Blender but the current build uses MetaHuman bodies throughout.
