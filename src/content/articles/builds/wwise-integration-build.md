---
title: "Wwise integration build"
type: "build"
canon: "Canon"
summary: "Wwise 2026.1.5 installed by hand into MEGAVAN_5.9 (Dec 21): how it was done, what goes into Diversion and what stays out while Jordan runs it alone, notes for Tony later, gotchas and what's still open."
aliases: ["Wwise", "Wwise install", "Audio middleware", "Wwise Unreal Integration"]
tags: ["production", "audio", "wwise", "unreal", "tooling"]
fields: {"area": "Audio (whole project)", "level": "None (project plugin)", "status": "Installed on Jordan's PC only; Wwise project versioned in Diversion, plug-in kept out", "lead": "Audio Lead", "updated": "2026-12-25"}
related: ["Voice line pipeline build", "Sound shot list", "Collaborator onboarding", "C++ setup for collaborators"]
source: "Audiokinetic documentation, read Dec 22, 2026; install logs on Jordan's PC"
source_url: "https://www.audiokinetic.com/en/public-library/2026.1.5_9357/?source=UE4&id=releasenotes_2026_1_5.html"
unreal: {"assets": [], "notes": "Plugins/Wwise and Plugins/WwiseSoundEngine (with ThirdParty SDK); Wwise project at MEGAVAN_WwiseProject/MEGAVAN_WwiseProject.wproj in the project root. Install log, backups and SHA256 list in Saved/WwiseInstall/."}
decisions: [{"date": "2026-12-24", "text": "Put the voice lines and their events in the cloud with the project, and give Tony access to them (10:50 PM PT). Replaces Dec 21's 'Tony's access waits'.", "quote": "add it to the project and make sure that Tony has access to the WISE event."}, {"date": "2026-12-21", "text": "Version the Wwise work in Diversion: the Wwise project folder goes in; the plug-in and everything that depends on it stays out, so Tony's build isn't affected (9:51 PM PT; the split is ours).", "quote": "but the work needs to be backed up to diversion for versioning"}, {"date": "2026-12-21", "text": "Jordan runs Wwise alone for now; Tony's access waits (9:51 PM PT).", "quote": "i can be solo running wwise for now tho. we'll worry about tonys access later. we have a lot to share already.", "superseded": true}, {"date": "2026-12-21", "text": "Keep Unreal's own audio on beside Wwise while the project still uses Unreal sounds (7:49 PM PT).", "quote": "oh fair enough. leave it on then."}, {"date": "2026-12-21", "text": "No ReadSpeaker plug-in ($2,000 on Indie): voice is our own, ElevenLabs for temp lines (7:16 PM PT).", "quote": "okay don't want readspeaker then. we'll do it ourselves."}, {"date": "2026-12-21", "text": "Force-install the Wwise 5.8 integration package into the 5.9 project by hand, since the Launcher refuses 5.9 (7:08 PM PT, decision card)."}, {"date": "2026-12-21", "text": "Integrate Wwise into MEGAVAN_5.9 now rather than trial it in a blank project or wait for official 5.9 support (5:30 PM PT, decision card)."}, {"date": "2026-12-21", "text": "Add Wwise to the Unreal project now (5:24 PM PT). Replaces the Nov 26 plan to stay on Unreal placeholder audio until there was more game.", "quote": "now i'm lookig to add wwise to the project."}, {"date": "2026-11-26", "text": "Temp placeholder sounds in Unreal now; move to Wwise once there is more game.", "superseded": true}]
---
## Now
Wwise 2026.1.5 (build 9357) is installed in MEGAVAN_5.9 on Jordan's PC and builds on Unreal 5.9.0 with 0 errors. On Dec 21 (~7:48 PM PT) Jordan's test event Play_test posted in Play with non-zero playing IDs and no Wwise errors in the log. Jordan pressed Play and heard the tone (7:50 PM PT). The project now holds 148 temp voice lines, each with its own event: see [the voice line pipeline](/wiki/voice-line-pipeline-build/). **Tony is to get the events** (Jordan, Dec 24), and they are in Diversion since `dv.commit.105` (Dec 25). The Wwise project folder is versioned in Diversion; the plug-in and everything that needs it stays out. Tony's project has no Wwise yet and opens without it. Licence: Indie (free, production budget under $250K); the project isn't registered on Audiokinetic's site yet, and unregistered projects stop at 200 sounds.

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

## What goes into Diversion
Only the Wwise project folder, `MEGAVAN_WwiseProject/`. Unreal doesn't load it, so it can't affect Tony's build. Save the project in Wwise before committing.

| In that folder | Commit? |
|---|---|
| `MEGAVAN_WwiseProject.wproj` and every `.wwu` file (29 on Dec 25) | Yes, always |
| `Originals/` | Yes, every file: this is the source audio |
| `.gitignore`, `.p4ignore` | Yes, harmless |
| `.cache/`, `GeneratedSoundBanks/` | No, Wwise rebuilds them |
| `*.wsettings`, `*.validationcache` | No, personal settings |
| `.backup*`, `*.prof`, `*.akd`, `IncrementalSoundBankData.xml` | No, if they appear |

`.dvignore` has covered the "No" rows since Dec 21.

## Keep out of Diversion for now
Commits 54 and 55 (Dec 21) left all of this out. Check for it before every commit from Jordan's PC:

| Leave out | Why, and how to get it back |
|---|---|
| `Plugins/Wwise/`, `Plugins/WwiseSoundEngine/` | `.dvignore` drops the `.lib` files but not the rest, so a commit would give Tony a plug-in that can't link. We made no hand edits to it: reinstall with the steps below |
| The Wwise lines in `Config/DefaultGame.ini`: the Wwise settings, and `/Wwise/WwiseTree` and `/Wwise/WwiseTypes` in the always-cook list | If the file has other changes to share, commit it without these lines. The values are under Settings below |
| The 7 empty platform folders under `Config/` | Made by the plug-in |
| `Content/Megavan/Audio/Wwise_Test/` (LVL_WwiseTest, VOPipeline) | Uses Wwise assets; `Content/Megavan` is tracked, so it shows up as new files. Tests only |

`Content/WwiseAudio/` is already ignored, because `.dvignore` skips Content folders that aren't on its allow list. The plug-in's Reconcile makes those assets from the Wwise project, with the same names and folders on every PC: it made all 148 voice events that way on Dec 25. Add an allow line for the folder when everyone has the plug-in and shared work starts using the events.

**Shared levels, Blueprints and sequences must not use Wwise assets or nodes** (AkAudioEvent, AkComponent, AkAmbientSound, Post Event and so on) until Tony has the plug-in. On a PC without it, those references are missing and Blueprints that use its nodes won't compile. Shared work stays on Unreal audio; try Wwise sounds in Jordan-only test levels.

## Giving Tony Wwise
**Tony doesn't need the Launcher or the Wwise app to hear the events in Unreal** (checked Dec 26, after Jordan raised it). Audiokinetic's [workflow page](https://www.audiokinetic.com/en/public-library/2026.1.5_9357/?source=UE4&id=ue_dev_workflows.html) says people who only use Unreal need the plug-in and the GeneratedSoundBanks folder. The push for that waits for Jordan's yes, and it hasn't been tried on a second PC:

| Goes in | Size |
|---|---|
| Both plug-in folders as source, without Binaries, Intermediate and .pdb files | 20 MB |
| `ThirdParty/include` and `x64_vc180/Profile(StaticCRT)/lib` | 139 MB |
| `x64_vc180/Profile/lib/AkAutobahn.lib`: the build takes this one file from the non-static folder | 7 MB |
| `x64_vc180/Profile/bin`, Audiokinetic's own DLLs only (no McDSP, iZotope, Mastering Suite, Tempest or speech DLLs) | 8 MB |
| `Content/WwiseAudio` and `GeneratedSoundBanks` | 3 MB |
| The Wwise parts of `Config/DefaultGame.ini`, and new `.dvignore` exceptions | tiny |

- About 177 MB in 2,991 files. It must land as one commit: without the settings lines, the plug-in's default turns Unreal's own sound off.
- Tony compiles the plug-in once, with Visual Studio 2026 (about 13 minutes on Jordan's PC, and about 4.5 GB of local build files). For Visual Studio 2022, add the same slice of `x64_vc170`.
- **Licence**, from the EULA installed with Wwise (`EULAs/Eula.txt`, our reading, not legal advice): section 3.3 lets us share the rights with a third-party developer working on our game, if they agree in writing to terms as protective as Audiokinetic's. The Indie licence should be registered first, because the unregistered trial is for evaluation only.
- After that, Jordan's PC generates the SoundBanks and commits them with each sound change.

Until that push, there are two parts, also not tried on a second PC.
- **Hear the lines and see the events:** Tony installs Wwise 2026.1.5 (build 9357) from the Audiokinetic Launcher and opens `MEGAVAN_WwiseProject.wproj` from Diversion, at commit 105 or later. This doesn't touch Unreal.
- **Use the events in Unreal:** Tony adds the plug-in by hand as in "How it was installed", generates the SoundBanks, sets the paths and Audio Routing under Settings, restarts Unreal, then reconciles in the Wwise Browser. First copy `Config/DefaultGame.ini` and `Binaries/Win64` somewhere safe.

Notes from Dec 21, read from the plug-in's build files and measured on Jordan's PC:
- **Only one slice of the SDK is needed for editor builds.** The plug-in picks its library folder by compiler: `x64_vc180` for Visual Studio 2026, `x64_vc170` for 2022. A Development build links `Profile(StaticCRT)/lib` (143 MB) and lists the DLLs in `Profile/bin` (59 MB) as runtime files. It also links `Profile/lib/AkAutobahn.lib` (7 MB). With `include`, that is about 212 MB per Visual Studio version, against 5.1 GB for all of ThirdParty.
- DebugGame builds use the Debug folders and Shipping builds use Release, so add those only when someone needs them. `x64_vc160` and the `.pdb` files can stay out.
- **A half-copied SDK is worse than none.** If the `x64_vc...` folder is missing, the plug-in builds with a silent stand-in engine. If the folder is there without its `.lib` files, it tries to link them and the build fails. Today's `.dvignore` would cause the second case.
- **Two routes:** (a) check in both plug-ins with the slice above, using `.dvignore` exceptions for its `.lib` files; or (b) Tony installs the Wwise 2026.1.5 SDK and copies it in by hand, which is what the steps above use. Check first which Visual Studio Tony has, and whether Audiokinetic's licence allows keeping the SDK in a private depot (checked Dec 26: see the licence line above).
- `.dvignore` would also need allow lines for `Content/WwiseAudio/`. Wwise's own .gitignore isn't read by Diversion. Audiokinetic's [source control advice](https://www.audiokinetic.com/en/public-library/2026.1.5_9357/?source=Help&id=using_wwise_with_source_control_system) is to commit the .wproj, the .wwu Work Units and Originals.
- To generate SoundBanks, Tony would need the Wwise authoring app. To only hear sound, the generated SoundBanks are enough.
- The plug-ins, DefaultGame.ini lines and Wwise content should all land in one commit.

## Undo
Close the editor; move `Plugins/Wwise`, `Plugins/WwiseSoundEngine`, `MEGAVAN_WwiseProject`, `Content/WwiseAudio` and `Content/Megavan/Audio/Wwise_Test` to `C:\Unreal Projects\_Archive\`; restore `Config/DefaultGame.ini` and `Binaries/Win64` from `Saved/WwiseInstall/backup/` (if DefaultGame.ini has had other edits since, remove only the Wwise parts). The .uproject needs no restore (unchanged). A copy of the text files is also in the project share at `wwise/backup-pre-integration-20261221/` with UNDO.md.

## Gotchas
- The Wwise sound engine only starts when the editor launches with the paths already set. Before that restart, events return playing ID 0 and the log says "No active world with ambient game object found".
- audiokinetic.com can't be fetched from the cloud workspace; read its docs in the desktop app's built-in browser on Jordan's PC.
- Third-party Wwise plug-ins carry their own price even on Indie (ReadSpeaker $2,000, REV, Trash, McDSP and others). Check [the price list](https://www.audiokinetic.com/en/wwise/pricing/for-games/) before ticking any.
- Adding a plug-in in the Launcher writes into the SDK folder; re-copy the SDK's x64_* folders into ThirdParty afterwards.

## Open
- Move the Unreal sounds listed above to Wwise, then switch Audio Routing to Wwise only.
- Try Tony's setup on Tony's PC, then the plug-in's own Diversion commit when Jordan says.
- Then the migration plan in the Audio Lead's references (event names, buses, RTPCs).
