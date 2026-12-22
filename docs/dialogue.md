# Conversations, scripts and barks

The scene articles are the source of truth for every word in the game. Nothing about dialogue is
kept anywhere else: the /dialogue/ pages, the game story and the CSVs are all built from the scenes.

## Where things live

- **Scenes:** `src/content/articles/scenes/*.md` (type `scene`). A scene holds
  - a ```ink block for a conversation the player takes part in (branches, choices, story flags),
  - a ```script block for a cutscene or walk-and-talk (screenplay, plays straight through),
  - barks as markdown tables whose header is `| Trigger | Variants |`, variants in quotes split by ` / `.
- **Review:** every scene is an unreviewed draft until a person reads it and presses "Mark reviewed" on its
  /dialogue/ page. That writes `review: {state, by, on, hash}` in the scene's front matter. If the words change
  afterwards the scene shows "Changed since review". Claude never sets `review` or copies a hash: only a person
  passes a script. Don't record voice or build cutscenes from a scene that isn't Reviewed.
- **Order:** missions sort by `fields.order`; scenes sort by the order their mission article links them.

## Pages

- `/dialogue/` hub: every scene in play order with lines, choices, flags and checks.
- `/dialogue/<slug>/`: branch map, Play it (set flags first, start at any knot, step back), Lines,
  Flags, Checks, and Edit (live map and checks while typing; draft kept in localStorage; Save commits
  the scene to main through the GitHub API, the same token as the article editor).
- `/dialogue/consequences/`: every story flag, the choice that changes it and every place that checks
  it; the grid shows flags that carry from one scene into later ones.
- `/dialogue/guide/`: how to write Ink here, with a live example (nothing saves).

## Code

- `src/lib/dialogue.mjs`: no-dependency reader of our Ink: flow graph (knots, choices, gathers,
  diverts, loop-backs), VARs, sets, reads, line table, barks parser, game story builder. Runs in the
  build and in the browser. inkjs still compiles and plays; its errors win.
- `src/lib/dialogue-data.ts`: build-time index of all scenes, flags and the game story.
- `src/lib/convo-map.ts` (dagre layout), `convo-player.ts`, `convo-view.ts` (tabs + live editor).

## For the game

- `/ink/game.ink`: every conversation in one Ink story. All VARs are hoisted to the top, so a flag set
  in one scene can be checked in any later one. Each scene starts at `scene_<slug_with_underscores>`.
  Knot and flag names must be unique across the game; the hub's story checks flag clashes.
- `/ink/game.json`: the same, compiled by inkjs.
- `/dialogue/barks.csv`: one row per bark line (Name, Scene, Group, Trigger, Variant, Line), for a Data Table.
- `/dialogue/lines.csv`: every spoken line with VO id, speaker, direction, where and condition.
- Unreal: Inkpot (MIT, The Chinese Room) is built and patched for UE 5.9 but not installed yet (see
  the project to-do). The plan is one Inkpot story asset made from game.ink, a conversation component
  that calls ChoosePathString(scene_...), and a UI that shows lines and choices; `# vo:` tags pick the
  Dialogue Wave and `# shot:` tags drive cameras.
