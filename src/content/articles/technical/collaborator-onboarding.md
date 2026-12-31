---
title: "Collaborator onboarding"
type: "tdd"
canon: "Canon"
summary: "For anyone joining the MEGAVAN Unreal project. It covers getting set up, how we share the project through Diversion, the working rules that keep the repo small, and where the Pier level stands. Written Nov 25, 2026. No..."
tags: ["technical"]
fields: {"doc": "TDD", "area": "Studio", "order": 15, "updated": "2026-12-21"}
source: "Moved from Google Docs on Dec 21, 2026 (Jordan: the Codex holds everything, GDD and TDD included)"
source_url: "https://docs.google.com/document/d/14jjcFdv2fdosh-rBQ90R-WR5dEVm7c8VGM591n_yXCw/edit"
aliases: ["Megavan: Collaborator Onboarding"]
---
*Moved here from the Google Doc [Megavan: Collaborator Onboarding](https://docs.google.com/document/d/14jjcFdv2fdosh-rBQ90R-WR5dEVm7c8VGM591n_yXCw/edit) on Dec 21, 2026. This page is the master now; the Doc is frozen history.*

For anyone joining the MEGAVAN Unreal project. It covers getting set up, how we share the project through Diversion, the working rules that keep the repo small, and where the Pier level stands. Written Nov 25, 2026\. No level belongs to anyone: everyone can change any level without asking. Tell Tony when you touch systems he built.

## 1\. The one rule
Only things a person made, and the engine can't regenerate, go in the repo. Everything else stays out. The project was 38.7 GB in Diversion on Dec 7 (Megavan TDD, section 7), and we want to keep it from growing faster than the game does.  
Lean matters more here than on a normal Git repo because Diversion keeps every version of every file forever (unless an admin sets a prune policy), and storage counts that whole history. A 4 GB folder committed once and deleted later still costs 4 GB. So the cheap moment to be picky is before the commit, not after.

## 2\. Setup
1. Diversion account. Accept the invite Jordan sent. You need your own account, and Jordan (the org owner) is billed.  
2. Unreal Engine 5.9. Same version as ours, or the project may not open cleanly.  
3. Diversion plugin. Get it from Fab or the Epic Launcher with "Install to Engine".  
4. Visual Studio Community 2026, the free edition. In the Visual Studio Installer, on the Workloads tab, tick three: Game development with C++, Desktop development with C++, and .NET desktop development. This is the list on Epic's Visual Studio setup page. Section 3 explains why you need it.  
5. Disk space. Allow about 20 GB free for the project. Your first download is the whole project. Visual Studio needs its own space on top of that.  
6. Clone the repo from the Diversion desktop app into a folder like C:\\Unreal Projects\\MEGAVAN\_5.9, then open MEGAVAN.uproject.  
7. Unreal says the MEGAVAN module is missing or built with a different engine version and asks whether to rebuild it. Answer Yes. It took about 30 seconds on Jordan's machine.  
8. Unreal then rebuilds the generated folders, and the first shader and DDC pass takes a while. That's normal and none of it goes back into the repo.

When Visual Studio opens for the first time it asks you to pick development settings. Choose Visual C++. That screen only sets the window layout and shortcuts.  
The ignore rules live in .gitignore at the project root. Diversion reads it the same way as its own .dvignore. Don't edit it without telling Jordan, since a wrong rule can quietly upload gigabytes.

## 3\. The project has a little C++
On Nov 25 the project went from Blueprint-only to a code project. It has one small C++ module, MEGAVAN, holding one class: MegavanVitalsSet, which stores health and the Focus meter for the Gameplay Ability System. Everything else is still Blueprint. You do not need to write or read any C++. You need Visual Studio only so Unreal can build that module on your machine.

* Compiled files are not in the repo. Binaries, Intermediate, .vs and the .sln files are ignored and get rebuilt on each machine.  
* If someone changes the C++ later, you get the rebuild prompt again after pulling. Answer Yes.  
* The module cannot be built while the editor is open. If a build is needed, close the editor first.  
* Do not delete the Source folder or edit MEGAVAN.uproject to get around a build problem. That removes the gameplay framework for everyone on the next commit.

Why the project has C++, and the recipe used to add it, are in Megavan TDD: Gameplay Systems, sections 2 and 6, in this folder.

## 4\. What goes in the repo
**Goes in**

* Content/ (maps, Blueprints, materials, meshes, textures, character assets)  
* Content/\_\_ExternalActors\_\_/ and \_\_ExternalObjects\_\_/ (World Partition data; maps break without them)  
* Config/, Source/, MEGAVAN.uproject, .vsconfig, and Plugins/ source  
* Fab and Megascans content that a shared map actually uses

**Stays out**

* Binaries/, Intermediate/, Saved/, DerivedDataCache/ (Unreal rebuilds these)  
* Content/Developers/, Content/Collections/ (per-person editor state)  
* IDE and OS files: .vs/, \*.sln, Thumbs.db, .DS\_Store  
* Raw and reference art: /RawContent/, /Reference/, /Concepts/, \*.psd  
* Old garment files (\*.zls), logs, temp and backup files  
* The old .git/ folder, if you ever have one next to the project

If something big isn't covered by those rules and isn't a game asset (source video, a Blender working file, a concept paintover), put it in the shared Drive folder, not the repo.

## 5\. Daily workflow
1. Sync before you start. Close the editor, pull the latest in the Diversion app, then open Unreal.  
2. Say which area you're working in. No level belongs to anyone, but Unreal files can't be merged, so two people editing the same map or Blueprint will clobber each other. In the Pier each actor is its own file, so two people can work there on different actors. The Docks are one file, so only one person at a time can change the main level or any one of its sublevels. Either way, agree on which area you're in first: see [[TDD: Two people in one level]].  
3. Respect the lock warnings. On the Indie plan, locks are soft: Diversion warns you that someone else has a file open but doesn't stop you. Message the other person before overriding it.  
4. Commit small and often, with a message that says what changed ("Pier: moved cantina bar interior").  
5. Close the editor before big file operations (renaming or moving large folders, bulk deletes) and let the sync settle before you reopen it.

Before you commit, glance at the pending change list. If it shows hundreds of files you didn't touch, or a folder you don't recognise, stop and check.

## 6\. Fab and Megascans packs
A map stores references to asset paths, not the assets themselves. If a shared map uses something from a pack, that asset has to be in the repo at the same path, or everyone else sees a broken map.

* Keep pack content under /Game/Fab.  
* Add a pack, use it, then trim. Remove pack assets nothing uses before you commit.  
* Anything a shared map uses gets committed, even though it came from a pack.  
* Check the license before putting a purchased pack in a shared repo.  
* We deleted Scene\_Saloon (about 4 GB) when we dropped the old bar. A good example of what to prune once a pack stops being used.

## 7\. Deleting or moving assets safely
Do it inside the editor, never in Windows Explorer. If you move or delete a Fab folder outside Unreal, the maps still point at the old paths, and the editor can then save that broken state.

1. Check references first (Reference Viewer, or ask Claude to run a reference check). Look at maps, Blueprints and external actors.  
2. Delete the references before the asset. Remove the actors from the level, save it, then delete the asset.  
3. Have a different level open while you delete a big folder.  
4. Expect the editor to freeze for several minutes when deleting a few GB. Let it finish.  
5. Reopen your levels afterwards and check for missing meshes or materials before committing.

## 8\. Characters (MetaHumans)
A MetaHuman has two parts: the editable MHC\_\[Name\] source in /Game/Characters (about 145 MB each) and the assembled BP\_MHC\_\[Name\] output you place in levels. Placed characters don't need the source.

* Bald builds are the ones we use. Every head was rebuilt from a bald reference, with hair and beards re-added as grooms. Place the \_Bald builds.  
* Keep new editable sources out of the repo. Commit only the assembled output. We already moved the PAC guard and original-character sources out for this reason.  
* The PAC guards live in /Game/Characters/Unpacked/MHC\_PAC\_Guard\_01 to \_10 and are placed in the Docks. Longer-term plan: one soldier base with outfit, helmet and material variants instead of ten assembled characters.  
* Don't delete the original MHC\_Gabriel or the original Brannock, Declan, Lu, Ray\_Drake and Wren assembled folders without a reference check. Animation assets and the shared face skeleton still reference their meshes.

## 9\. The Pier level
This section is the Nov 25 handoff and is out of date: since Dec 5 the level has been rebuilt as the Victoria Inner Harbour, and its current state is in Megavan TDD: Environment, section 6\. The level is /Game/Megavan/Levels/LVL\_MV\_Prologue\_Pier (it used to be Lvl\_Megavan\_Test, and older notes still use that name). Project settings still open on Lvl\_ThirdPerson, so load the Pier yourself after the editor starts.  
**What is there**

* The cantina bar from the Fab pack Space\_cantina is the new Flying Otter: 866 actors in the folder Cantina\_Bar, plus 35 GroupActors with no folder. The door faces south toward the pier. It has two bars, 36 stools, 14 chairs and 4 round tables.  
* The pier extension is in the folder Pier\_Extension, with its fence in Pier\_Fence as PierExt\_Fence\_\*. The north fence sits about 3 m behind the bar.  
* The cast is in the folder Cantina\_Bar\_Cast: the orc bartender behind the east bar, the second orc behind the west bar, Lu and Declan at the west table, Wren and Brannock at the east tables, and Gabe with the PlayerStart just inside the door.  
* A station backdrop sits in the staging area as a Level Instance called Staging\_Station\_Backdrop, with four lights above it.

**Open items**

* The old Otter (the bar on stilts, in the folders Bar\_Blockout\*, Bar\_Entrance\_Stairs, Bar\_Lighting\_\* and FlyingOtterSign) is retired but still in the level, off the west side of the extension. Some of it was already removed during the repo trim. Delete or hide the rest when ready. The boardwalk (Bar\_Boardwalk\*) and the east-extension pilings stay.  
* The human NPC\_Ray is still parked outside the bar. Jordan wanted two Rays in total, and the two orcs are the bartenders.  
* Jordan wants the new Otter modified (sign and interior). Nothing has been done yet.  
* The bar and cast placements were set by script and not checked by eye. One bartender may overlap a counter.

## 10\. Before you commit
* The pending change list looks like what I actually changed.  
* No big new folder I don't recognise.  
* Pack assets nothing uses are trimmed.  
* No editable MetaHuman MHC\_ sources, raw art, or source video in the list.  
* My levels open with no missing meshes or materials.  
* The commit message says what changed.

## 11\. When something breaks
* The project won't open, or the module rebuild fails: Visual Studio is missing, or one of the three workloads is not ticked. Fix that in the Visual Studio Installer and open the project again. If it still fails, send Jordan the error text. The build writes a log at C:\\Users\\\[your name\]\\AppData\\Local\\UnrealBuildTool\\Log.txt.  
* A map opens with missing meshes: someone moved or deleted assets outside the editor, or a pack asset wasn't committed. Sync, then check the Reference Viewer. If it's still broken, tell whoever last touched it.  
* The sync is slow or huge: check the pending list for an unexpected folder. A rule missing from .gitignore is the usual cause.  
* A file you edited shows a lock warning: someone else has it open. Message them first.  
* Unsure about anything: ask Jordan before committing. Undoing a big commit is possible but expensive, since history keeps everything.
