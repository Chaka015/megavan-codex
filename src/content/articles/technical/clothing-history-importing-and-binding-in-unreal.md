---
title: "Clothing history: Importing and binding in Unreal"
type: "tdd"
canon: "Canon"
summary: "Import with importmaterials: True, importtextures: True (the original import used False, which together with Blender dropping the images is why garments were grey). That creates the materials and the UvAtlasBaseColor,..."
tags: ["technical"]
fields: {"doc": "TDD", "area": "Characters", "part_of": "[[Clothing and gear (history)]]", "order": 900, "updated": "2026-12-21"}
related: ["Clothing and gear (history)"]
source: "Moved from Google Docs on Dec 21, 2026 (Jordan: the Codex holds everything, GDD and TDD included)"
source_url: "https://docs.google.com/document/d/1v4PWyX-v4toL8D_0RFcEa7hjQMxUcTPMeiaNiZTG-V4/edit"
---
Import with import\_materials: True, import\_textures: True (the original import used False, which together with Blender dropping the images is why garments were grey). That creates the materials and the UvAtlasBaseColor, UvAtlasNormal and UvAtlasRoughness\_Glossiness textures and wires them to the slots. Import a rebuilt mesh as a new \_v2 asset and re-point the component; overwriting nulls every reference and forces re-pointing all six walkers plus the player Blueprint.  
**The component recipe, in order:** add\_component (SkeletalMeshComponent); set SkeletalMeshAsset; set\_parent\_component to Body; set RelativeLocation "(X=0,Y=0,Z=0)" and RelativeRotation "(Pitch=0,Yaw=0,Roll=0)" as strings. The existing Outfit component is reused for each character's shirt, and swapping its asset also removes the default MetaHuman shorts.  
**Why garments appeared undressed (the actual cause).** A component added or re-parented through add\_component or set\_parent\_component lands with relativeLocation z \= 89, not 0 (CharacterMesh0 sits at z \= \-89 under the capsule and Body at 0 under that), so an affected garment floats about 0.9 m above the character, out of frame. Only five components were ever affected, exactly those rebuilt or re-parented: Gabe's trench, jeans and boots and Declan's trousers and boots. Check relativeLocation first whenever a garment doesn't appear.  
**Leader pose.** In the editor, Body and garments share reference pose and line up with no leader pose. At runtime they need one, and getting it set took three wrong attempts. set\_properties cannot set LeaderPoseComponent (it returns true and does nothing; read it back and it is still None). An unanimated editor capture looks perfect and proves nothing; only PIE or Simulate does. The construction script is the wrong place: it runs before instance components attach, and setting leader pose there writes one with no bone map, which renders the garment degenerate or invisible and fires the ensure at SkinnedMeshSceneProxyDesc.cpp:455 (that node was deleted from both walker Blueprints; do not restore it). Walking the attachment hierarchy fails too, since at runtime GetNumChildrenComponents(Body) returns 2 (Face and Outfit only); instance-added components don't keep that parenting into PIE. What works: ignore the hierarchy, pull every SkinnedMeshComponent off the actor by class, skip Body, Face and the Character's own Mesh, then re-attach and set the leader pose, called from BeginPlay in both walker Blueprints:  
`(fn WireLeaderPosesWalker ()`  
  `(bind body (Variables|Default|GetBody))`  
  `(bind face (Variables|Default|GetFace))`  
  `(bind cmesh (Variables|Character|GetMesh))`  
  `(bind comps (Actor|GetComponentsByClass self "/Script/Engine.SkinnedMeshComponent"))`  
  `(for c comps`  
    `(if (and (!= c body) (and (!= c face) (!= c cmesh)))`  
      `(bind sk (Utilities|Casting|CastToSkinnedMeshComponent :Object c)`  
        `(:then`  
          `(Transformation|AttachComponentToComponent sk body "" "SnapToTarget" "SnapToTarget" "KeepWorld" false)`  
          `(Components|SkinnedMesh|SetLeaderPoseComponent sk body))`  
        `(:CastFailed)))))`  
The re-attach matters as much as the leader pose; without it the garment inherits the capsule root's transform and floats about 89 cm high. All three exclusions are mandatory: Face uses face\_archetype\_skel, CharacterMesh0 is the hidden SKM\_Manny\_Simple and driving it breaks locomotion, and Body is the leader. It covers every garment on every walker, including later ones. The function is WireLeaderPosesWalker in BP\_Megavan\_MH\_Walker and WireOutfitLeaderPoses in BP\_Megavan\_MH\_Walker\_Ray. Final state verified in Simulate: 29 garment components, all leader-posed, zero offset problems.
