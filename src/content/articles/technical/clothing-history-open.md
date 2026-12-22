---
title: "Clothing history: Open"
type: "tdd"
canon: "Canon"
summary: "Declan's real outfit and brogues; his body export.    Re-drape or re-cut garments only if one genuinely needs it; fit is no longer the biggest visual problem now the scale is fixed, but Ray and Brannock still wear..."
tags: ["technical"]
fields: {"doc": "TDD", "area": "Characters", "part_of": "[[Clothing and gear (history)]]", "order": 1300, "updated": "2026-12-21"}
related: ["Clothing and gear (history)"]
source: "Moved from Google Docs on Dec 21, 2026 (Jordan: the Codex holds everything, GDD and TDD included)"
source_url: "https://docs.google.com/document/d/1v4PWyX-v4toL8D_0RFcEa7hjQMxUcTPMeiaNiZTG-V4/edit"
---
* Declan's real outfit and brogues; his body export.  
* Re-drape or re-cut garments only if one genuinely needs it; fit is no longer the biggest visual problem now the scale is fixed, but Ray and Brannock still wear patterns cut for a stock man.  
* Rigid-part surface detail (rivets, stitching, webbing, eyelets, the MEGACORP and workwear patch artwork) and authored textures; rivets on Lu's plates and a fit check against his coat.  
* Boot toes still read slightly rounder than the photos.  
* Chaos Cloth on the coats.  
* Brannock's garment files still use the older brannoch\_ prefix and need renaming once the spelling is settled.  
* Refitting a proven coat to another character (added Dec 3, 2026, from Lu's coat)  
* This is the current route for a coat when no free parametric one exists. It reuses a coat already fitted to one cast member (Gabe's crow Long Leather Coat) and needs no Blender. The Z-Weave routes above stay history. Full detail: the two Lu coat build logs (Dec 3\) in Drive 99 Archive \> Claude logs: characters and clothing.  
* 1\. Body. Export the wearer's Full Body geometry from the character (MetaHumanCharacterExportBlueprintLibrary.export\_geometry, full body only), then rebuild it on the in-folder skeleton as \<Name\>\<cm\>\_CombinedSkelMesh. Check the top of the bounds matches the canon height.  
* 2\. Wrap. Bind each coat vertex to its nearest triangle on the source character's body, then rebuild it on the wearer's body. Two full-body exports share vertex order but NOT triangle order, so carry the three vertex ids of the bound triangle across, never the triangle index. Smooth the displacement afterwards.  
* 3\. Restyle so two characters don't wear the same coat: move vertices only. On Lu: torso offsets beyond 1 cm halved, hem stretched to mid-calf, collar raised and flared. Then clearance passes against the body (1.2 cm), the shirt (1.6 cm on the torso) and the jeans (0.9 cm), ignoring any target more than 4 cm away so open edges aren't dragged.  
* 4\. Outfit Asset as in "Current Outfit Asset recipes" near the top of this doc: static mesh, Cloth Asset (StaticMeshImport with sim off into TransferSkinWeights on the wearer's body), Resizable Outfit with the wearer's size only, Wardrobe Item with the combined Body Hidden Face Map. All of it scripts through the Dataflow tools (SetNodeProperties, ExecuteNodeFunction Reimport, SetVariableDefaultValue for SizedOutfitSource) plus regenerate\_asset\_from\_dataflow.  
* 5\. Wear it from Python, no Creator clicks: with Creator closed, on the character's internal\_collection call try\_add\_item\_from\_wardrobe\_item('Outfits', WI), then on its default instance set\_single\_slot\_selection and try\_add\_slot\_selection for each worn item, and save the character. Reopen Creator before build\_meta\_human.  
* 6\. Lining. A two-sided coat can show a lining colour on backfaces with TwoSidedSign. Limit it by PreSkinnedPosition (through a VertexInterpolator) to where a lining should show: collar, front opening, below the waist. Otherwise every small fold elsewhere shows as a lining-coloured fleck.  
* 7\. After every assembly run the character's post-assembly fix once. For Lu (lu\_post\_assembly\_fix.py) it restores the skin and shirt materials, moves weights off the 144 dead hand helper bones (same list on Lu as on Gabe, re-measured), darkens boot and jeans stitching, and stiffens the coat skirt: below the hip, calf and foot weights go to the same-side thigh, then blend toward pelvis, with only a quarter of that blend on the front panels so the knee stays inside. Without this a long skirt balloons and the legs come through in the walk. The skirt step blends, so a second run over-stiffens.  
* 8\. One assembly per fresh editor start. Three assemblies plus Simulate in one session crashed the editor on Dec 3\.  
* Known limits of this route: the coat keeps the source coat's pattern (roomy body, puffy sleeves, soft lapels), there is no cloth swing, and rigid parts such as Lu's shoulder plates need their own build.  
*
