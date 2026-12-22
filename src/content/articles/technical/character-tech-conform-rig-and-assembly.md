---
title: "Character tech: Conform, rig and assembly"
type: "tdd"
canon: "Canon"
summary: "There is no conform-from-mesh tool over MCP, so these are hand steps, driven by computer use."
tags: ["technical"]
fields: {"doc": "TDD", "area": "Characters", "part_of": "[[Character tech]]", "order": 400, "updated": "2026-12-21"}
related: ["Character tech"]
source: "Moved from Google Docs on Dec 21, 2026 (Jordan: the Codex holds everything, GDD and TDD included)"
source_url: "https://docs.google.com/document/d/1Y2G_XS0veWzRIpWVJVfKxT64M4ND0lOTI7MedGGotAU/edit"
---
There is no conform-from-mesh tool over MCP, so these are hand steps, driven by computer use.

1. Create the MHC asset with MetaHumanToolset.create (cleaner than creating it through the Add menu and moving it). The route is **MetaHuman Character (MHC\_\*) assets, not MetaHuman Identity**; a static mesh's right-click menu has no MetaHuman entry, and Identity is only reachable from Content Browser Add \> MetaHuman.  
2. In Creator: Import, From Custom Mesh, Head and Body, pick the head mesh, Auto Solve (it runs facial tracing). Declan's solve came out on-model.  
3. Set body shape height (after the solve, before the rig).  
4. Create Full Rig (Epic cloud round trip; the editor locks modelling once it exists). Joints-only rig works for body animation but has no facial blend shapes.  
5. Download Texture Sources (face and body, 2k albedo, normal, cavity, masks). Assembly stays greyed out until this is done.  
6. Assembly (UE Optimized, AnimBP, target /Game/MetaHumans/MHC\_\<Name\>). Quality is Medium or High; the 10 GiB memory gate is fixed and does not scale with it (see the hub gotchas). It took about two minutes on Brannock on a freshly restarted editor and needs the editor restarted when memory runs low (File \> Recent Projects \> MEGAVAN\_001). Switching levels blanks the Assembly panel; click another tab and back to repopulate it.  
7. After reassembling, copy grooms, bindings, material overrides and the outfit mesh from BP\_MHC\_\<Name\> onto the walker components one property at a time (setting groom and binding together drops the binding).

Other MCP notes: the MetaHuman toolset exposes create, begin\_edit, set\_body\_shape, set\_skin\_tone, set\_eye\_color and end\_edit only. Read a shape back with begin\_edit, get\_body\_shape, end\_edit, one session at a time. Skin colours that aren't human tones are shifted with the post-bake Basecolor Global Hue, Saturation and Value on MI\_Face\_Skin\_Baked\_\* and MI\_Body\_Baked\_VT.  
**Status of the bald rebuild.** All six bald heads are generated, cleaned and imported; Declan alone has been conformed from his (face solved, 165 cm, joints-only rig, textures downloaded, assembled). The other five are still on heads made from haired sheets. Open for Jordan: redo them (re-conform, re-rig, re-assemble, re-dress each) or leave any whose face reads right.
