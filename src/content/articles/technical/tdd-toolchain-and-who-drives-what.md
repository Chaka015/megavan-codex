---
title: "TDD: Toolchain and who drives what"
type: "tdd"
canon: "Canon"
summary: "Jordan's folders: C:UsersjordaOneDriveDesktopMEGAVAN (cleaned head FBX files), its outfits subfolder (Z-Weave .zls and .fbx files, the default-outfit reference photos, and skinned for the skinned FBX), and Downloads..."
tags: ["technical"]
fields: {"doc": "TDD", "area": "Whole game", "part_of": "[[Technical design (TDD)]]", "order": 200, "updated": "2026-12-21"}
related: ["Technical design (TDD)"]
source: "Moved from Google Docs on Dec 21, 2026 (Jordan: the Codex holds everything, GDD and TDD included)"
source_url: "https://docs.google.com/document/d/1O3lnee7PM_bGEEbpJZRB64psoq0_ldZAyd2hBJpfX0Q/edit"
---
| Tool | Used for | How it is driven | Limits that matter   |
| :---- | :---- | :---- | :---- |
| Gemini (Jordan's Plus account) | 2D only: character sheets, concept art, texture colour | Text prompts through Claude's browser; follow-ups in the same chat | Colour images only (Normal and ORM are derived elsewhere); uploads from Claude's browser are refused, so Jordan drops files in by hand; can't guarantee seamless tiling |
| Meshy (image-to-3D; plan ends at the end of December 2026, see [[AI 3D models: Meshy and Tripo]]) | Head meshes from bald head sheets | Jordan uploads; Claude sets options | Upload is a hand step; credits were 238 on Nov 17; often returns a bust, sometimes a whole figure |
| Blender | Head cleanup, rigid parts, skinning, refit | Headless bpy in Claude's sandbox; scripts in /home/claude/megavan/scripts; Jordan also has Blender 5.2 locally | Sandbox bpy is 5.3, so deliver FBX only (no .blend); it is memory-hungry on Jordan's machine |
| Z-Weave (free tier) | Cloth drape for garments | Computer use on Jordan's machine, one garment per file | Needs a person at the machine; FBX export only (OBJ and glTF locked, FBX+mc and Alembic are PRO); a coat sim is slow |
| MetaHuman Creator | Conform head to MetaHuman, rig, assembly | Computer use; MetaHumanToolset over MCP for create, body shape, skin tone, eye colour | No conform-from-mesh tool over MCP, so conform, Create Full Rig and Assembly are hand steps |
| Unreal MCP | Everything in the editor | Toolsets: ObjectTools, ActorTools, AssetTools, StaticMeshTools, SceneTools, SlateInspectorToolset, ProgrammaticToolset, MetaHumanToolset and the Blueprint graph DSL | See the gotchas below |
| Computer use and device bridge | UI-only steps; moving files | Claude desktop app; device\_commit\_files writes only inside connected folders | Browsers are read-tier to computer use; some apps (Plex, Apple Music) are denied |

Jordan's folders: C:\\Users\\jorda\\OneDrive\\Desktop\\MEGAVAN (cleaned head FBX files), its outfits subfolder (Z-Weave .zls and .fbx files, the default-outfit reference photos, and skinned\\ for the skinned FBX), and Downloads (full-size Gemini files, MegavanTextures, bald\_meshy\_inputs, megavan\_prologue\_shots). Granting the editor to computer use only works with the executable basename unrealeditor.exe; the same trick works for blender.exe.
