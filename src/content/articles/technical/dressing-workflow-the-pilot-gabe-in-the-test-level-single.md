---
title: "Dressing workflow: The pilot Gabe in the test level (single source of truth)"
type: "tdd"
canon: "Canon"
summary: "Gabe is the only playable character. /Game/Megavan/Characters/Blueprints/BPMegavanGabePlayerChildActor holds one Child Actor component, GabeLook, whose class is the assembled BPMHCGabrielBald. After every re-assembly it..."
tags: ["technical"]
fields: {"doc": "TDD", "area": "Characters", "part_of": "[[Character dressing workflow]]", "order": 400, "updated": "2026-12-21"}
related: ["Character dressing workflow"]
source: "Moved from Google Docs on Dec 21, 2026 (Jordan: the Codex holds everything, GDD and TDD included)"
source_url: "https://docs.google.com/document/d/1oSNq9R0k2YXRQxSaDD4Q83PvxFNgKnsgTjL_O-a9oZ8/edit"
---
Gabe is the only playable character. /Game/Megavan/Characters/Blueprints/BP\_Megavan\_Gabe\_Player\_ChildActor holds one Child Actor component, GabeLook, whose class is the assembled BP\_MHC\_Gabriel\_Bald. After every re-assembly it holds a stale class, so re-point it, then respawn the actor. Run as execute\_python through call\_tool (toolset\_name="editor\_toolset.toolsets.python\_scripting.PythonScriptingTools", tool\_name="execute\_python", arguments {"script":{"language":"Python","content":"..."}}; imports must be at the top level of the script):  
`bald = unreal.load_asset('/Game/MetaHumans/MHC_Gabriel_Bald/BP_MHC_Gabriel_Bald')`  
`newcls = bald.generated_class()`  
`bp = unreal.load_asset('/Game/Megavan/Characters/Blueprints/BP_Megavan_Gabe_Player_ChildActor')`  
`sub = unreal.get_engine_subsystem(unreal.SubobjectDataSubsystem)`  
`lib = unreal.SubobjectDataBlueprintFunctionLibrary`  
`for h in sub.k2_gather_subobject_data_for_blueprint(bp):`  
    `o = lib.get_object(lib.get_data(h))`  
    `if o and 'GabeLook' in o.get_name():`  
        `o.set_editor_property('child_actor_class', newcls)`  
`unreal.BlueprintEditorLibrary.compile_blueprint(bp)`  
`unreal.EditorAssetLibrary.save_loaded_asset(bp)`

Then in Lvl\_MH\_TestArea (unreal.get\_editor\_subsystem(unreal.LevelEditorSubsystem).load\_level(...)): destroy the old pilot with EditorActorSubsystem, spawn\_actor\_from\_class(cls, Vector(0,0,107), Rotator(roll=0.0, pitch=0.0, yaw=180.0)), set auto\_possess\_player to AutoReceiveInput.PLAYER0, save, editor\_request\_begin\_play() to look, editor\_request\_end\_play() when done.  
**Rotator gotcha:** the Python unreal.Rotator positional constructor is (roll, pitch, yaw). Rotator(0,180,0) is pitch 180, an upside-down actor in the editor (PIE hides it because the possessed Character resets pitch and roll). Always use keyword arguments.  
If a second playable look is ever needed, the same pattern applies (one child-actor Blueprint per look, re-pointed after each assembly), but nobody besides Gabe is planned to be playable.
