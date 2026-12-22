---
title: "C++ setup for collaborators"
type: "tdd"
canon: "Canon"
summary: "Written Nov 25, 2026. On that day the MEGAVAN project went from Blueprint-only to a code project. It now has one small C++ module, MEGAVAN, holding one class: MegavanVitalsSet, which stores health and the Focus meter..."
tags: ["technical"]
fields: {"doc": "TDD", "area": "Studio", "order": 16, "updated": "2026-12-21"}
source: "Moved from Google Docs on Dec 21, 2026 (Jordan: the Codex holds everything, GDD and TDD included)"
source_url: "https://docs.google.com/document/d/17ovjWa-lUJoUs9BB2KrVLK42N4BL-aCxVtakbSi4MuM/edit"
aliases: ["Megavan: C++ setup for collaborators"]
---
*Moved here from the Google Doc [Megavan: C++ setup for collaborators](https://docs.google.com/document/d/17ovjWa-lUJoUs9BB2KrVLK42N4BL-aCxVtakbSi4MuM/edit) on Dec 21, 2026. This page is the master now; the Doc is frozen history.*

Written Nov 25, 2026\. On that day the MEGAVAN project went from Blueprint-only to a code project. It now has one small C++ module, MEGAVAN, holding one class: MegavanVitalsSet, which stores health and the Focus meter for the Gameplay Ability System. Everything else is still Blueprint. You do not need to write or read any C++. You do need Visual Studio installed so Unreal can build that one module on your machine.

## What to do before you next open the project
1. Install Visual Studio Community 2026\. It is the free edition.  
2. In the Visual Studio Installer, on the Workloads tab, tick these three: Game development with C++, Desktop development with C++, and .NET desktop development. This is the list on Epic's Visual Studio setup page.  
3. If Visual Studio is already installed, open the Visual Studio Installer, click Modify, and check that all three are ticked.  
4. Close the Unreal editor, then pull the latest in Diversion.  
5. Open MEGAVAN.uproject. Unreal says the MEGAVAN module is missing or built with a different engine version and asks whether to rebuild it. Answer Yes. It took about 30 seconds on Jordan's machine.

When Visual Studio opens for the first time it asks you to pick development settings. Choose Visual C++. That screen only sets the window layout and shortcuts.

## What changes day to day
* Compiled files are not in the repo. Binaries, Intermediate, .vs and the .sln files are ignored and get rebuilt on each machine.  
* If someone changes the C++ later, you get the same rebuild prompt after pulling. Answer Yes again.  
* The module cannot be built while the editor is open. If a build is needed, close the editor first.  
* Your level and art work is not affected. The conversion did not touch any map, mesh, material or texture.

## What was added to the repo
* Source/ holds the C++ code.  
* MEGAVAN.uproject now lists the MEGAVAN module and the Gameplay Abilities plugin.  
* .vsconfig tells Visual Studio which components the project wants.  
* Config/DefaultGameplayTags.ini holds the first gameplay tags.  
* Content/Megavan/Gameplay/Framework holds the starting-values table, two test effects, a test ability and a target dummy.  
* BP\_Megavan\_Gabe\_Player\_ChildActor gained an Ability System Component.

## If the project will not open
* The rebuild fails or the prompt says the module could not be compiled: Visual Studio is missing, or one of the three workloads is not ticked. Fix that in the Visual Studio Installer and open the project again.  
* It still fails: message Jordan with the text of the error. The build writes a log at C:\\Users\\\[your name\]\\AppData\\Local\\UnrealBuildTool\\Log.txt.  
* Do not delete Source or edit MEGAVAN.uproject to get around it. That removes the gameplay framework for everyone on the next commit.

## Where the detail lives
Why the project has C++ and the step-by-step recipe used to add it are in Megavan TDD: Gameplay Systems, sections 2 and 6, in this folder.
