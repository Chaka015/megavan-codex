---
title: "Dressing workflow: Item register and per-character status"
type: "tdd"
canon: "Canon"
summary: "All six are placed in LvlMHTestArea and in the prologue level LvlMegavanTest (NPC lineup at y 2400, see the conform doc). The old Z-Weave walkers were removed from the prologue level.   Outerwear and outfit update, Dec..."
tags: ["technical"]
fields: {"doc": "TDD", "area": "Characters", "part_of": "[[Character dressing workflow]]", "order": 300, "updated": "2026-12-21"}
related: ["Character dressing workflow"]
source: "Moved from Google Docs on Dec 21, 2026 (Jordan: the Codex holds everything, GDD and TDD included)"
source_url: "https://docs.google.com/document/d/1oSNq9R0k2YXRQxSaDD4Q83PvxFNgKnsgTjL_O-a9oZ8/edit"
---
| Item | Pack | Asset | Tweaks   |
| :---- | :---- | :---- | :---- |
| Shirt longsleeve with pockets | Nyanpasinka (MHPKG, Jordan's library) | /Game/Fab/MetaHuman/WI\_OA\_Shirt\_04 | Gabe: tints white, BaseColor var3. Each NPC: own MI copy MI\_Shirt\_04\_\<Name\>, plain white \+ tints, UseCustomColors on |
| Slim Jeans (and Jeansakn, Jeansmcf variants) | Epic MetaHuman wardrobe | WI\_OA\_Jeans\_slm, WI\_OA\_Jeansmcf | Primary Color per character via Creator. Gabe, Declan, Wren, Lu use slm; Ray and Brannock use mcf |
| Boots | Epic MetaHuman wardrobe | WI\_OA\_Boots | laces diffuse\_color\_2 near black |
| Oxfords | Epic MetaHuman wardrobe (Fab, free) | WI\_OA\_Oxfords | uppers brown, soles dark brown (Declan) |

| Character | Status   |
| :---- | :---- |
| Gabe | DONE and locked Nov 22: Shirt\_04 var3 \+ Jeans\_slm black \+ Boots, on MHC\_Gabriel\_Bald, assembled, pilot in Lvl\_MH\_TestArea, and placed in Lvl\_Megavan\_Test as Gabe\_Player (child-actor BP). Front view still to be eyeballed by Jordan. Trench deferred (no free parametric coat). Beard is the full beard, not locked grey stubble. |
| Declan | DONE Nov 22 (night): off-white Shirt\_04 (own MI MI\_Shirt\_04\_Declan) \+ Jeans\_slm grey-brown \+ Oxfords brown, MHC\_Declan\_Bald \-\> BP\_MHC\_Declan\_Bald. NPC only. In shirt sleeves (no free coat). |
| Wren | DONE Nov 23: Shirt\_04 (MI\_Shirt\_04\_Wren, dark olive) \+ Jeans\_slm \+ Boots, MHC\_Wren\_Bald \-\> BP\_MHC\_Wren\_Bald. NPC. |
| Lu | DONE Nov 23: Shirt\_04 (MI\_Shirt\_04\_Lu) \+ Jeans\_slm \+ Boots, MHC\_Lu\_Bald \-\> BP\_MHC\_Lu\_Bald. NPC. Boots were missing from the first assembly, fixed by Remove then Wear and re-assembling. |
| Ray | DONE with a PLACEHOLDER stock head Nov 23: Shirt\_04 (MI\_Shirt\_04\_Ray, black) \+ Jeansmcf \+ Boots, 205 cm, MHC\_Ray\_Bald \-\> BP\_MHC\_Ray\_Bald. Orc head waits (auto face tracking fails on it). NPC. |
| Brannock | DONE Nov 23: Shirt\_04 (MI\_Shirt\_04\_Brannock) \+ Jeansmcf \+ Boots, 137 cm, MHC\_Brannock\_Bald \-\> BP\_MHC\_Brannock\_Bald. NPC. |

All six are placed in Lvl\_MH\_TestArea and in the prologue level Lvl\_Megavan\_Test (NPC lineup at y 2400, see the conform doc). The old Z-Weave walkers were removed from the prologue level.  
Outerwear and outfit update, Dec 2 to 4 (supersedes the Gabe, Wren and Lu rows above): Jordan reopened outerwear without a character artist, using the Outfit Asset recipes in Megavan TDD: Clothing and Gear (still no Z-Weave). Gabe (rebuilt at 180 cm) wears his own fit of the free crow Long Leather Coat (WI\_OA\_GabeCoat in /Game/Outfits/GabeCoat/GabeCoat, sizes Gabe180 then Gabe160, MI\_GabeCoat near-black; locked by Jordan Dec 3, then reopened for wrist skin at the left cuff and a ragged lapel edge, so not lock-ready) over his own size of Shirt\_04 in off-white (WI\_OA\_GabeShirt04, MI\_Shirt\_04\_Gabe, tints 0.55/0.50/0.42, replacing the flannel), slim black jeans and boots. Open on Gabe: the shirt collar points at the lapel, and the locked look's "two buttons open" needs a neckline change. Wren (168 cm) wears a coat-only copy of Epic's free Survivor Outfit tinted worn navy (WI\_OA\_SurvivorCoat in /Game/Outfits/SurvivorCoat; seat clearance fixed in SM\_SurvivorCoat\_Coat\_v2), Jeans\_slm and Boots. The crewneck tee came off because it poked through; the coat carries its own grey tee front. Art Director: REVISE, usable stand-in. The hooded marko1937 parka (WI\_OA\_WrenHoodJacket) was rejected. Lu (186 cm) wears WI\_OA\_LuCoat (grey waxed leather, burnt-amber lining, stood collar, mid-calf), MI\_Shirt\_04\_Lu in black, Jeans\_slm in black and Epic's free Chelsea Boots (WI\_OA\_Chelseaboots, credit Epic), locked by Jordan as a stand-in. Run the character's post-assembly fix after every assembly (gabe\_post\_assembly\_fix.py and lu\_post\_assembly\_fix.py in Jordan's Downloads/megavan\_gabecoat180). Goblin guards are in Megavan TDD: Characters. Still waiting on a free parametric item or a character artist: Declan's coat and Wren's real navy biker jacket.
