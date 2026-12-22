---
title: "Gameplay systems: Recipe: adding C++ and an attribute set (proven Nov 25)"
type: "tdd"
canon: "Canon"
summary: "This is the route that worked on MEGAVAN5.9 on Nov 25, following Epic's C++ Class Wizard page and the 5.9 Gameplay Attributes and Attribute Sets page. Use it again for the next attribute set."
tags: ["technical"]
fields: {"doc": "TDD", "area": "Gameplay code and Blueprints", "part_of": "[[Gameplay systems]]", "order": 600, "updated": "2026-12-21"}
related: ["Gameplay systems"]
source: "Moved from Google Docs on Dec 21, 2026 (Jordan: the Codex holds everything, GDD and TDD included)"
source_url: "https://docs.google.com/document/d/1P0MS0CSFxvjVcw5yVJ_F79ME9T7jk5Gga3rTIaAZbnI/edit"
---
This is the route that worked on MEGAVAN\_5.9 on Nov 25, following Epic's C++ Class Wizard page and the 5.9 Gameplay Attributes and Attribute Sets page. Use it again for the next attribute set.

1. Commit the project first, and copy MEGAVAN.uproject somewhere safe (we used Saved/PreCpp\_Backup).  
2. Check Visual Studio 2026 has the three workloads Epic lists: Game development with C++, Desktop development with C++ and .NET desktop development.  
3. Make sure the Gameplay Abilities plugin is listed as enabled in MEGAVAN.uproject. On 5.9, enabling it over MCP (PluginToolset.SetPluginEnabled) wrote the file correctly.  
4. In the editor: Tools \> New C++ Class, All Classes, search AttributeSet, Next, name the class, Create Class. This creates the Source folder, the Build.cs and Target.cs files and adds the module to the .uproject. It does not compile: the editor says the module must be recompiled before the class appears.  
5. Edit the header and source. Each attribute is an FGameplayAttributeData UPROPERTY with the four GAMEPLAYATTRIBUTE macros (PROPERTY\_GETTER, VALUE\_GETTER, VALUE\_SETTER, VALUE\_INITTER). Clamp in PostGameplayEffectExecute. Add GameplayAbilities, GameplayTags and GameplayTasks to the module's Build.cs.  
6. Close the editor. The build refuses to run while it is open ("Unable to build while Live Coding is active").  
7. Build with Engine/Build/BatchFiles/Build.bat MEGAVANEditor Win64 Development \-Project=\<path to MEGAVAN.uproject\>, or build MEGAVAN.sln in Visual Studio, or open the project and answer Yes when it offers to rebuild the missing module. The first build took about 30 seconds. The engine uses its own bundled .NET 10, so the machine's .NET version did not matter.  
8. Reopen the project. The class now shows in the attribute set list.  
9. In a character Blueprint, add an Ability System Component. In its Default Starting Data, add the attribute set class and a Data Table of row type AttributeMetaData, with rows named SetName.AttributeName.  
10. Not yet tried here: changing the C++ later. Expect to close the editor and rebuild whenever an attribute is added or removed.

What exists now. Code: Source/MEGAVAN/MegavanVitalsSet (Health, MaxHealth, Focus, MaxFocus; Health and Focus are held between 0 and their max). Assets in /Game/Megavan/Gameplay/Framework: DT\_Megavan\_Vitals (starting values, all 100), GE\_Megavan\_Damage (Health \-25), GE\_Megavan\_FocusCost (Focus \-20), GA\_Megavan\_Test (test ability: costs Focus, applies the damage effect to its owner, blocked by State.Downed and State.Dead) and BP\_Megavan\_TargetDummy (a child of the lock-on pack's BP\_Dummy with an Ability System Component). BP\_Megavan\_Gabe\_Player\_ChildActor has an Ability System Component with the same starting data. Tags added: State.Downed, State.Dead, State.InCover, State.Aiming, State.Focus, Alert.Idle, Alert.Suspect, Alert.Alert, Ability.Test.  
Tested in PIE on the Docks level, Nov 25\. Gabe and a summoned target dummy both start at Health 100 and Focus 100\. Running the test ability on the dummy seven times gave Health 75, 50, 25, 0, 0 and Focus 80, 60, 40, 20, 0; the sixth and seventh activations were refused because Focus could not pay the cost. Extra damage at Health 0 left it at 0\. On Gabe the ability was refused while he carried State.Downed and worked once the tag was removed. The test set the values by script, not through the game's own input, and nothing was checked in a packaged build.
