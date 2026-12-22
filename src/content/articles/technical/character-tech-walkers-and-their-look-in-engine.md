---
title: "Character tech: Walkers and their look in engine"
type: "tdd"
canon: "Canon"
summary: "Walker components are set up per instance, and a newly placed walker needs its Body animation, play rate and speed set by hand. Per-instance component overrides are exactly what a Blueprint recompile can drop (see..."
tags: ["technical"]
fields: {"doc": "TDD", "area": "Characters", "part_of": "[[Character tech]]", "order": 500, "updated": "2026-12-21"}
related: ["Character tech"]
source: "Moved from Google Docs on Dec 21, 2026 (Jordan: the Codex holds everything, GDD and TDD included)"
source_url: "https://docs.google.com/document/d/1Y2G_XS0veWzRIpWVJVfKxT64M4ND0lOTI7MedGGotAU/edit"
---
Walker components are set up per instance, and a newly placed walker needs its Body animation, play rate and speed set by hand. Per-instance component overrides are exactly what a Blueprint recompile can drop (see section 6). Attachments and look settings as built:

* **Gabriel:** 180 cm, rebuilt Dec 3 (face mesh top 180.6) from a 160 cm feminine build to lean and strong: Creator Body Params Masc/Fem \-1, Muscularity 0.75, Fat \-0.6, Across Shoulder 44, Waist 84, Hip 99, all pinned. Face sculpted toward the locked head sheet with Head Transform and Head Sculpt; still wider and rounder with a softer jaw, because Creator clamps the jaw and lip landmarks. Joints-only rig, assembled at Medium; the pre-rebuild state is backed up in /Game/\_Backup\_2026-12-02/Gabe/. Medium Layered hair, flat thick brows, a full beard groom for now; grey-flecked stubble and grey temples are parked.  
* **Wren:** 168 cm (rebuilt Dec 2, Jordan's choice to match her sheet; Creator Body Params Masc/Fem 0.56, Muscularity 0.26, Fat \-0.28; joints-only rig, assembled at Medium). Hair Hair\_M\_BobCurly for now (the Art Director wants a straighter shoulder-length groom with a centre part and fringe), Eyebrows\_L\_Shaded, eyelashes Medium Slight Curl. Face likeness parked by Jordan (Trello: "\[CHAR\] Wren: revisit face likeness (parked)").  
* **Ray:** 205 cm, short clean dark hair, thick brows, medium stubble; green skin by hue shift on his four skin material instances (Hue 0.17, Saturation \-0.15, Value 0.8). Lower tusks are two cone meshes (TuskL, TuskR, material MI\_Megavan\_Tusk\_Bone) at the mouth corners, attached to the head bone at BeginPlay so they follow the head; placeholder shapes, with a sculpted tusk mesh the upgrade.  
* **Lu:** rebuilt and locked Dec 3 (Jordan) at 186 cm, slender. His face was re-solved in Creator from Lu\_Head\_bald\_clean\_lite (Import \> From Custom Mesh \> Head and Body tab with no body mesh, Matcap on, Auto Solve). Height past 169 cm needs Body Params \> Unlock Body Ranges ticked, or Creator clamps it. He has red irises (Eyes \> Iris Global Tint C41E1E, Global Saturation 1.0), a Joints Only rig, 2K texture sources, and assembly at Medium. Jordan picked his hair in Creator. Creator's lightest skin tone is still peach, so the bone-white is a post-bake setting (Basecolor Global Saturation \-0.45, Value 1.10 on all four baked skin MIs). Assembly resets that, the MI\_Shirt\_04\_Lu shirt material and the hand-bone weights (wrist spikes at Medium), so run lu\_post\_assembly\_fix.py (Jordan's Downloads/megavan\_gabecoat180) after every reassembly. Still to do: pointed ears and the jaw and throat implant (both deferred by Jordan), and the brow scar (later, as a skin decal).  
* **Brannock:** short pulled-back grey hair, grey long full moustache and stubble. The braided beard needs a custom groom, and dwarf features still want pushing in the Creator sculpt. A proper Blender body may no longer be needed now the body shape carries the height.  
* **Declan:** bald, so few grooms to carry (unverified); thin silver hair and grey stubble go on as grooms later.  
* **Goblin guards:** Pac Crown security, lowest tier, built from the Fab MetaGoblin at 137 cm (Jordan, Dec 4). Not cast, so not in the height table. Uniform locked Dec 4; step 1 (shirt, cargo pants, boots) built Dec 4\. Full entry under Goblin guards at the end of this doc.  
* Everyone's base outfit was the only built-in one (white tee and shorts) until the garment pass.
