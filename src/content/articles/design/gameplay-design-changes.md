---
title: "Gameplay design: Changes"
type: "gdd"
canon: "Canon"
summary: "Nov 23: drafted.    Nov 25: sections 9 and 10 added (combat, abilities, security, weapons decisions).    Nov 25 (late): build order revised to put the framework decision and a player foundation first and to add swap and..."
tags: ["design"]
fields: {"doc": "GDD", "area": "Docks vertical slice", "part_of": "[[Gameplay design]]", "order": 1200, "updated": "2026-12-21"}
related: ["Gameplay design"]
source: "Moved from Google Docs on Dec 21, 2026 (Jordan: the Codex holds everything, GDD and TDD included)"
source_url: "https://docs.google.com/document/d/1poKQtM5Qkt5ZK4iVD_wVQqBM37GaspOzEFKaT_vdyYs/edit"
---
* Nov 23: drafted.  
* Nov 25: sections 9 and 10 added (combat, abilities, security, weapons decisions).  
* Nov 25 (late): build order revised to put the framework decision and a player foundation first and to add swap and crew commands; supersedes the same day's order that started with weapons. Framework line changed from "GAS with Lyra as reference" to Blueprint plus one small C++ module, with the approach held in the TDD satellite.  
* Nov 26: section 11 added (shooting feel decisions from the first playable prototype). Later the same day: cover, hit reactions and controller support added to it; then pinned down, Lu's hack targets and the first crew pass. Evening: command wheel, downed and revive, the you-died restart and the sentry test.  
* Nov 26 (prologue lock): section 6 mission run rewritten to the locked prologue flow; Ray now joins at the secondary gate; the container holds dragon-marked injectors, not a refiner.  
* Nov 26 (late): section 12 added (Overclock, the free command wheel, no friendly fire, revive under fire with a 15-second bleed-out, crew AI after a swap, pinned-down direction). Build order in section 9 revised to match what exists.  
* Nov 27: brought in line with the Nov 26 pawn split. Build order in section 9 and the technical shape in section 7 updated; the downed-while-active question in section 8 marked answered. No design decisions changed.  
* Nov 30: section 14 added (Tony’s build from Nov 28 to 30: interaction, crew use of objects, doors, holster and draw, locks, hacking and security terminals). No design decisions changed; crew-ordered hacking and terminals are flagged for Jordan.  
* Dec 1: Overclock / Focus Mode cut (Tony and Jordan). R3 stays camera shoulder swap. Struck through in sections 9 and 12 and the build order, with a CUT note; nothing was built for it.  
* Dec 1 (later): section 15 added with Tony's missions, enemies and combat design and Jordan's eleven answers. Section 4 updated: crew can be ordered to do takedowns and hacks. GASP speeds signed off by Jordan; the sprint limit is still open.  
* Dec 18: section 16 added, the docks route for the Jan 1 build (Jordan approved the 13 route survey recommendations).  
*   
* 13\. Meeting with Tony (Nov 28\)  
*   
* From Jordan's 2 h 11 min meeting with Tony on Nov 28\. Jordan confirmed four items as decisions; everything else is a proposal until he says otherwise. The recording has no speaker labels, so who proposed what is inferred. Full summary: the doc "Meeting with Tony, Nov 28 2026: summary, decisions, action items".  
*   
* Decided (Jordan, Nov 28).  
* Grounded locomotion: walk-first, full stick a sustainable jog, sprint limited. This supersedes the run feel in section 11 and the old walk 250 and sprint 600\. Where the build stands (Tony's dv.commit.11, Nov 28 evening): walk 170/150/135, jog 340/265/230 and sprint 550 cm/s, the same for every character; below 0.7 stick walks, full stick jogs, L-Alt toggles walk. Sprint is not yet limited. The numbers are Tony's and Jordan has not signed them off. Speed caps go in the crew's override of UpdateMovement\_PreCMC, because GASP rewrites MaxWalkSpeed every frame.  
* No free jump: climbing and vaulting happen on a context button, only on hand-tagged objects. This supersedes Cross jump in section 11\. Where the build stands (dv.commit.11): IA\_Jump no longer exists. It was renamed IA\_Interact\_Traverse (Space and pad A). At a wall it climbs or vaults; with nothing in range it fires an empty Interact hook; there is no hop in the open. One edge case is left: beside a thin 2 to 2.2 m wall, where GASP only has in-air catch clips, the character does a small hop and retries the traversal. Whether that hop is acceptable is Jordan's call. Still to confirm: GASP finds ledges on actors set up with ledge splines, and the docks and pier levels have no such markup yet.  
* Slower command wheel: slower than the current 0.2x and never a full pause. It stays free. Not done: Tony's build still runs the wheel at 0.2x.  
* Fixed outfits: no customisation.  
*   
* Open. R3: Tony's build maps the shoulder swap to R3 and V, while the controller schematic reserves R3 for Overclock. Jordan marked it open; nothing was changed. Decided Dec 1 (Tony and Jordan): Overclock is cut and R3 stays shoulder swap.  
*   
* Proposed, not confirmed. Single-player of about 8 hours; reused environments, with the megacorp tower always on the skyline; crew embodiment and swap stay; pinned down forces a swap; headshots count (Tony's build makes a rifle headshot a one-shot kill); an optional crew boost in the style of Army of Two to reach high places; prologue changes (see the Prologue Story doc); no GASP in the Slayer project.  
*   
* Tony's GASP build, from GASP\_INTEGRATION.md and not verified in play: cover moved from Q to C (Triangle kept), L-Alt toggles walk, shoulder swap on R3 and V, jump replaced by climb, vault and interact, ragdoll down and get-up replace the paused death clip, and several weapon numbers changed.  
*   
* 14\. Tony’s build since the meeting (Nov 28 to 30\)  
* What Tony built on the Diversion branch interaction-smart-objects after section 13 (dv.commit.12 to dv.commit.21). None of it is merged into main yet. Nothing here is a design decision until Jordan confirms it; the items that touch the design are flagged. Full detail: GASP\_INTEGRATION.md sections 11 to 13\.  
* Interact: Space or pad A uses the object in front of you. A small marker shows on interactables within 7.5 m and a prompt within 3 m. Interactables are smart objects, so the player and the crew use the same objects. The first two are a bench to sit on and a sliding door with a press panel.  
* Crew use objects: a wheel MOVE TO aimed at a bench sends that crew member to sit for 15 to 30 s; after that they wander a few metres or catch up if Gabe is more than 15 m away. HOLD keeps them seated until the next order. Any new order, or swapping into them, stands them up.  
* Doors: the player walks to the panel, turns to face it and presses; the door slides open, and a second press closes it. Following crew open a closed door on their path, and the door does not wait open for them. A crew order aimed at an unlocked door does nothing yet. The press animation is a placeholder until it is animated.  
* Holster and draw: guns are hidden out of combat. Aim or fire quick-draws (a shot from holstered goes off at 0.25 s with the arms up); the weapon keys (1, 2 and 3 or the D-pad) holster the gun in hand or slow-draw that weapon with an animation; the gun goes away after 20 s without use. Crew mirror the player after a random 0 to 2 s. Using a smart object holsters the gun. Scripts can force a draw or holster, or keep a character unarmed. Open for Jordan: visible holsters (the gun just disappears for now).  
* Locked doors: a door can start locked, or a script or event can lock and unlock it. Locking and hacking are separate: a locked door is hackable only if it is set to be, and that can change during play, so keycards, quest steps and lockdowns work without any hacking.  
* Hacking: Lu has the Hacker skill, and other characters can learn it. As Lu, press at a locked door or terminal: she loops the panel press and a progress bar over her head fills in 4 s. Taking damage, going down, moving away or swapping cancels it. A hacked door unlocks but stays closed until someone opens it. Without the skill the prompt just says Locked; pressing plays the press and a buzz, and the door stays shut. This replaces the “Locked: Lu can hack this” prompt idea from section 4\.  
* Ordering the crew to hack: aim the wheel’s MOVE TO at a lock and the line shows green HACK if that member can hack it, red LOCKED if not. Green sends them to line up on the panel exactly as the player does and hack while you cover. Red is refused: they stay put and say “I can’t hack this”. Decided Dec 1 (Jordan): crew-ordered hacking is allowed, and section 4 is updated.  
* Security terminals (new, not in any design doc yet): a terminal unlocks a specific list of doors. Nothing is linked by default and there is no “all doors”. Hacking it unlocks every door on its list, and they stay closed. Level designers link doors by picking them or by drawing a box around a room and filling the list from it, and a Show Links button draws the links for 15 s.  
* Placeholders: the 4 s hack time, the progress bar, the locked buzz, the press animation and the terminal mesh (a cube). There are no hack sounds or VO yet.  
* Still open for Jordan: whether terminals belong in the design; visible holsters; all the numbers above. (Crew-ordered hacking: allowed, Dec 1.)  
* 15\. Missions, enemies and combat (Tony's design, Jordan's answers, Dec 1\)  
* Tony's design "MEGAVAN: missions, enemies and combat" covers how missions, enemy AI, combat, takedowns and guard communication fit together. Jordan accepted all of it on Dec 1\. In short: a thin mission framework (a map-wide level chart that starts scene charts, a shared facts store and population sets, all State Tree based) sits above character AI that runs itself. Every character belongs to a group with attitudes to every other group; stimuli (gunshots, bodies, drawn weapons, shouts) drive reactions by character type; guards use the Idle, Suspect and Alert tiers in section 9\. Guards and crew share one State Tree brain. Guards escalate by call-out, radio (a guard taken down mid-call never reports) and alarm points, and a security director holds the site alert and a response clock. One health bar: the final hit decides dead or unconscious. Takedowns are synced two-person moves with a lethal or non-lethal choice. Build order: thin framework first, then guards and combat as its first scenes, then takedowns.  
* Decisions (Jordan, Dec 1):  
* The mission framework is a C++ plugin, built and proven in its own project before it goes into MEGAVAN.  
* Knocked-out guards wake only when another guard finds them. Finding an unconscious guard raises suspicion; finding a dead one raises the full alarm and starts the response clock.  
* Killing costs something in four ways: a shorter response clock and tougher reinforcements, crew who object, story consequences through facts, and a mission rating.  
* Crew can be ordered to do a takedown on an unaware guard from the wheel (Target), and to hack (section 14). This updates section 4\.  
* The lethal or non-lethal choice is tap versus hold on the takedown button.  
* Guards can spot the crew members the player isn't controlling, so Hold and Move To matter during stealth.  
* Takedowns work from behind on an unaware target, or as a finisher on a staggered, low-health enemy within reach. Never from the front on a Suspect or Alert guard.  
* The docks slice has bystanders: unarmed orc dock workers who flee to a guard or alarm point and report.  
* Reinforcements really arrive when the response clock runs out.  
* A searchlight catch raises suspicion first. Nearby guards go Suspect, and it escalates to the site alarm through the security director if the crew stays lit or is confirmed. This answers the spotlight question in section 8\.  
* MEGAVAN stays on Unreal 5.9 for the slice. A move to Unreal 6 is a later decision.  
* Knock-on: with wake-on-found, a found body is the main way an alarm starts, so body carry and hide (a later system in Tony's design) gains value.
