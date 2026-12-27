---
title: "Gameplay systems: Shooting prototype: how it is built (Nov 25 to 26)"
type: "tdd"
canon: "Canon"
summary: "Shape. The ability is the gate and the pawn does the work. GAMegavanShoot only commits and ends (it is the tag gate; fire rate is on the pawn); it is granted once at BeginPlay and fired with Try Activate Ability by..."
tags: ["technical"]
fields: {"doc": "TDD", "area": "Gameplay code and Blueprints", "part_of": "[[Gameplay systems]]", "order": 700, "updated": "2026-12-21"}
related: ["Gameplay systems"]
source: "Moved from Google Docs on Dec 21, 2026 (Jordan: the Codex holds everything, GDD and TDD included)"
source_url: "https://docs.google.com/document/d/1P0MS0CSFxvjVcw5yVJ_F79ME9T7jk5Gga3rTIaAZbnI/edit"
---
**Measured in Unreal, Dec 27:** the pistol's settled aim is 0.4 degrees (half angle), reached after 1.0 s of standing still, not 2 s. It tightens 3.6 degrees a second, or 5.4 between 0.15 and 0.9 s after a shot. The rifle adds 0.3 and the shotgun 3.0. The view stays at 90 degrees while aiming. The numbers are in `UpdateWeapon` and `FireShot` of `BPC_Megavan_Weapon`. See [[Demo plan: Docks size and pacing (Dec 26)]].

**Shape.** The ability is the gate and the pawn does the work. GA\_Megavan\_Shoot only commits and ends (it is the tag gate; fire rate is on the pawn); it is granted once at BeginPlay and fired with Try Activate Ability by Class. If that returns true, BP\_Megavan\_Gabe\_Player\_ChildActor runs its FireShot event. This keeps the shot logic in an ordinary Blueprint and avoids the ability referencing the pawn.  
**Pieces, all in /Game/Megavan unless noted.**

* Characters/Blueprints/BP\_Megavan\_Gabe\_Player\_ChildActor: input events (IA\_Fire, IA\_Aim, IA\_Reload, IA\_Dive, IA\_Sprint), FireShot, StartReload, Dive, and a Tick that runs the camera distance, accuracy cone, reload timer, hip-shot window, animation feed, ammo text and the debug reticle. Variables: Ammo, ClipSize, Spread, ReloadEndTime, HipSnapEndTime, DiveEndTime. Components added: Pistol (Rigged\_M1911 on the HandGrip\_R socket) and AmmoWidget (screen-space widget on lowerarm\_r).  
* Characters/Animation/ABP\_Megavan\_Gabe: a copy of the template ABP\_Unarmed. Legs keep the template locomotion. From spine\_01 up, a Layered Blend per Bone (weight AimAlpha) brings in the pistol branch: Blend Poses by Bool on Reloading between MM\_Pistol\_Reload and the pistol idle with AO\_Pistol, then Apply Mesh Space Additive fed by an Arms slot for the fire recoil montage. Root motion mode is Root Motion from Montages Only, so the roll's distance comes from its animation.  
* Gameplay/Framework/BPFL\_Megavan\_Combat: ApplyWeaponHit (hit zone and damage), IsLiveTarget (reticle colour), SpawnShotEffects (muzzle flash, tracer, shell, impact), DrawShotTracer (old debug tracer, unused).  
* Gameplay/Framework/BPC\_Megavan\_Damageable: on any actor with an Ability System Component. Turns on hit collision for a character body, watches Health, and at 0 adds State.Dead and ragdolls a skeletal character or tips a prop over.  
* Gameplay/Framework/GE\_Megavan\_WeaponDamage (amount set by the caller through tag Data.Damage) and GE\_Megavan\_FireCooldown (0.3 s, grants Cooldown.Weapon.Fire).  
* UI/WBP\_Megavan\_AmmoCounter: one bold TextBlock.  
* /Game/Input/Actions: IA\_Fire, IA\_Aim, IA\_Reload, IA\_Dive, mapped in IMC\_Default.  
* /Game/M1911 (Fab, free): the pistol. Muzzle and ShellEject sockets added on the Gun bone.  
* Copied from Epic's Lyra sample at Lyra's own paths: /Game/Weapons, /Game/Characters/Heroes, /Game/Audio, /Game/Effects. The list is in Saved/LyraCopy\_manifest.json.

**Numbers in use.** Hit zones: limb 20, torso 50, head 100\. Guards and dummies 100 health. Clip 12, reload 2.0 s, fire gap 0.3 s. Accuracy cone half-angle: 4.0 degrees from the hip, 2.0 aiming while moving, 0.4 aiming still; tightens at 1.8 degrees a second, widens at 12, each shot adds 1.5 up to 6\. Hip-shot window 0.9 s. Camera arm 170 walking, 300 running, 120 aiming, 70 to the right. Walk 250, sprint 600\. Roll about 3.5 m over 1.05 s. Aim pitch correction: 9 degrees for the pistol, 12 for the rifle and shotgun.  
**Recipes and gotchas proven on 5.9.**

1. Bringing content over from another project without opening it: copy the .uasset files to the same /Game path, scan them into the asset registry, read each one's hard dependencies and copy any that are missing, and repeat until nothing is missing. Blueprints that depend on the other project's C++ will not compile; find them by compiling every copied Blueprint and delete the ones that fail. One such notify (AN\_PlayWeaponMontage) blocked Play until it was removed.  
2. Check what the project already has before importing. The third-person template already carried a pistol and rifle animation set on the project's own skeleton.  
3. Gabe animates on the hidden template mannequin and the MetaHuman body follows it as a leader pose, so mannequin animations need no MetaHuman retarget.  
4. The M1911 rig's Gun bone is scaled by 100\. A socket on it needs its offset divided by 100 and a relative scale of 0.01, or it lands 15 m away.  
5. Lyra's weapon effects are driven by user parameters: Trigger (bool) on the muzzle flash, tracer and shell; MuzzlePosition and the ImpactPositions array on the tracer; ImpactPositions, ImpactNormals, NumberOfHits and StartOffset on the impact. Spawning a system per shot and setting those worked.  
6. A cooldown Gameplay Effect needs a granted tag or the engine warns and ignores it. From Python the tag lives on a TargetTagsGameplayEffectComponent in the effect's GEComponents, and the property is only reachable by its C++ name, InheritableGrantedTagsContainer.  
7. Adding a key to an Input Mapping Context from Python: edit the mappings inside default\_key\_mappings, call modify, save, and check the file's modified time. The older map\_key call changed nothing on disk.  
8. Screenshots for checking work: the high-res screenshot captures Niagara but not debug lines or UI; the console command Shot captures debug lines; Shot showui captures the whole editor window including UI.  
9. An additive fire animation needs an additive identity pose into its slot, then Apply Mesh Space Additive. A plain slot would add the reference pose.

**Not done or still crude.** The reticle is now a HUD widget (section 8). The roll uses the free Dynamic Falling & Rolling pack (/Game/DynamicFalling): eight directional rolls played as a dynamic montage in DefaultSlot, with root motion enabled on the clips and the pack's skeleton listed as compatible on the project's SK\_Mannequin. Not aiming, Gabe turns to the pushed direction and rolls forward; aiming, he keeps facing and the roll is picked by direction. There is no separate dive or get-up clip. Aim alignment (Nov 26): the gun sat 9 to 12 degrees above the camera's line, so the pitch fed to the aim offset is reduced by 9 (pistol) or 12 (rifle, shotgun) degrees, and the M1911 sits at yaw \-94 in the hand; measured error is now within about 2 degrees of pitch and 3 of yaw. Sounds are plain SoundWaves for now; Wwise is planned. The pistol slide cannot move (the rig has no slide bone). Rifle and shotgun were added the same night as stand-ins: Lyra's meshes swapped onto the same component, the template rifle animations for both, and per-weapon numbers chosen by a weapon index on the pawn (clip 12/30/6, fire gap 0.3/0.1/0.9 s, damage scale 1.0/0.6/0.45, pellets 1/1/8, extra cone 0/0.3/3 degrees; the rifle fires while the trigger is held). Fire rate now comes from the pawn's NextFireTime, so GE\_Megavan\_FireCooldown is no longer attached to the ability. A proper per-weapon data asset is still the next step. The rifle and shotgun numbers are first guesses.
