---
title: "Hair grooms workflow"
type: "tdd"
canon: "Canon"
summary: "Satellite of tdd/megavan-tdd-character-dressing-workflow.md. Covers how the cast got hair after the bald conform and clothing builds. Free MetaHuman groom presets only, no custom grooms."
tags: ["technical"]
fields: {"doc": "TDD", "area": "Characters", "order": 11, "updated": "2026-12-21"}
source: "Moved from Google Docs on Dec 21, 2026 (Jordan: the Codex holds everything, GDD and TDD included)"
source_url: "https://docs.google.com/document/d/1nMT-Z1T-xVwlNnBWdwsP2uqjvTTlrUrtRJzboAau0kk/edit"
aliases: ["Megavan TDD: Hair Grooms Workflow"]
---
*Moved here from the Google Doc [Megavan TDD: Hair Grooms Workflow](https://docs.google.com/document/d/1nMT-Z1T-xVwlNnBWdwsP2uqjvTTlrUrtRJzboAau0kk/edit) on Dec 21, 2026. This page is the master now; the Doc is frozen history.*

Satellite of tdd/megavan-tdd-character-dressing-workflow.md. Covers how the cast got hair after the bald conform and clothing builds. Free MetaHuman groom presets only, no custom grooms.

## Rules
* Grooms are applied in MetaHuman Creator \> Hair & Clothing \> Selection (preset tile, then Wear). There is NO groom API in MetaHumanToolset, so this is GUI only (computer use clicks).  
* Colour lives on the Details tab (next to Selection): Hair Color, Roughness, Whiteness, Lightness, Dye Color. Whiteness is the quick way to grey a groom (0 \= natural dark brown default, 1 \= silver). Each groom (hair, brows, beard) has its own block, so set all three.  
* Every groom change needs a re-assembly. Assembly regenerates the outfit meshes, so after each one: re-run the shirt MI re-point (tint(name) in the dressing doc, section 3 item 3), respawn the character's actors in both levels, and for Gabe re-point the child actor (dressing doc section 4).  
* Never launch a second editor (do not use computer\_open\_application for Unreal, it spawns another instance). Reopen the editor only through the Epic launcher after File \> Exit.

## Creator click recipe (window maximized, about 1568x661 screenshot space)
* Hair & Clothing tab (24,235). Selection tab (190,92), Details tab (490,92).  
* Hair grid is at the top; scroll inside it at (330,250) to reach short styles. Eyebrow tiles about y=465. Scroll the outer panel with the mouse over a section header (e.g. (300,398)) to reach Eyelashes, Mustache, Beard.  
* Select the tile, wait 2 s, then Wear (84,570). Wear takes 10 to 20 s because the preview re-assembles. Remove is (487,570).  
* Check the Details tab afterwards: a groom block appears for every worn groom. If brows are missing there, the tile click did not register (Brannock's first try); redo select, wait, Wear.  
* Whiteness field: double-click, Ctrl+A, type the value and Enter, then Enter again.  
* Save with the toolbar icon (15,48), Assembly tab (24,312), Assemble (344,595). About 3 min, split waits to 50 s. If the "Not enough memory" prompt appears it will sit there until clicked (Yes when All Saved).  
* Memory: Creator plus Assembly wants about 10 GiB free. Fresh editor 13 to 14 GiB. Under about 4 GiB, save all, close Creator, File \> Exit in the main editor window, reopen via the Epic launcher (taskbar icon, double-click the MEGAVAN 5.9 tile or Browse to C:\\Unreal Projects\\MEGAVAN\_5.9\\MEGAVAN.uproject). Needs launcher access in computer use (request\_access, Epic Games Launcher).

## Per-character result (Nov 23\)
| Character | Hair | Brows | Facial hair | Colour   |
| :---- | :---- | :---- | :---- | :---- |
| Gabe | already had layered hair and a full beard, left untouched (locked) | existing | full beard | unchanged |
| Declan | Balding | Shaded Thick | Stubble Beard | hair Whiteness 0.9, brows 0.3, stubble 0.75 |
| Wren | Medium Layered | Shaded Thick | none | default dark brown |
| Lu | Long Straight | Medium Fine | none | hair and brows Whiteness 1.0 (silver-white) |
| Ray | Short Casual | Medium Flat Thick | Medium Stubble | default dark brown |
| Brannock | Brush Cut | Medium Dense | Short Full Beard | hair, brows, beard Whiteness 0.75 (grey) |

All five NPCs re-assembled, shirts re-tinted (MI\_Shirt\_04\_\<Name\>), and respawned in Lvl\_MH\_TestArea and Lvl\_Megavan\_Test with the same transforms. Spot-checked from the side in the test area (hair and shirts read correctly); a front and back look is still worth Jordan's eyes.

## Open
* Brannock's braided beard (concept) has no free preset; it needs a custom groom or a character artist. Short Full Beard is the stand-in.  
* Ray still has the placeholder stock head, so his hair sits on that.  
* Declan's Balding and Gabe's hair are kept as is; Gabe's brows could go thicker (Medium Flat Thick) but that means re-assembly and re-pointing his child actor, so only do it if Jordan asks.  
* Lu and Wren have no lashes, no mustache.

## Changes
* Nov 23, 2026: hair pass on all NPCs done (Jordan: "Do a hair pass on all characters"). Learned: no groom API, Whiteness is the grey control, the memory prompt waits for a click, and computer\_open\_application on Unreal launches a second editor (do not).  
* Nov 29, 2026: copied from the Claude Project into Drive (02 Technical); Drive is now the master and the Project copy a mirror.
