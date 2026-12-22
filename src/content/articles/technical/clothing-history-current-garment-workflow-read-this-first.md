---
title: "Clothing history: Current garment workflow (read this first)"
type: "tdd"
canon: "Canon"
summary: "This is the tested way to get a Z-Weave garment onto a MetaHuman walker. It replaces the skinning in section 3 and the mesh names in section 4. Work one garment at a time, start to finish. The pipeline was proven on all..."
tags: ["technical"]
fields: {"doc": "TDD", "area": "Characters", "part_of": "[[Clothing and gear (history)]]", "order": 500, "updated": "2026-12-21"}
related: ["Clothing and gear (history)"]
source: "Moved from Google Docs on Dec 21, 2026 (Jordan: the Codex holds everything, GDD and TDD included)"
source_url: "https://docs.google.com/document/d/1v4PWyX-v4toL8D_0RFcEa7hjQMxUcTPMeiaNiZTG-V4/edit"
---
This is the tested way to get a Z-Weave garment onto a MetaHuman walker. It replaces the skinning in section 3 and the mesh names in section 4\. Work one garment at a time, start to finish. The pipeline was proven on all six characters on Nov 18; the arms-out re-drape in step 1 is proven on Lu's coat and is next to be rolled out to the other eleven cloth garments.

## Step 1\. Drape and export in Z-Weave
1. Open the garment's .zls from the outfits folder with File \> Open (Recent files does not list every garment).  
2. Avatar tab \> Pose: set End pose to Pose\_A. It measures about 35 degrees off vertical at the upper arm, against about 37 for a MetaHuman at rest, so the sleeves hardly have to move afterwards. test\_pose (about 70 degrees, nearly horizontal) also works and was used for Lu's coat, but leaves more for the code to lower. The default end pose, Pose\_I, lowers the arms after draping, so every export comes out arms-down. That is why sleeves never fitted a MetaHuman, which rests with its arms about 37 degrees out.  
3. Press reset, then play. Let it run until the status bar says the avatar animation is done, give it about 30 more seconds to settle, then pause.  
4. File \> Save as, name it \<garment\>\_apose.zls so the original stays intact, and accept the defaults in the save options dialog.  
5. File \> Export \> FBX as \<garment\>\_apose.fbx in the outfits folder. Leave Export avatar ticked in the FBX options: the pipeline reads the arm angle from the avatar's Zeta\_Arms mesh.

Ctrl+Shift+S is blocked by the computer-use bridge, so use the File menu. A coat drapes in about a minute at the current settings.

## Step 2\. Build the outfit with dress.py
The pipeline is scripts/dress.py, run per character with scripts/dress\_all.sh \<Char\>, which holds that character's layer list. Layers are listed outer to inner as name:file:yoff\_cm:margin\_mm:kind, where kind is boots, coat, cloth or rigid. Set AVX=0.054 and AVY=0.005; without them the Z-Weave avatar sits 9.4 cm in front of the MetaHuman skeleton. Run characters one at a time: six in parallel runs out of memory. Each takes about 30 seconds. What it does, in order:

1. Keeps only the side0 objects and drops garbage vertices. Z-Weave exports side0 (outer face), side1 (lining) and side2 (thickness rim) for every panel, and keeping all three tripled every surface.  
2. Sorts panels into sleeve and body, welds each group separately, then welds the two only near the shoulder. Welding the whole garment fuses a hanging cuff to the skirt it rests against.  
3. Decimates to 28k triangles, or 45k for coats. More is worse: 140k gave webbing under the arms. The old 12k meshes cut from 620k-poly originals were where the shards came from.  
4. Poses a full, untrimmed MetaHuman body (Declan's export) into that garment's own drape pose, read from the avatar in the FBX or the default arms-down pose, and transfers skin weights from it (Data Transfer, nearest face interpolated).  
5. Cleans the weights: sleeve cloth keeps only arm bones past the first 10 cm; body cloth loses forearm and hand bones, and upper-arm bones beyond 14 cm from the shoulder. Then six passes of weight smoothing.  
6. Reposes everything to the target character's rest pose and scales girth for the character.  
7. Pushes cloth off the visible body, tucks each inner layer under the layers outside it and deletes inner faces that are fully covered. Under a coat, inner layers are deleted down to 15 cm above the hem; shirt sleeves under a sleeved coat are deleted outright.  
8. Deletes all cloth below the boot rim, where it is either hidden inside the boot or dangling outside it.  
9. Exports SKM\_\<Char\>\_\<Piece\>\_dN.fbx for each piece and \<Char\>.blend for inspection.

## Step 3\. Check in Blender before Unreal
Run scripts/drender.py (about 8 seconds: four views at rest and mid-stride) and look at shots/dr\_\<Char\>.png. Use scripts/close.py for close-ups and scripts/feetcol.py to colour each garment differently when hunting a stray piece; Brannock's "stray belt" turned out to be a strip of trouser hem. Look at the arms-out pose as well as mid-stride, because that is where sleeve faults show. Declan's body stands in for the limbs in these renders, so skin showing through on slimmer characters is pessimistic. Do not import anything that looks wrong here.

## Step 4\. Import and wire in Unreal
1. Bump the version suffix (dN) on every rebuild: SkeletalMeshTools.import\_file will not overwrite an existing asset.  
2. Commit the FBX files to outfits\\dN\\ on the PC.  
3. Run the per-walker import script that scripts/ueimp.py prints. It imports each piece, copies materials slot by slot from the mesh it replaces (falling back to the first slot) and re-points the component.  
4. Save all assets straight away, before any capture.

Make Unreal calls strictly one at a time. Three Simulate captures sent together crashed the editor with an IsInGameThread assert in SceneViewport.cpp.

## Step 5\. Verify in Simulate
Judge clothing only in Simulate, at least 2 seconds in, from 2 to 3 metres. The editor viewport previews bodies mid-stride with garments in bind pose and proves nothing. Read the walker's yaw at capture time and put the camera on its forward vector; walkers turn round on their route, so expect to retake. Decode captures with scripts/shot3.py.

## Rules learned the hard way
* Find the cause before patching. Three rounds of symptom patches on Nov 18 (analytic re-skinning, girth scaling, push-out) fixed nothing; one look at the raw garment in Blender found all five causes.  
* Fix it in Z-Weave before fighting weights in code. Two code passes half-fixed Lu's coat; one arms-out re-drape fixed it outright.  
* Never call something fixed from a single far-away or front-only image.

## Record each new rule in this section the same day it is learned.

## Never use open\_application on Z-Weave once it is running: it starts a second instance and a "z-weave is already running" dialog. Grant File Explorer and click Z-Weave's taskbar icon to bring it forward.

## After opening a Z-Weave menu, take a screenshot to confirm it opened before typing a filename. If the menu did not open, the keystrokes go to Z-Weave as shortcuts and change the scene.

## Re-drape only garments with sleeves or armholes on Pose\_A. Pose\_A also spreads the avatar's feet to about plus or minus 23 cm (trouser drapes are at plus or minus 17), and dress.py corrects only the arms, so a Pose\_A trouser would come out with the legs wrong. Trousers have no sleeve problem to fix.

## Sleeveless tops (vests) must be listed in NOSLEEVE in dress\_all.sh (e.g. NOSLEEVE=Vest for Ray). Otherwise the tube and arms-out tests mark the armholes as sleeve, weight them to the arm, and the vest side panels swing with the arm mid-stride.

## The \_apose FBX exports come out with a single material slot (Default), so the slot-by-slot material copy has nothing to match and falls back to one panel's texture, which smears across the whole garment. Give re-draped garments a flat MI\_Cloth\_\<Char\>\_\<Piece\> instance of M\_Megavan\_Cloth with the tint from section 5\.

## Each walker's Outfit component carried an overrideMaterials entry (MetaHuman's MI\_WI\_DefaultGarment\_\*). With a multi-slot shirt it only hit one panel; with a single-slot shirt it painted the whole shirt white with dots. Cleared on every walker on Nov 18\. If a shirt looks white and spotty in Simulate, check overrideMaterials on the component before the mesh.

## Current state
All six walkers wear SKM\_\<Char\>\_\<Piece\>\_d8, imported to /Game/Megavan/Characters/Outfits/\<Char\>/ and checked in Simulate on Nov 18\. Every sleeved or armholed top is re-draped on Pose\_A (\<garment\>\_apose.zls/.fbx): gabe\_trench, gabe\_shirt (also Declan's), ray\_shirt, ray\_vest, lu\_shirt, brannoch\_shirt, wren\_shirt; Lu's coat is on test\_pose. Trousers and jeans stay on their original drapes on purpose (see the Pose\_A legs rule). The re-draped tops wear flat tinted instances MI\_Cloth\_\<Char\>\_\<Piece\> of M\_Megavan\_Cloth in /Game/Megavan/Materials/Cloth, so they have lost the baked weave. BLOCKED: Wren's parka (wren\_coat.zls) will not simulate in Z-Weave; the cloth stays flat after reset. Needs investigating or a re-draft.  
EXPERIMENT, Nov 18, not working yet: Epic's parametric Outfit Asset route (the UE 5.6+ standard). Test assets are in /Game/Outfits/OutfitTest: CA\_Gabe\_Shirt (Skeletal Mesh Cloth template fed SKM\_Gabe\_Shirt\_d8), OA\_Shirt (Resizable Outfit template) and OA\_Shirt\_ResizeTest (Resizing Graph template, target Brannock). What worked: (1) MetaHuman Character editor \> Export \> Geometry Export with only Full Body Skeletal Mesh ticked and the project path changed away from /Game/MetaHumans exports an UNCUT body with the torso intact (MHC\_Gabriel\_FullBody, MHC\_Brannock\_FullBody). That is the source body Epic's tools want, and it may also reopen the custom-avatar route in Z-Weave (dead end 1 below). (2) The trimmed BodyMesh as source makes Transfer Skin Weights fail; the full body fixes it. (3) Over MCP, set the outfit source with DataflowAgent SetVariable on the graph \<asset\>:EmbeddedDataflow, value ((SourceAsset="\<CA path\>",SourceBodyParts=("\<body path\>"),SizeName="Gabe")); the outer parentheses are required because the variable is an array. Re-evaluate with the dropdown next to Evaluate Dataflow Graph \> Force Graph Re-evaluation (real clicks), in order: cloth asset, outfit, resize test. What failed: the resized outfit on a ChaosClothComponent on Brannock's walker rendered nothing visible (only a small white crumple near the neck), with simulation on or off, even after re-exporting the shirt with the 0.01 import scale baked in (scripts/unitfix.py, SKM\_Gabe\_Shirt\_d8u). Next step if resumed: look at the cloth asset in its own Construction viewport with the render node selected to check its size, and try the documented path of applying the Outfit Asset in MetaHuman Creator's Outfit Clothing section. Opening a second MetaHuman editor raises a 10 GiB free-memory warning; save everything before pressing Yes. The test component was removed and Brannock's walker restored.
