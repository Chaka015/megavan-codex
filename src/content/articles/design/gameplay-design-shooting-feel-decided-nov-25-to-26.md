---
title: "Gameplay design: Shooting feel (decided Nov 25 to 26)"
type: "gdd"
canon: "Canon"
summary: "Jordan's calls while playing the prototype."
tags: ["design"]
decisions: [{"date": "2026-12-27", "text": "Fully zoomed in, a shot always hits what the player aims at. Full focus takes about one second. Replaces the two seconds of November.", "quote": "I want to make sure that when somebody's fully zoomed in, like they're 100% going to hit their target right now. / I think a second to focus works well."}]
fields: {"doc": "GDD", "area": "Docks vertical slice", "part_of": "[[Gameplay design]]", "order": 1000, "updated": "2026-12-27"}
related: ["Gameplay design"]
source: "Moved from Google Docs on Dec 21, 2026 (Jordan: the Codex holds everything, GDD and TDD included)"
source_url: "https://docs.google.com/document/d/1poKQtM5Qkt5ZK4iVD_wVQqBM37GaspOzEFKaT_vdyYs/edit"
---
Jordan's calls while playing the prototype.

* **Damage:** shots do 20 to a limb, 50 to the torso and 100 to the head. Guards have 100 health. A dead target falls to the ground and lies there.  
* **Camera:** close on Gabe. From the knees up when walking, below the feet when running, with a soft zoom between the two. He sits left of centre so the aim point is clear. Aiming pushes in over the shoulder.  
* **Aim and fire:** right click aims; left click fires. Without aiming the gun is at his side. A shot from the hip snaps the gun up. The gun has to visibly point where the reticle is.  
* **Reticle:** a red ring with ticks and a centre dot in the style of his reference. White off target, red on a live target.  
* **Accuracy:** loose when the aim first comes up, sharpening to full focus in about one second. **At full focus a shot always goes exactly where the player aims** (Jordan, Dec 27; replaces November's two seconds). Before that, shots can still stray. Moving loosens it again.  
* **How full focus works (Draft, in the docks test level since Dec 27, Jordan hasn't tried it yet):** the same for every gun and for whoever is played. The view closes in with the aim, and is all the way in only when the next shot is exact. It stays focused while firing: the ring kicks open and shuts again before the gun can fire next. The shotgun keeps a small pattern. A sure hit isn't always a kill: a chest shot still takes 50 of 100. At the closest view the frame cuts off the top of Gabe's head.  
* **Ammo:** 12 rounds a clip. A counter in bold text floats below and to the right of the gun, off the elbow, reading 12/12 down to 0/12. Reloading takes an animation before the next 12\. R reloads. Spare clips are unlimited for now. An empty gun clicks.  
* **Fire rate:** 0.3 seconds between pistol shots.  
* **Dive:** left control dives in the direction being pushed, or forward when standing. No shooting during it. No invulnerability yet. He wants a dive, roll and get-up; the roll is in (about 3.5 m), the dive and a separate get-up are not.  
* **Run:** left shift.  
* **Controller:** PS5 layout is left stick move, right stick look, L2 aim, R2 fire, Square reload, Circle dive, L3 sprint, Cross jump.  
* **Weapons:** pistol (an M1911), plus a rifle and a shotgun as stand-ins. 1, 2 and 3 switch between them (D-pad left, up and right). The rifle fires while the trigger is held; the shotgun fires eight pellets. The rifle and shotgun numbers are first guesses for Jordan to change. Weapons should move and react.  
* **Sound:** temporary sounds for now. Wwise in a couple of weeks when there is more game.  
* Cover: a snap-to-cover button. He snaps to the cover and crouches if it is half height. Built ourselves. Q, or Triangle on the pad; the button is a placeholder.  
* Hit reactions: guards flinch at the part of the body that was hit.  
* Controller support: any controller has to work for now; DualSense-specific support can wait. A controller is shown on screen at the bottom left with a debug list of buttons above it. Weapons stay on the D-pad for now. A controller schematic plan is wanted eventually and will grow as buttons and features are added.  
* Pinned down (Nov 26): there are times when enemies pin a character so effectively that they cannot attack at all and need support from a companion. The demo features this: Gabe is pinned and cannot return fire, and the player moves to Wren to sharpshoot. This supersedes the section 10 line that ruled out being pinned in cover.  
* Lu's hacks to prove in the demo (Nov 26): a soldier standing beside an explosive device with electronics, which Lu hacks to make it explode (Jordan paused mid-thought here; more to come); a gate panel, so the gate opens; a camera, so it no longer sees and its detection goes down; a spotlight, so it turns off. Noted now, built with the abilities at step 10 of the build order unless pulled forward.  
* Minigames: Jordan has ideas for how they work; tackle them when the build reaches them.  
* Crew, first pass (Nov 26): Wren and Lu are in the level, clothed, and playable by swapping. Companions follow and hold, and shoot at whatever the player is shooting. More complex companion AI comes later. Placeholder inputs: swap is Tab or R1.  
* Command wheel (Nov 26): holding E (L1 on the pad) brings up the commands. Commands go to one character at a time: left is Wren, right is Lu. Time slows while it is open and never fully pauses; Jordan wants barking orders to be a strong part of the strategy, with quick reactions and the player under pressure. First commands: Move To (where the reticle points), Hold and Follow.  
* Downed and revive (Nov 26): reviving is always the player's job. If the character you are playing goes down you become one of your companions and can use them to revive whoever is down. Hold F (D-pad Down on the pad) next to them for three seconds; they come back at half health. The second time a character goes down they are out for the mission.  
* All three down (Nov 26): big red text, YOU DIED, for two seconds, then you restart at the last gate you reached (Dec 24; replaces restarting from the starting point). See [[Gameplay design: In-game screens (Dec 24)]].  
* Sentry test (Nov 26): one stationary guard in the test area fires down a narrow lane marked in red on the ground, so the danger area is exact. Crouching behind the low block in the lane is safe; standing up is not. This is the first piece of the pinned-down moment.  
* PS5 controller (Nov 26): runs through Steam Input for now. The editor has to be opened from Steam for the pad to work.
