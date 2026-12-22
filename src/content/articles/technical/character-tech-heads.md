---
title: "Character tech: Heads"
type: "tdd"
canon: "Canon"
summary: "Why bald. MetaHuman Identity conform fits its template over whatever skull it is given, so hair sculpted into a Meshy mesh is read as head: a combed-back mass widens and lengthens the skull, and a sculpted beard..."
tags: ["technical"]
fields: {"doc": "TDD", "area": "Characters", "part_of": "[[Character tech]]", "order": 300, "updated": "2026-12-21"}
related: ["Character tech"]
source: "Moved from Google Docs on Dec 21, 2026 (Jordan: the Codex holds everything, GDD and TDD included)"
source_url: "https://docs.google.com/document/d/1Y2G_XS0veWzRIpWVJVfKxT64M4ND0lOTI7MedGGotAU/edit"
---
**Why bald.** MetaHuman Identity conform fits its template over whatever skull it is given, so hair sculpted into a Meshy mesh is read as head: a combed-back mass widens and lengthens the skull, and a sculpted beard thickens the chin and jaw (seen on Gabe). Hair, beard and stubble all come back as grooms, so nothing is lost, and the bald sheets expose the ears, which the conform needs for landmark placement. Jordan decided on Nov 17 to rebuild every head from a bald reference. Sheets are generated bald and clean-shaven with eyebrows kept (see the Art Bible for the Gemini prompt shape).  
**Meshy.** Image to 3D from the three head-sheet crops (front, three-quarter, profile, with neck). Settings: multi-view on, texture off, image enhancement off, pose off, split off, Meshy 7 (Flagship; 7.1 now shows), Ultra 2K, private. The working page is Quick Generate on the Meshy home. Meshy builds a bust when given a bust, so trim in Blender; a few come back as whole figures (below). Crops are done by proportion (thirds across, 5.5 to 84 percent down), because sheets arrive at 2752 x 1536 except Wren's at 2528 x 1696 and a sheet doesn't always put the front view first (Lu's came three-quarter, front, profile).  
**Blender clean** (headless bpy in the sandbox): bisect across the base of the neck, keep the largest connected component, triangle-fill the cut, decimate toward 400k triangles, normalise head width to 0.17 units (so every head arrives the same size, about 17.0 cm in Unreal), sit the cut plane on z \= 0, centre x and y, face forward and upright, export \<Name\>\_Head\_...\_clean\_lite.fbx. Absolute scale doesn't carry through the conform anyway.

* **Finding the cut height:** the "narrowest slice is the neck" heuristic is unreliable (it put Brannock's neck inside his skull). Render an orthographic side view with horizontal red lines at known z values, look, and read the cut off. sideview.py and the ruler overlay in /home/claude/work do this.  
* **Figures instead of busts:** Ray and Brannock came back as whole standing bodies. For Brannock a horizontal cut at z \= \+0.075 worked. For Ray the jaw hangs to about z \= \-0.25 while the shoulders start near z \= \-0.05, so no horizontal plane separates them; use a tilted bisect plane under the chin at the front and over the shoulders at the back, plane\_co \= (0, \-0.62, \-0.28), plane\_no \= (0, \-0.251, 1), then keep the largest component. A sliver of collar remains below the chin and was left rather than cutting into the jaw.  
* **Brannock soft copy:** his first head failed face tracking, so a smoothed copy (Smooth modifier factor 0.5 x 8\) was made up front: Brannock\_Head\_bald\_clean\_lite\_soft.fbx. His Meshy pass came back very craggy, so expect to need it again. Leave the original untouched.

| Character | Cleaned file | Cut | Tris | Imported size (cm)   |
| :---- | :---- | :---- | :---- | :---- |
| Declan | Declan\_Head\_clean\_lite.fbx (replaced the haired one) | z \= \-0.35 | 189,136 | 16.7 x 19.5 x 20.2 |
| Gabe | Gabriel\_Head\_bald\_clean\_lite.fbx | z \= \-0.44 | 137,021 | 17.0 x 20.7 x 20.9 |
| Wren | Wren\_Head\_bald\_clean\_lite.fbx | z \= \-0.52 | 345,767 | 17.0 x 19.9 x 21.8 |
| Lu | Lu\_Head\_bald\_clean\_lite.fbx | z \= \-0.48 | 195,818 | 17.0 x 18.3 x 21.3 |
| Ray | Ray\_Drake\_Head\_bald\_clean\_lite.fbx | tilted plane | 268,180 | 17.0 x 18.1 x 17.6 |
| Brannock | Brannock\_Head\_bald\_clean\_lite.fbx plus \_soft | z \= \+0.075 | 167,801 | 17.0 x 18.3 x 19.8 |

The five new ones use a \_bald\_ name so the original \*\_Head\_clean\_lite.fbx files stay untouched and the old MetaHumans stay reproducible.  
**Import over MCP:** StaticMeshTools.import\_file(folder\_path, asset\_name, source\_file) with import\_materials and import\_textures off and combine\_meshes on. Each mesh came in with one material slot and bounds matching the exported sizes exactly. Nanite came out off on the new imports; it makes no difference to a conform source.
