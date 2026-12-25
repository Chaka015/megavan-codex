---
title: "TDD: Where things live in the Unreal project"
type: "tdd"
canon: "Canon"
summary: "Which folder everything goes in: one folder per mission beside its map, voice lines in one shared folder, shots named by their scene's voice code, plus characters, animation, materials and the splash."
tags: ["technical"]
fields: {"doc": "TDD", "area": "Whole game", "part_of": "[[Technical design (TDD)]]", "order": 400, "updated": "2026-12-24"}
related: ["Technical design (TDD)", "Conversation player build", "Gameplay systems: MissionCharts first"]
source: "Moved from Google Docs on Dec 21, 2026 (Jordan: the Codex holds everything, GDD and TDD included)"
source_url: "https://docs.google.com/document/d/1O3lnee7PM_bGEEbpJZRB64psoq0_ldZAyd2hBJpfX0Q/edit"
decisions: [{"date": "2026-12-24", "text": "Each mission gets one folder, inside a Missions folder beside its map, for everything made only for that mission. Anything two missions could share goes in a common folder. Maps and their sublevels stay where they are.", "source": "Tony's proposal of Dec 23; Jordan picked \"Yes, with the three fixes\" on Dec 24. Tony agreed to all of it the same day."}, {"date": "2026-12-24", "text": "Voice lines go in one common folder by scene code, /Game/Megavan/Dialogue/Voice/<scene code>/, with each line's face animation and subtitle beside it.", "source": "Tony's proposal of Dec 23; Jordan picked \"Yes, with the three fixes\" on Dec 24. Tony agreed to all of it the same day."}, {"date": "2026-12-24", "text": "Shots are named with their scene's voice code. The first gate's shots change from GATE to GT1, and Declan's pitch changes from DP to OTR once, when it moves.", "source": "Tony's proposal of Dec 23; Jordan picked \"Yes, with the three fixes\" on Dec 24. Tony agreed to all of it the same day."}, {"date": "2026-12-24", "text": "A mission that crosses maps goes under the map it starts on.", "source": "Tony's proposal of Dec 23; Jordan picked \"Yes, with the three fixes\" on Dec 24. Tony agreed to all of it the same day."}]
---
## Mission content (Dec 24)

Agreed by both sides on Dec 24: Tony proposed this layout, Jordan accepted it with three fixes, and Tony agreed to the fixes.

Everything made only for one mission goes in that mission's folder. Anything two missions could share goes in a common folder.

```
/Game/Megavan/Levels/
  LVL_MV_Prologue_Pier              maps and their sublevels stay put
  LVL_MV_Prologue_Docks
  LVL_MV_Prologue_Pier_Content/
    Missions/
      ProloguePier/
        MC_ProloguePier             the main mission chart
        Charts/                     smaller charts it runs, e.g. MC_DeclanPitch
        Sequences/
          DeclanPitch/              one folder per scene
            OTR010_Opening/         one folder per beat: the master is here
              Shots/
                OTR010_0010/        one folder per shot, with its sub-sequences
        Animations/                 character animation made for this mission
        Blueprints/                 Blueprints made for this mission, gameplay included
  LVL_MV_Prologue_Docks_Content/
    Missions/
      PrologueDocks/
```

| What | Where |
|---|---|
| Voice lines | `/Game/Megavan/Dialogue/Voice/<scene code>/`, such as `Voice/OTR/`. Each line's face animation and subtitle sit beside it |
| Dialogue tools any conversation can use, such as `BP_ChartDialogue` | `/Game/Megavan/Dialogue/` (Tony, Dec 24) |
| Gameplay used by one mission, such as the pier walk | That mission's `Blueprints` and `Charts` |
| Gameplay any mission could use: guards, cameras, searchlights | A common folder, `/Game/Megavan/Gameplay/` |
| Docks sublevels (gameplay, guards, sound) | Where they are now |
| A mission that crosses maps | Under the map it starts on. The flight belongs to the pier mission |
| Animation used by more than one mission | `/Game/Megavan/Animation/MH_<Name>/` |

**Shot names** start with the scene's voice code, the middle part of its voice IDs: `OTR` for Declan's pitch, `GT1` for the first gate. The code is `voice.code` at the top of each scene's file. Tony sets the numbers after it.

**When things move:** new missions start in this layout. Older content moves only when someone is working on it, inside the Unreal editor, with nobody else editing it. Tony finished moving Declan's pitch into `Missions/ProloguePier` on Dec 24 (Tony's `HANDOFF.md`), and `Developers/tdw12/DeclanPitch` and `Developers/Tony/Tutorial` are free again. Its test map is still `/Game/Developers/tdw12/Megavan_DeclanPitch_Test`. Our rough prologue cameras in `/Game/Cinematics/Prologue` and `/Game/Megavan/Cinematics/Prologue` stay there until they're replaced.

**Worth knowing** (Claude's notes):

- Keep scene and beat names short. These folders are deep, and a long made-up example came to about 235 of the 260 characters a packaged file path can normally have.
- Shared sequences use Unreal sounds, not Wwise ones, until Tony has the plug-in: see [[Wwise integration build]].
- A line several voices share, such as a guard bark, has one voice ID. How to name its separate recordings isn't decided.

## Everything else

* Level and sequence: /Game/Megavan/Levels/Lvl\_Megavan\_Test, LS\_WalkTest.  
* Splash and thumbnail (Nov 30): the editor splash is Content/Splash/EdSplash.png (1200 x 486, the temp TERMINAL CITY landing image), set in Project Settings \> Platforms \> Windows \> Splash \> Editor Splash; MEGAVAN.png (256 x 256\) beside MEGAVAN.uproject is the Project Browser thumbnail. The Game Splash is not set, and packaged builds also need Splash in Additional Non-Asset Directories To Copy.  
* Characters: /Game/Characters/MHC\_\<Name\> (character assets), /Game/MetaHumans/MHC\_\<Name\>/BP\_MHC\_\<Name\> (assembled), /Game/Megavan/Characters/Heads/ (source head meshes), /Game/Megavan/Characters/Blueprints/ (walkers and player), /Game/Megavan/Characters/Outfits/\<Char\>/ (skinned garments and gear).  
* Animation: /Game/Megavan/Animation/MH\_\<Name\>/.  
* Materials and textures: /Game/Megavan/Materials/TestLevel/, /Game/Megavan/Textures/TestLevel/, and /Game/Megavan/Materials/ for the garment and surface masters.
