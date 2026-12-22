---
title: "Wwise integration build"
type: "build"
canon: "Draft"
summary: "Adding Audiokinetic Wwise to MEGAVAN_5.9: which Wwise version, its Unreal 5.9 support, what to install, the licence, what changes for Tony, and the order of the install."
aliases: ["Wwise", "Wwise install", "Audio middleware", "Wwise Unreal Integration"]
tags: ["production", "audio", "wwise", "unreal", "tooling"]
fields: {"area": "Audio (whole project)", "level": "None (project plugin)", "status": "Planning", "lead": "Audio Lead", "updated": "2026-12-22"}
related: ["Collaborator onboarding", "C++ setup for collaborators"]
source: "Audiokinetic documentation, read Dec 22, 2026"
source_url: "https://www.audiokinetic.com/en/public-library/2026.1.5_9357/?source=UE4&id=releasenotes_2026_1_5.html"
decisions: [{"date": "2026-12-21", "text": "Add Wwise to the Unreal project now (5:24 PM PT). Replaces the Nov 26 plan to stay on Unreal placeholder audio until there was more game.", "quote": "now i'm lookig to add wwise to the project."}, {"date": "2026-11-26", "text": "Temp placeholder sounds in Unreal now; move to Wwise once there is more game.", "superseded": true}]
---
## Now
Jordan is installing Wwise 2026.1.5 (build 9357) through the Audiokinetic Launcher on his PC (Dec 21 evening PT). Nothing is integrated into MEGAVAN_5.9 yet. Open question to Jordan: trial the integration in a blank Unreal 5.9 C++ project first (recommended), wait for full 5.9 support, or integrate straight into MEGAVAN_5.9.

## Unreal 5.9 support
- Unreal 5.9.0 was released on Dec 10, 2026. The project is on 5.9.0.
- Wwise 2026.1.5's Unreal integration is officially supported on Unreal 5.6, 5.7 and 5.8 and tested on 5.8. It adds **preliminary** support for 5.9 (WG-87156). Audiokinetic's own definition: preliminary means compile errors are fixed but the version is not thoroughly tested. [Release notes 2026.1.5](https://www.audiokinetic.com/en/public-library/2026.1.5_9357/?source=UE4&id=releasenotes_2026_1_5.html)
- Past pattern: Unreal 5.8 got preliminary support in Wwise 2025.1.8 and full support in 2025.1.9. Check each new Wwise patch's Unreal release notes for "officially supported ... 5.9" before installing into the shared project.

## What to install (Launcher)
From [Integrating Wwise into an Unreal Engine Project](https://www.audiokinetic.com/en/public-library/launcher_2026.2.0.6755/?source=InstallGuide&id=integrating_wwise_into_an_unreal_project):
- Packages: **Authoring** and **SDK (C++)**.
- Deployment platforms: Audiokinetic says to tick every platform the Unreal install supports. Megavan is PC only, so **Microsoft > Windows** is enough (a known departure from the page). Tick the Visual Studio 2026 build (vc180) and the 2022 build (vc170). The SDK libraries are built with VS2019, VS2022 (17.14.43) and VS2026 (18.11.3). [Platform Requirements](https://www.audiokinetic.com/en/public-library/2026.1.5_9357/?source=SDK&id=reference_platform.html)
- Install the integration as a **game plug-in** through the Launcher (Unreal Engine page > Integrate Wwise in Project). The engine-plug-in route is marked "expert users only". [Installation](https://www.audiokinetic.com/en/public-library/2026.1.5_9357/?source=UE4&id=installation.html)
- The integration is C++ and must be compiled; Megavan already has a C++ module, so no conversion is needed. [Requirements](https://www.audiokinetic.com/en/public-library/2026.1.5_9357/?source=UE4&id=requirements.html)

## Licence
Indie plan: free, for production budgets under $250K, unlimited sound files, royalty free. The project gets registered in Jordan's Audiokinetic account (Jordan's step). [Pricing](https://www.audiokinetic.com/en/wwise/pricing/)

## What changes for Tony
- The Launcher integration adds Wwise plugin folders under the project's Plugins folder and a Wwise project folder (.wproj), and Wwise settings in Config. MEGAVAN.uproject may change too; it also holds the uncommitted Inkpot change, so commit the two separately.
- Tony needs to sync and rebuild the C++ (same Visual Studio setup he already has).
- Wwise source control advice: commit the .wproj, the .wwu Work Units and the Originals folder; exclude .backup, .cache, .prof, .validationcache, .wsettings and IncrementalSoundBankData.xml. Teammates who don't run Wwise need the generated SoundBanks (.bnk, .wem, plus .txt/.xml/.json) to hear sound, so either commit them from one machine only or Tony installs Wwise Authoring too. [Using Wwise with your source control system](https://www.audiokinetic.com/en/public-library/2026.1.5_9357/?source=Help&id=using_wwise_with_source_control_system)
- To decide with Jordan: whether generated SoundBanks go into Diversion, and the .dvignore lines for the Wwise project.

## Order of the install
1. Install Wwise 2026.1.5 (Authoring, SDK, Windows) through the Launcher. Done or in progress Dec 21.
2. Trial: blank Unreal 5.9 C++ project, Integrate Wwise in Project, build, open, post one Event in PIE.
3. With the editor closed and a copy of every changed file kept: integrate into MEGAVAN_5.9, build, open, one Event end to end.
4. Commit through Diversion only when Jordan says, separately from other work.
5. Then the migration plan in the Audio Lead's references (event names, buses, RTPCs).

## Open
- Jordan's pick: trial project first, wait for full 5.9 support, or integrate now.
- SoundBanks in Diversion or regenerated on each machine.
