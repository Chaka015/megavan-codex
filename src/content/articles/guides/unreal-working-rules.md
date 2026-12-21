---
title: "Unreal working rules"
type: "guide"
canon: "Canon"
summary: "Safety rules for working in the Megavan Unreal project: how to save (One File Per Actor), what never to do in the editor, where downloaded packs go, and how replaced actors are retired."
aliases: ["Editor rules", "Unreal gotchas", "Fab pack rules"]
tags: ["studio", "unreal", "rules", "claude"]
fields: {"topic": "Unreal editor", "applies_to": "C:\\Unreal Projects\\MEGAVAN_5.9 (LVL_MV_Prologue_Pier and the docks)", "updated": "2026-12-21"}
related: ["How we work", "Backups and version control", "Hero zone and poly budgets"]
source: "Technical recipes live in the TDD; this page holds the working rules."
source_url: "https://docs.google.com/document/d/1O3lnee7PM_bGEEbpJZRB64psoq0_ldZAyd2hBJpfX0Q/edit"
decisions: [{"date": "2026-12-21", "text": "Never overwrite Tony's work: add on top, keep a copy first, never restore older backups over his files."}, {"date": "2026-12-11", "text": "LVL_MV_Prologue_Pier is One File Per Actor: save each edited actor's external package explicitly and verify after a reload.", "by": "Claude (found)"}, {"date": "2026-12-10", "text": "Free but light downloads are fine again; check what we already own first.", "quote": "free but light downloads are fine - check what we already own as well."}, {"date": "2026-12-08", "text": "No more downloads for environment art; use only assets already in the project.", "superseded": true}, {"date": "2026-12-08", "text": "All downloaded packs stay out of the Diversion depot and live under the Fab folder. Commit only what is used."}, {"date": "2026-12-08", "text": "Placed dressing is one actor per object with its pivot on the object, not a group ISM rooted at the world origin. Moving traffic stays ISM; grass clumps may be instanced foliage."}, {"date": "2026-12-08", "text": "The old backup shelf at X -100000 (3,156 actors on DL_Pier_OldLayout) was deleted at Jordan's ask. Ask before parking replaced actors far out again."}, {"date": "2026-11-25", "text": "Keep all Fab content (packs, maps, props) under /Game/Fab, not at the Content root."}]
---
## The rule
Save only what you touched, verify after a reload, never risk someone else's unsaved work, and keep downloaded packs out of version control.

## Saving
- **One File Per Actor.** LVL_MV_Prologue_Pier stores each actor in its own external package. Python or MCP edits to an existing actor (material swaps, moves, visibility, collision) don't mark that package dirty, so "save dirty" saves nothing and the edit reverts on restart. Save each edited actor's external package explicitly (EditorLoadingAndSavingUtils.save_packages on the actor packages), then reload and check. Edits to existing actors made on Dec 10 (skyline, Dekogon, park, checkpoint) may have reverted for this reason.
- Save only the packages you touched. Never Save All: Jordan or Tony may have unsaved work open.
- Don't commit to Diversion unless Jordan asks.

## Never do this in the editor
- Never export textures to PNG through the editor to look at them. It crashed the editor on Dec 8 and lost others' unsaved work. Use the material preview or a capture.
- Never delete a whole pack with EditorAssetLibrary.delete_directory (NiagaraExamples, 669 assets, hung and crashed the editor). Remove unreferenced packs from disk with the editor closed.
- Never open a second editor on the project. Opening the app again launches another instance rather than focusing the open one.
- Run Unreal calls one at a time; batched Simulate captures crashed the editor.
- Leave Jordan's review cameras (HB_Cam_*) alone unless asked.
- Don't leave debug or placeholder glow colours visible in the level.

## Replacing things
- Copy a material before changing it.
- Retire replaced actors rather than deleting them: rename to <label>_OldKit, hide them (component and in game) and add them to the DL_Pier_OldLayout data layer, in place. Delete only when Jordan says so. Keep a JSON record of what moved in Saved/HarbourBlockin/.
- DL_Pier_OldLayout is often visible in the editor and there's no Python setter for bHiddenEd, so retired actors still show unless the layer is toggled off.
- Placed dressing is one actor per object with its pivot on the object. Moving traffic stays instanced; grass clumps may be instanced foliage; lawns otherwise get a better material, not wall-to-wall grass.
- Staging areas sit far west of the city: PackStage at about X -4300..-3714 m, PropStage, Staging and Cast_Review near X -1000 m. The old backup shelf was deleted on Dec 8 (record in Saved/HarbourBlockin/oldlayout_deleted_manifest_2026-12-08.json); ask before parking replaced actors far out again.

## Packs and downloads
- Check what we already own first. Free, light downloads are fine (Dec 10); never start a Fab install without proposing it.
- Everything downloaded lives under /Game/Fab and stays out of the Diversion depot. The .dvignore ignores every new folder inside Content/Fab, so new downloads are local-only.
- To keep only what's used, run the keep tool (Content/Python/megavan_keep.py: keep_used('/Game/<Pack>'), dry_run first). It moves the used assets into /Game/Fab/Kept/<Pack>/ and fixes redirectors. Done Dec 8 for OWD, DZ, Baywalk and Deko. Never reference the raw pack folders (Deko_MatrixDemo, Waterfront_Baywalk, OWD, DZ); use Fab/Kept.
- NiagaraExamples and Scene_Bazaar_Vol1 were removed for good on Dec 8. Don't take booth goods from Bazaar.
- Credit every CC-BY asset in the Megavan Asset Credits doc.
- Sketchfab review assets: unzipped to Downloads\MEGAVAN_Asset_Staging\<asset>\ with a CREDITS.md, imported to /Game/Megavan/_Scratch/Staging_Sketchfab/<Asset>/ and placed on the staging island review row. Pipeline: Blender headless normalises scale and bottom-centre pivot and exports FBX; rename every UV layer to one name before joining objects.

## Driving the editor from Claude
- The Unreal MCP server ("unreal59") only answers once the editor has finished loading. "Unavailable" usually means it is still loading or closed.
- Check whether Jordan, Tony or another Claude thread is using the editor before you start.
- Captures: call SceneCaptureToolset Capture over MCP. After a merge, a Nanite mesh can render as shards for the first 2-3 captures (set the Nanite fallback to 100% triangles).
- Blender in Claude's sandbox is bpy 5.3 and Jordan's is 5.2, so deliver FBX, not .blend. Build in metres.
- Technical recipes (character dressing, grooms, gameplay systems, environment builds) live in the TDD docs, linked from the GDD and TDD page.
