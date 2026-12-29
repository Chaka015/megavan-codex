---
title: "Wwise integration build"
type: "build"
canon: "Canon"
summary: "Wwise 2026.1.5 installed by hand into MEGAVAN_5.9 (Dec 21) and shared with Tony through Diversion (Dec 26, commit 113): how it was done, what is committed and what stays out, gotchas and what is still open."
aliases: ["Wwise", "Wwise install", "Audio middleware", "Wwise Unreal Integration"]
tags: ["production", "audio", "wwise", "unreal", "tooling"]
fields: {"area": "Audio (whole project)", "level": "None (project plugin)", "status": "Works on Jordan's PC; plug-in, sounds and events in Diversion (commit 113), not tried on Tony's PC yet", "lead": "Audio Lead", "updated": "2026-12-28"}
related: ["Voice line pipeline build", "Sound shot list", "Collaborator onboarding", "C++ setup for collaborators"]
source: "Audiokinetic documentation, read Dec 22, 2026; install logs on Jordan's PC"
source_url: "https://www.audiokinetic.com/en/public-library/2026.1.5_9357/?source=UE4&id=releasenotes_2026_1_5.html"
unreal: {"assets": [], "notes": "Plugins/Wwise and Plugins/WwiseSoundEngine (with ThirdParty SDK); Wwise project at MEGAVAN_WwiseProject/MEGAVAN_WwiseProject.wproj in the project root. Install log, backups and SHA256 list in Saved/WwiseInstall/."}
decisions: [{"date": "2026-12-26", "text": "Push the Wwise plug-in, sounds and events to Diversion for Tony, once a clean copy passes. The project is on the free Indie licence.", "quote": "confirmed. push. we're on free indie."}, {"date": "2026-12-26", "text": "Tony does not need Wwise installed: it is part of the Unreal project.", "quote": "it just needs to be part of unreal - and it will play because of the integration thru unreal."}, {"date": "2026-12-24", "text": "Put the voice lines and their events in the cloud with the project, and give Tony access to them (10:50 PM PT). Replaces Dec 21's 'Tony's access waits'.", "quote": "add it to the project and make sure that Tony has access to the WISE event."}, {"date": "2026-12-21", "text": "Version the Wwise work in Diversion: the Wwise project folder goes in; the plug-in and everything that depends on it stays out, so Tony's build isn't affected (9:51 PM PT; the split is ours).", "quote": "but the work needs to be backed up to diversion for versioning"}, {"date": "2026-12-21", "text": "Jordan runs Wwise alone for now; Tony's access waits (9:51 PM PT).", "quote": "i can be solo running wwise for now tho. we'll worry about tonys access later. we have a lot to share already.", "superseded": true}, {"date": "2026-12-21", "text": "Keep Unreal's own audio on beside Wwise while the project still uses Unreal sounds (7:49 PM PT).", "quote": "oh fair enough. leave it on then."}, {"date": "2026-12-21", "text": "No ReadSpeaker plug-in ($2,000 on Indie): voice is our own, ElevenLabs for temp lines (7:16 PM PT).", "quote": "okay don't want readspeaker then. we'll do it ourselves."}, {"date": "2026-12-21", "text": "Force-install the Wwise 5.8 integration package into the 5.9 project by hand, since the Launcher refuses 5.9 (7:08 PM PT, decision card)."}, {"date": "2026-12-21", "text": "Integrate Wwise into MEGAVAN_5.9 now rather than trial it in a blank project or wait for official 5.9 support (5:30 PM PT, decision card)."}, {"date": "2026-12-21", "text": "Add Wwise to the Unreal project now (5:24 PM PT). Replaces the Nov 26 plan to stay on Unreal placeholder audio until there was more game.", "quote": "now i'm lookig to add wwise to the project."}, {"date": "2026-11-26", "text": "Temp placeholder sounds in Unreal now; move to Wwise once there is more game.", "superseded": true}]
---
## Now
Wwise 2026.1.5 (build 9357) is installed in MEGAVAN_5.9 on Jordan's PC and builds on Unreal 5.9.0 with 0 errors. On Dec 21 (~7:48 PM PT) Jordan's test event Play_test posted in Play with non-zero playing IDs and no Wwise errors in the log. Jordan pressed Play and heard the tone (7:50 PM PT). The project now holds 148 temp voice lines, each with its own event: see [the voice line pipeline](/wiki/voice-line-pipeline-build/). **The plug-in, the built sounds and the voice events are in Diversion since `dv.commit.113` (Dec 26)**, so Tony can play them in Unreal without installing Wwise. No level or Blueprint uses them yet. Licence: free Indie (production budget under $250K), registered by Jordan on Dec 26. The Wwise title bar on Jordan's PC still said "Evaluation" that day, so check Wwise's License Manager.

## Settings and test assets
- Project Settings > Wwise > Integration Settings, saved in `Config/DefaultGame.ini`: Wwise Project Path is `MEGAVAN_WwiseProject/MEGAVAN_WwiseProject.wproj`, Root Output Path is `../MEGAVAN_WwiseProject/GeneratedSoundBanks`, Init Bank is `/Game/WwiseAudio/InitBank`.
- **Audio Routing is "Both Wwise and Unreal audio" (`Separate`).** The plug-in's default, Wwise only, turns Unreal's audio off at the next editor start.
- The plug-in also re-saved the packaging section of DefaultGame.ini, adding its /Wwise folders to the always-cook list, and left 7 empty platform folders under Config.
- Wwise assets go to `/Game/WwiseAudio` (the plug-in's default): InitBank, Events/Default_Work_Unit/Play_test, and the output devices System and No_Output.
- Test level: `/Game/Megavan/Audio/Wwise_Test/LVL_WwiseTest`, one AkAmbientSound that plays Play_test (a sine tone).

## Still on Unreal audio (move these before going Wwise only)
From a reference check on Dec 21:
- Footsteps and foley from GASP: AC_FoleyEvents on SandboxCharacter_CMC (the crew's parent), BP_Megavan_NPC, BP_AnimNotify_FoleyEvent and the Mover characters. The plan to move them to Wwise: [[Footsteps and cloth build]].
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
The Wwise project folder, `MEGAVAN_WwiseProject/`, and since commit 113 the plug-ins and Unreal assets listed under [Giving Tony Wwise](#giving-tony-wwise). Save the project in Wwise and generate the SoundBanks before committing a sound change.

**Never commit `MEGAVAN_WwiseProject.wproj` as it is on Jordan's PC: it now holds the licence key.** It shows as a pending change, so commit by path and never with `dv commit -a`.

| In that folder | Commit? |
|---|---|
| `MEGAVAN_WwiseProject.wproj` | No, it holds the licence key. Diversion keeps the older version without it |
| Every `.wwu` file | Yes, always |
| `Originals/` | Yes, every file: this is the source audio |
| `.gitignore`, `.p4ignore` | Yes, harmless |
| `GeneratedSoundBanks/` | Yes, since Dec 26: Unreal plays from these on PCs without Wwise |
| `.cache/` | No, Wwise rebuilds it |
| `*.wsettings`, `*.validationcache` | No, personal settings |
| `.backup*`, `*.prof`, `*.akd`, `IncrementalSoundBankData.xml` | No, if they appear |

`.dvignore` covers the "No" rows, except the `.wproj`.

## Keep out of Diversion for now
| Leave out | Why |
|---|---|
| The other Visual Studio, Debug and Release library sets in `ThirdParty` | About 5 GB that nobody links. `.dvignore` keeps them out |
| The 7 empty platform folders under `Config/` | Made by the plug-in |
| `Content/Megavan/Audio/Wwise_Test/` (LVL_WwiseTest, VOPipeline) | Tests only. `Content/Megavan` is tracked, so it shows up as new files |

**Shared levels, Blueprints and sequences must not use Wwise assets or nodes** (AkAudioEvent, AkComponent, AkAmbientSound, Post Event and so on) until Tony confirms the plug-in works on their PC. Without it, those references are missing and Blueprints that use its nodes won't compile.

## Giving Tony Wwise
**Tony doesn't need the Launcher or the Wwise app to hear the events in Unreal.** Audiokinetic's [workflow page](https://www.audiokinetic.com/en/public-library/2026.1.5_9357/?source=UE4&id=ue_dev_workflows.html) says people who only use Unreal need the plug-in and the GeneratedSoundBanks folder. Both went in on Dec 26 as `dv.commit.113`:

| Goes in | Size |
|---|---|
| Both plug-in folders as source, without Binaries, Intermediate and .pdb files | 20 MB |
| `ThirdParty/include` and `x64_vc180/Profile(StaticCRT)/lib` | 139 MB |
| `x64_vc180/Profile/lib/AkAutobahn.lib`: the build takes this one file from the non-static folder | 7 MB |
| `x64_vc180/Profile/bin`, Audiokinetic's own DLLs only (no McDSP, iZotope, Mastering Suite, Tempest or speech DLLs) | 8 MB |
| `Content/WwiseAudio` and `GeneratedSoundBanks` | 3 MB |
| The Wwise parts of `Config/DefaultGame.ini`, and new `.dvignore` exceptions | tiny |

- 2,991 Wwise files, 94 new recordings, the settings and `.dvignore`, in one commit. They belong together: without the settings lines, the plug-in's default turns Unreal's own sound off.
- **Tony's steps:** close Unreal, sync to 113, compile C++ once, open the project, then play `Play_VO_DEC_OTR_001` from Content > WwiseAudio > Events.
- **Tested first in a clean copy** holding only these files: it built, the Wwise engine started, and all 149 events loaded. Built together with Tony's HeadLook plug-in, the project also loads. Not tested: a PC that has never had Wwise, and Wwise sound playing together with HeadLook.
- Tony compiles the plug-in once, with Visual Studio 2026 (about 13 minutes on Jordan's PC, and about 4.5 GB of local build files). For Visual Studio 2022, add the same slice of `x64_vc170`.
- **Licence**, from the EULA installed with Wwise (`EULAs/Eula.txt`, our reading, not legal advice): section 3.3 lets us share the rights with a third-party developer working on our game, if they agree in writing to terms as protective as Audiokinetic's. The Indie licence should be registered first, because the unregistered trial is for evaluation only.
- **The licence in the project is an evaluation one** (read from Wwise on Dec 28: "Indie License for Windows (Evaluation)", until June 1, 2027). The game can't be given out on it, so the full Indie licence has to be in place before any build leaves the team.
- **There is no 200-sound limit with it.** The project builds 787 sounds with no warning (Dec 28).
- After that, Jordan's PC generates the SoundBanks and commits them with each sound change.

To open the Wwise project itself, Tony would install Wwise 2026.1.5 (build 9357) from the Audiokinetic Launcher. Nothing in Unreal needs that.

Notes from Dec 21, read from the plug-in's build files and measured on Jordan's PC:
- **Only one slice of the SDK is needed for editor builds.** The plug-in picks its library folder by compiler: `x64_vc180` for Visual Studio 2026, `x64_vc170` for 2022. A Development build links `Profile(StaticCRT)/lib` (143 MB) and lists the DLLs in `Profile/bin` (59 MB) as runtime files. It also links `Profile/lib/AkAutobahn.lib` (7 MB). With `include`, that is about 212 MB per Visual Studio version, against 5.1 GB for all of ThirdParty.
- DebugGame builds use the Debug folders and Shipping builds use Release, so add those only when someone needs them. `x64_vc160` and the `.pdb` files can stay out.
- **A half-copied SDK is worse than none.** If the `x64_vc...` folder is missing, the plug-in builds with a silent stand-in engine. If the folder is there without its `.lib` files, it tries to link them and the build fails.
- `.dvignore` needed three changes: `Content/WwiseAudio/` and the linked `.lib` files allowed, and `GeneratedSoundBanks/` no longer ignored. Wwise's own .gitignore isn't read by Diversion.
- To generate SoundBanks, Tony would need the Wwise authoring app. To only hear sound, the generated SoundBanks are enough.

## Undo
Close the editor; move `Plugins/Wwise`, `Plugins/WwiseSoundEngine`, `MEGAVAN_WwiseProject`, `Content/WwiseAudio` and `Content/Megavan/Audio/Wwise_Test` to `C:\Unreal Projects\_Archive\`; restore `Config/DefaultGame.ini` and `Binaries/Win64` from `Saved/WwiseInstall/backup/` (if DefaultGame.ini has had other edits since, remove only the Wwise parts). The .uproject needs no restore (unchanged). A copy of the text files is also in the project share at `wwise/backup-pre-integration-20261221/` with UNDO.md.

## Gotchas
- The Wwise sound engine only starts when the editor launches with the paths already set. Before that restart, events return playing ID 0 and the log says "No active world with ambient game object found".
- audiokinetic.com can't be fetched from the cloud workspace; read its docs in the desktop app's built-in browser on Jordan's PC.
- Third-party Wwise plug-ins carry their own price even on Indie (ReadSpeaker $2,000, REV, Trash, McDSP and others). Check [the price list](https://www.audiokinetic.com/en/wwise/pricing/for-games/) before ticking any.
- Adding a plug-in in the Launcher writes into the SDK folder; re-copy the SDK's x64_* folders into ThirdParty afterwards.

## Open
- Move the Unreal sounds listed above to Wwise, then switch Audio Routing to Wwise only.
- Change the evaluation licence to the full Indie one before a build is given to anyone. That is Jordan's to arrange.
- Try commit 113 on Tony's PC.
- In commit 113, voices get muffled when someone stands between them and the camera. Commit 114 fixes it for dialogue: see [Keeping dialogue clear](/wiki/voice-line-pipeline-build/#keeping-dialogue-clear).
- The licence line above asks for Tony's agreement in writing. That is Jordan's to arrange.
- Then the migration plan in the Audio Lead's references (event names, buses, RTPCs).
