---
title: "Wwise integration build"
type: "build"
canon: "Canon"
summary: "Wwise 2026.1.5 installed by hand into MEGAVAN_5.9 (Dec 21): how it was done, why the Launcher couldn't, the licence, what changes for Tony, gotchas and what's still open."
aliases: ["Wwise", "Wwise install", "Audio middleware", "Wwise Unreal Integration"]
tags: ["production", "audio", "wwise", "unreal", "tooling"]
fields: {"area": "Audio (whole project)", "level": "None (project plugin)", "status": "Installed and posting events in Play; not committed", "lead": "Audio Lead", "updated": "2026-12-22"}
related: ["Collaborator onboarding", "C++ setup for collaborators"]
source: "Audiokinetic documentation, read Dec 22, 2026; install logs on Jordan's PC"
source_url: "https://www.audiokinetic.com/en/public-library/2026.1.5_9357/?source=UE4&id=releasenotes_2026_1_5.html"
unreal: {"assets": [], "notes": "Plugins/Wwise and Plugins/WwiseSoundEngine (with ThirdParty SDK); Wwise project at MEGAVAN_WwiseProject/MEGAVAN_WwiseProject.wproj in the project root. Install log, backups and SHA256 list in Saved/WwiseInstall/."}
decisions: [{"date": "2026-12-21", "text": "Keep Unreal's own audio on beside Wwise while the project still uses Unreal sounds (7:49 PM PT).", "quote": "oh fair enough. leave it on then."}, {"date": "2026-12-21", "text": "No ReadSpeaker plug-in ($2,000 on Indie): voice is our own, ElevenLabs for temp lines (7:16 PM PT).", "quote": "okay don't want readspeaker then. we'll do it ourselves."}, {"date": "2026-12-21", "text": "Force-install the Wwise 5.8 integration package into the 5.9 project by hand, since the Launcher refuses 5.9 (7:08 PM PT, decision card)."}, {"date": "2026-12-21", "text": "Integrate Wwise into MEGAVAN_5.9 now rather than trial it in a blank project or wait for official 5.9 support (5:30 PM PT, decision card)."}, {"date": "2026-12-21", "text": "Add Wwise to the Unreal project now (5:24 PM PT). Replaces the Nov 26 plan to stay on Unreal placeholder audio until there was more game.", "quote": "now i'm lookig to add wwise to the project."}, {"date": "2026-11-26", "text": "Temp placeholder sounds in Unreal now; move to Wwise once there is more game.", "superseded": true}]
---
## Now
Wwise 2026.1.5 (build 9357) is installed in MEGAVAN_5.9 on Jordan's PC and builds on Unreal 5.9.0 with 0 errors. On Dec 21 (~7:48 PM PT) Jordan's test event Play_test posted in Play with non-zero playing IDs and no Wwise errors in the log. Jordan still has to confirm hearing it. Nothing is committed to Diversion (Jordan's call, with Tony's side sorted first). Licence: Indie (free, production budget under $250K); register the project on Audiokinetic's site before shipping.

## Settings and test assets
- Project Settings > Wwise > Integration Settings, saved in `Config/DefaultGame.ini`: Wwise Project Path is `MEGAVAN_WwiseProject/MEGAVAN_WwiseProject.wproj`, Root Output Path is `../MEGAVAN_WwiseProject/GeneratedSoundBanks`, Init Bank is `/Game/WwiseAudio/InitBank`.
- **Audio Routing is "Both Wwise and Unreal audio" (`Separate`).** The plug-in's default, Wwise only, turns Unreal's audio off at the next editor start.
- The plug-in also re-saved the packaging section of DefaultGame.ini, adding its /Wwise folders to the always-cook list, and left 7 empty platform folders under Config.
- Wwise assets go to `/Game/WwiseAudio` (the plug-in's default): InitBank, Events/Default_Work_Unit/Play_test, and the output devices System and No_Output.
- Test level: `/Game/Megavan/Audio/Wwise_Test/LVL_WwiseTest`, one AkAmbientSound that plays Play_test (a sine tone).

## Still on Unreal audio (move these before going Wwise only)
From a reference check on Dec 21:
- Footsteps and foley from GASP: AC_FoleyEvents on SandboxCharacter_CMC (the crew's parent), BP_Megavan_NPC, BP_AnimNotify_FoleyEvent and the Mover characters.
- Weapons: BPC_Megavan_Weapon, BP_Megavan_Sentry, and the pistol dry fire, equip and reload montages.
- Doors: BP_Megavan_Door (lock buzz) and AM_Megavan_PanelPress (panel click), both placeholders.
- Tony's: MC_Tutorial (wind), Megavan_Staging_Test, LS_Tut_Sequence.
- DefaultLevel (BackgroundMix) and a Universal Lock On demo button.

## Unreal 5.9 support
- Wwise 2026.1.5's Unreal integration is officially supported on Unreal 5.6 to 5.8 and has only **preliminary** 5.9 support (WG-87156): it compiles but isn't thoroughly tested. [Release notes 2026.1.5](https://www.audiokinetic.com/en/public-library/2026.1.5_9357/?source=UE4&id=releasenotes_2026_1_5.html)
- Because of that, the Launcher refuses 5.9 projects. It offers only "Integrate Using Offline Files", and the offline download (2026.1.5.9357.4769, 875 MB) holds packages for Unreal 5.6, 5.7 and 5.8 only. The Launcher then says the integration "cannot be used with the selected Unreal Engine project".
- Expect official 5.9 support in a later patch (5.8 went from preliminary to full one patch later). When it lands, upgrade through the Launcher's normal Integrate or Modify flow.

## How it was installed (by hand, Dec 21)
This isn't a documented Audiokinetic route for a game plug-in; it follows the documented engine-plug-in steps, applied to the project's Plugins folder.
1. Wwise 2026.1.5 installed through the Launcher: Authoring, SDK (C++), Microsoft > Windows. Free plug-ins ticked: Mastering Suite, Impacter, Custom Panner. The SDK landed at `C:\Audiokinetic\Wwise2026.1.5.9357\SDK` (not Program Files).
2. Backups in `Saved/WwiseInstall/backup/` (the .uproject with the Inkpot entry, Config, Target.cs and Build.cs, .dvignore, .gitignore, Binaries/Win64), with a SHA256 list.
3. Extracted `Unreal.5.8.tar.xz` from the offline download (to `C:\Wwise\_extract\Unreal58`). It holds four plug-ins with source and 5.8 binaries: Wwise, WwiseSoundEngine, WwiseNiagara, WwiseMotionOpenXRHelpers. Only **Wwise** and **WwiseSoundEngine** were copied to `Plugins/`, since the other two are optional. Wwise.uplugin depends on WwiseSoundEngine and the engine's GeometryMode.
4. Created `Plugins/WwiseSoundEngine/ThirdParty/` and copied the SDK's `include` and `x64_vc160`, `x64_vc170` and `x64_vc180` into it, per Audiokinetic's [Installation](https://www.audiokinetic.com/en/public-library/2026.1.5_9357/?source=UE4&id=installation.html) page.
5. Both plug-ins are enabled by default, so **MEGAVAN.uproject did not change**.
6. `Build.bat MEGAVANEditor Win64 Development` against UE_5.9: 771 actions, every Wwise module rebuilt from source for 5.9, "Result: Succeeded". The log is `Saved/WwiseInstall/build1.log`. Harmless warnings: the Fab plug-in's ToolsetRegistry dependency, and "VS compiler 14.52 not preferred".
7. Wwise project made with `WwiseConsole create-new-project ... --platform Windows` at `MEGAVAN_WwiseProject/MEGAVAN_WwiseProject.wproj` (project root, outside Content; 34 files). A project made this way needs both paths above set by hand, then an editor restart.

Size: Plugins/Wwise is 4.0 GB and Plugins/WwiseSoundEngine is 5.4 GB (5.1 GB of that is ThirdParty), mostly .lib, .pdb and build output.

## What changes for Tony (open)
- `.dvignore` already ignores `*.lib`, `*.pdb` and `Plugins/*/Intermediate/*`. A commit would carry the plug-in source, DLLs and headers, but **not the SDK's .lib files**. Tony could open the editor with our built DLLs, but a rebuild of the Wwise modules would fail without them.
- Choose before committing: (a) add a `.dvignore` exception for `Plugins/WwiseSoundEngine/ThirdParty/**` (several GB in Diversion; could be trimmed to x64_vc180 only), or (b) Tony installs Wwise 2026.1.5 SDK himself and copies it into ThirdParty the same way.
- The Wwise project folder: Audiokinetic's [source control advice](https://www.audiokinetic.com/en/public-library/2026.1.5_9357/?source=Help&id=using_wwise_with_source_control_system) is to commit the .wproj, the .wwu Work Units and Originals; leave out .backup, .cache, .prof, .validationcache, .wsettings and IncrementalSoundBankData.xml. Wwise's own .gitignore there isn't read by Diversion, so those lines need adding to `.dvignore`. Teammates who don't run Wwise need the generated SoundBanks to hear sound.
- Tony needs Visual Studio as now; nothing else changes in his setup if the DLLs and libs reach him.

## Undo
Close the editor; move `Plugins/Wwise`, `Plugins/WwiseSoundEngine`, `MEGAVAN_WwiseProject`, `Content/WwiseAudio` and `Content/Megavan/Audio/Wwise_Test` to `C:\Unreal Projects\_Archive\`; restore `Config/DefaultGame.ini` and `Binaries/Win64` from `Saved/WwiseInstall/backup/` (if DefaultGame.ini has had other edits since, remove only the Wwise parts). The .uproject needs no restore (unchanged). A copy of the text files is also in the project share at `wwise/backup-pre-integration-20261221/` with UNDO.md.

## Gotchas
- The Wwise sound engine only starts when the editor launches with the paths already set. Before that restart, events return playing ID 0 and the log says "No active world with ambient game object found".
- audiokinetic.com can't be fetched from the cloud workspace; read its docs in the desktop app's built-in browser on Jordan's PC.
- Third-party Wwise plug-ins carry their own price even on Indie (ReadSpeaker $2,000, REV, Trash, McDSP and others). Check [the price list](https://www.audiokinetic.com/en/wwise/pricing/for-games/) before ticking any.
- Adding a plug-in in the Launcher writes into the SDK folder; re-copy the SDK's x64_* folders into ThirdParty afterwards.

## Open
- Jordan to confirm hearing Play_test in LVL_WwiseTest.
- Move the Unreal sounds listed above to Wwise, then switch Audio Routing to Wwise only.
- Tony's route (above) and the `.dvignore` lines, then a Diversion commit when Jordan says.
- Then the migration plan in the Audio Lead's references (event names, buses, RTPCs).
