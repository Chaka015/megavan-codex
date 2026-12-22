---
title: "Bald conform workflow"
type: "tdd"
canon: "Canon"
summary: "Satellite of tdd/megavan-tdd-character-dressing-workflow.md (the dressing steps start AFTER this). This supersedes the status row in that doc that says Wren, Lu, Ray and Brannock are \"not started\"."
tags: ["technical"]
fields: {"doc": "TDD", "area": "Characters", "order": 10, "updated": "2026-12-21"}
source: "Moved from Google Docs on Dec 21, 2026 (Jordan: the Codex holds everything, GDD and TDD included)"
source_url: "https://docs.google.com/document/d/1dNj5mYQgUJFXSnlQeWITHZ_AmVCeEaGctfkDsyrXCzo/edit"
aliases: ["Megavan TDD: Bald Conform Workflow"]
---
*Moved here from the Google Doc [Megavan TDD: Bald Conform Workflow](https://docs.google.com/document/d/1dNj5mYQgUJFXSnlQeWITHZ_AmVCeEaGctfkDsyrXCzo/edit) on Dec 21, 2026. This page is the master now; the Doc is frozen history.*

Satellite of tdd/megavan-tdd-character-dressing-workflow.md (the dressing steps start AFTER this). This supersedes the status row in that doc that says Wren, Lu, Ray and Brannock are "not started".

## Status (Nov 23, after midnight): all four conformed, dressed, assembled and placed
| Character | Asset | Status   |
| :---- | :---- | :---- |
| Wren | /Game/Characters/MHC\_Wren\_Bald \-\> /Game/MetaHumans/MHC\_Wren\_Bald/BP\_MHC\_Wren\_Bald | Conformed, joints-only rig, Shirt\_04 \+ Jeans\_slm \+ Boots worn, assembled. Shirt MI MI\_Shirt\_04\_Wren (dark olive). |
| Lu | MHC\_Lu\_Bald \-\> BP\_MHC\_Lu\_Bald | Same items, MI\_Shirt\_04\_Lu. Boots were dropped on the first assembly (see learnings) and re-done. |
| Brannock | MHC\_Brannock\_Bald \-\> BP\_MHC\_Brannock\_Bald | Shirt\_04 \+ Jeansmcf \+ Boots, MI\_Shirt\_04\_Brannock. Height 137 cm (MetaHuman minimum, Jordan: "as short as they can be"). Conformed from the \_soft head mesh. |
| Ray | MHC\_Ray\_Bald \-\> BP\_MHC\_Ray\_Bald | PLACEHOLDER HEAD: Auto Solve fails ("Failed to Auto-Track Face Contour Landmarks") on the orc head even after smoothing (Ray\_Drake\_Head\_bald\_clean\_lite\_soft), so he uses a stock default MetaHuman head on a 205 cm body (the MetaHuman maximum). Shirt\_04 \+ Jeansmcf \+ Boots, MI\_Shirt\_04\_Ray (black). The real orc head waits for an artist or a manual Trace Facial Features. |

All NPCs. Placed in Lvl\_MH\_TestArea (Declan, Wren, Lu, Ray, Brannock, plus the Gabe pilot) and in the prologue level /Game/Megavan/Levels/Lvl\_Megavan\_Test as NPC\_\<Name\> actors in a line at y 2400 (x \-450 Declan, \-150 Wren, 150 Lu, 450 Brannock, 750 Ray, Gabe Gabe\_Player child-actor BP at \-750). The old MH\_Walker\_\* actors (Z-Weave walkers) and Test\_Gabe\_EpicOutfit were deleted from the prologue level. The old BP assets (BP\_Megavan\_MH\_Walker\*, BP\_MHC\_Gabriel) are still in the content folder but unused.

## Per-character steps
1. Read the old MHC\_\<Name\> body, skin tone, eye colour with MetaHumanToolset (begin\_edit, get\_\*, end\_edit). Old asset names: MHC\_Wren, MHC\_Lu, MHC\_Ray\_Drake, MHC\_Brannock.  
2. create /Game/Characters/MHC\_\<Name\>\_Bald, begin\_edit, set\_body\_shape, set\_skin\_tone, set\_eye\_color, end\_edit. All before any rig. Save, then open in Creator with AssetEditorSubsystem.open\_editor\_for\_assets.  
3. Select the bald head mesh in /Game/Megavan/Characters/Heads/ with EditorToolset.EditorAppToolset.SelectAssets (parameter assetPaths).  
4. Creator: Import (24,117) \> From Custom Mesh (107,92; it toggles, click again if collapsed) \> Head and Body tab (484,140) \> "Use Selected Asset" arrow (226,224) \> Auto Solve (344,595), about 4 min, viewport stays blank until you switch tabs.  
5. Check the Message Log for "Failed to Auto-Track Face Contour Landmarks". If present, the conform is bad (Ray). Smoothing the mesh did not fix it.  
6. Body Params may show different numbers after the solve; if the height is wrong set it there (double-click the field, Ctrl+A, type, Tab).  
7. Download Texture Sources (397,48), then **Create Joints Only Rig** (200,48), NOT Create Full Rig. The cloud full rig for Wren put FACIAL\_C\_FacialRoot at z about 9 (head at her feet). Joints-only is correct for every character so far.  
8. Click the viewport, Ctrl+S, Assembly tab (24,312): UE Optimized (dropdown 330,148 then 320,172), Quality High, AnimBP, name MHC\_\<Name\>\_Bald, Assemble (344,595), about 3 min. Memory prompt: Yes when All Saved (8 GiB worked).  
9. Close the Creator editor, save\_dirty\_packages, spawn BP\_MHC\_\<Name\>\_Bald, check the head sits at head height.

## Dressing in Creator (same night, what worked)
Maximize the Creator window (the maximize button at its top right) so the coordinates match: Hair & Clothing (24,235), scroll with the mouse over the "Eyebrows (Grooms)" header then the "Beard (Groom)" header to reach Outfit Clothing. Content Drawer (40,622) closes after each drag, so reopen it per drag. Drag WI\_OA\_Shirt\_04 (1273,475), WI\_OA\_Jeans\_slm or WI\_OA\_Jeansmcf and WI\_OA\_Boots (955,475) onto the Outfit Clothing box (340,340). Tiles at (95/173/251/330, 324). Select tile, Wear (84,570); wait about 20 s between each Wear because the preview re-assembles and swallows clicks. A worn tile shows a check AND a shirt icon; if a tile shows only a check (Lu's boots did), it was not really worn: Remove it and Wear it again. The toolbar save icon (15,48) saves; Ctrl+S via the keyboard can be refused when Claude's own window has focus.

## Learnings
* execute\_python goes through call\_tool with toolset\_name="editor\_toolset.toolsets.python\_scripting.PythonScriptingTools", tool\_name="execute\_python", arguments {"script": {"language": "Python", "content": "..."}}; printed output does not come back, end with an expression.  
* Canon heights: Ray 205 and Brannock 137 are the MetaHuman extremes on purpose. Do not "correct" them.  
* **Shirt\_04 tints do nothing until the static switch UseCustomColors is on.** Any duplicate MI of Shirt\_04 must have unreal.MaterialEditingLibrary.set\_material\_instance\_static\_switch\_parameter\_value(mi, 'UseCustomColors', True) then update\_material\_instance and save. Without it every shirt renders plain white in the level (the Creator preview looks fine). Done for MI\_Shirt\_04\_Declan, \_Wren, \_Lu, \_Ray, \_Brannock. Declan's shirt is now the intended off-white cream.  
* After each re-assembly, find the shirt mesh by looking for the mesh whose first material is MI\_Shirt\_04 (its \_Outfits\_N number differs per character: Wren and Ray and Brannock \_3, Lu \_3 after the boots fix, earlier \_2), set its materials to the character's MI, save, and respawn the level actor.  
* If free RAM is under about 5 GiB, save all, File \> Exit and relaunch (see the dressing workflow section 6). At about 8 GiB the memory prompt still lets Assemble run.  
* Open Project dialog in the launcher: click the File name field and type the full .uproject path, then Enter.

## Open
* Ray's real orc head (needs an artist or manual Trace Facial Features).  
* Hair and grooms for all four, outerwear, nicer jeans colours (Lu, Ray and Brannock are on the default dark grey primary colour).  
* Visual check of all four from the front and back in PIE; the prologue lineup was seen only from behind in the editor.

## Changes
* Nov 29, 2026: copied from the Claude Project into Drive (02 Technical); Drive is now the master and the Project copy a mirror.
