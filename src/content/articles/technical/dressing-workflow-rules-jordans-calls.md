---
title: "Dressing workflow: Rules (Jordan's calls)"
type: "tdd"
canon: "Canon"
summary: "No Z-Weave until there is a real character artist (Nov 22). Do not start, reopen or \"just test\" a Z-Weave garment.    Everything must be FREE. Free Fab items have no cart: press \"Add to My Library\".    One character and..."
tags: ["technical"]
fields: {"doc": "TDD", "area": "Characters", "part_of": "[[Character dressing workflow]]", "order": 100, "updated": "2026-12-21"}
related: ["Character dressing workflow"]
source: "Moved from Google Docs on Dec 21, 2026 (Jordan: the Codex holds everything, GDD and TDD included)"
source_url: "https://docs.google.com/document/d/1oSNq9R0k2YXRQxSaDD4Q83PvxFNgKnsgTjL_O-a9oZ8/edit"
---
* No Z-Weave until there is a real character artist (Nov 22). Do not start, reopen or "just test" a Z-Weave garment.  
* Everything must be FREE. Free Fab items have no cart: press "Add to My Library".  
* One character and one asset at a time, finish it, then the next character.  
* Only Gabe is ever player-controlled (Jordan, Nov 22). Every other character is an NPC, so they get no player or child-actor Blueprint: the assembled BP\_MHC\_\<Name\>\_Bald is placed or spawned directly.  
* Parametric items only (MHPKG with WI\_/OA\_). A plain static or skeletal mesh coat is not usable (the free crow "Long Leather Coat" and Satya K. leather jacket are not MHPKG).  
* Items from different packs that each carry a Body Hidden Face Map clash: UE 5.6+ allows only ONE at a time. If a pair fights, one needs a combined mask.  
* Parametric items have no custom skinning, control rig or RBAN, and Creator's outfit dataflow strips cloth sim, so there is no Chaos Cloth swing. Coats are stiff.  
* Never launch a second editor. Never click the pinned taskbar Unreal icon while one is running. Do not kill processes; close the editor with File \> Exit after "All Saved".  
* **Item materials are SHARED between characters.** Assembly does not copy them; each character's outfit mesh points at the item's own MI (e.g. MI\_Shirt\_04). Retinting that MI recolours every character wearing it. If two characters need different colours of the same item, duplicate the MI (MI\_\<Item\>\_\<Name\>) and point that character's outfit skeletal mesh (/Game/MetaHumans/MHC\_\<Name\>\_Bald/Clothing/MHC\_\<Name\>\_Bald\_Outfits\_N) at the copy, see section 3\. Jeans colour is a per-character Creator override, so it is not affected. Boot/shoe retints done on the shared M\_shs\_\* base material hit everyone too: Oxfords was retinted brown, boots near-black, different items so fine.  
* **Shirt\_04 copies need the static switch UseCustomColors turned ON** or the region tints are ignored and the shirt renders plain white in the level (Creator preview misleads). unreal.MaterialEditingLibrary.set\_material\_instance\_static\_switch\_parameter\_value(mi, 'UseCustomColors', True), update\_material\_instance, save.
