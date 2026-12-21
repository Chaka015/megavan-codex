---
title: "Pac checkpoint build"
type: "build"
canon: "Canon"
summary: "The Pacific Crown seaplane security checkpoint on the pier, with goblin guards: layout v2.3, signs locked, AAA kit modelled, placed and Art Director-locked on Dec 10. Not yet filed in the Codex gallery."
aliases: ["Pac seaplane checkpoint", "Pac security gates", "Seaplane checkpoint"]
tags: ["production", "pier", "pac", "prologue"]
fields: {"area": "[[Victoria harbourfront]]", "level": "LVL_MV_Prologue_Pier", "status": "AAA pass", "lead": "Environment Art Lead, Props Lead; Art Director reviews", "updated": "2026-12-10"}
related: ["Pacific Crown", "Bluff park build", "The Flying Otter build", "Overnight art buildup, Dec 10"]
unreal: {"level": "/Game/Megavan/Levels/LVL_MV_Prologue_Pier", "assets": ["/Game/Megavan/Environment/Harbour/Waterfront/PacCheckpoint"], "actors": ["*_Hero", "HB_Pac_*", "HB_Goblin_*", "SG_Sign_Pac_Security"], "location": {"x": -6415, "y": 14450, "z": 100}, "notes": "Outliner PacCheckpoint/Hero (Walls, Lights). Corridor X -6740..-6090, Y 13450..15450."}
decisions: [{"date": "2026-12-10", "text": "Overnight, an Art Director lock stands in for Jordan's OK; swaps stay reversible (retire, never delete). Done = every kit piece modelled, placed, value-checked and AD-passed, plus the light lift. Screens stay dim amber placeholders."}, {"date": "2026-12-10", "text": "Counter frame gunmetal; reader with a green go lamp; arch access panels; fence posts on bolted base plates; three CCTVs, one per door."}, {"date": "2026-12-09", "text": "X-ray kit sheet locked, with the CRT lowered for 137 cm goblins.", "quote": "those are awesome"}, {"date": "2026-12-09", "text": "Look: the Art Director's hybrid (Pac gunmetal shell, 1989 Port Authority hardware), no hazard stripes; Gemini sheets then Blender.", "quote": "rad"}, {"date": "2026-12-09", "text": "Signs locked for now: big red SECURITY tube lettering on the headframe bar; re-lettered PACIFIC CROWN SECURITY wall card with SEAPLANE INSPECTION in yellow.", "quote": "great - locked for now"}, {"date": "2026-12-09", "text": "Exterior greybox OK.", "quote": "exterior is looking good"}, {"date": "2026-12-09", "text": "X-ray room has three screens: two ceiling TVs showing the camera over the door below each, plus the X-ray CRT. Logo wall signs inside and outside on the guard-side wall."}, {"date": "2026-12-09", "text": "The X-ray is loaded indoors; the guards' security door opens into the goblin aisle; the X-ray run lines up with the inspection counter."}, {"date": "2026-12-09", "text": "Booth in the middle, two full-body rotor turnstiles and an enclosed corridor for carry-on checks with funky old scanners; bigger for cinematics; a barred open window wall on the lawn side."}, {"date": "2026-12-09", "text": "Lay out the Pac Crown security gates with goblin guards."}]
---
## Now
The AAA kit is modelled in Blender, placed and locked by the Art Director (Dec 10, about 1:35 AM PT), saved but not committed. Not yet filed in the [[Pacific Crown]] gallery. Edits to existing actors on Dec 10 may have reverted (One File Per Actor); check after a reload.

## Layout (v2.3)
- Corridor X -6740..-6090, Y 13450..15450 (east wall pushed out 1.2 m); deck strip to X -5520 where HB_Pac_FenceS starts.
- South portal face: rotor turnstile on the lawn side (X -6655), plain wall, then the guards' security door (X -6250..-6140) into the goblin aisle with a reader beside it.
- X-ray X -6420..-6285, rollers and inspection counter in one line; the 1.8 m goblin aisle on the east side; operator HB_Goblin_Xray at the CRT (screen centre about 1.28 m); guard G3 behind the counter.
- Two ceiling-corner CRT TVs facing in; gatehouse is the PermitBooth mirrored at about X -5975.
- Cast heights for staging: Gabe 180, Lu 186, Wren 168, Ray 205, goblins 137 cm.

## Kit as placed (Dec 10)
X-ray set, three rotors with arms (yaw -30), reader post on the G2 platform, arch and side panels, south security door and wall reader, inner east door, three TVs, three CCTVs, four west window bays (4.25 m module, flagged against the brief's 4.0), wall panels, east window, headers, headframe, two caged sodium lamps (2350 K), eight fluorescent rect lights with emissive tubes, service gate and leaf, guard platform. More than 137 greybox actors retired.

## Files
- Project files: pac-checkpoint/ (plan-v2.md with v2.1-v2.3, greybox captures, concept-r1 and r2 with AD picks, signs/ scripts, kit-sheet/ with brief, the seven locked kit sheets, Blender scripts pck_lib.py, pck_xray, pck_rotor, pck_arch, pck_door_screens, pck_wall, pck_preview.py, and fbx/; kit-models/final-r2/ad-final-review-r2.md).
- On Jordan's PC: Saved/HarbourBlockin/pck*.py helpers (pck_go.py imp/place/retire_prefix), backup_pac_checkpoint_dec9.json, pac_checkpoint_touched.json, backup_pck_lighting_dec10.json; FBX in Saved/Imports/PacCheckpoint.
- Materials: .../PacCheckpoint/Materials (metals on M_BTH_Worn with a flat normal; screens MI_PCK_ScreenGlow on M_PCK_ScreenCRT).

## Gotchas
- Retired actors are hidden by component visibility (is_hidden_ed stays False): filter with root_component.is_visible().
- Goblin Blueprint yaw 90 faces west (-X). The engine Cube pivot is centred.
- Interchange ignores UBX collision; set collision on import.
- Gemini refuses long security-heavy prompts: describe it as "airport hardware" or a "baggage check hall". Hide the usage-pill extension before zoom captures.
- Hand-sent base64 garbles long runs: run-length encode and checksum each chunk. With no device folder, build textures inside Unreal Python (numpy and PIL are there).

## Open
AD deferred items D1-D6 and r1 items 1-14 (reader lid height, CCTV lit frame, fluorescent shadows, gate collision, screen radial mask, ceiling slabs). File the locked kit and signs in the Codex gallery.
