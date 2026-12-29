# Conversations, scripts and barks

The scene articles are the source of truth for every word in the game. Nothing about dialogue is
kept anywhere else: the /dialogue/ pages, the game story and the CSVs are all built from the scenes.

## Where things live

- **Scenes:** `src/content/articles/scenes/*.md` (type `scene`). A scene holds
  - a ```ink block for a conversation the player takes part in (branches, choices, story flags),
  - a ```script block for a cutscene or walk-and-talk (screenplay, plays straight through),
  - barks as markdown tables whose header is `| Trigger | Variants |`, variants in quotes split by ` / `
    (a Speaker column between the two is fine).
- **Review:** every scene is an unreviewed draft until a person reads it and presses "Mark reviewed" on its
  /dialogue/ page, or "Save and mark reviewed" after editing it there. That writes `review: {state, by, on, hash}` in the scene's front matter. If the words change
  afterwards the scene shows "Changed since review". Claude never sets `review` or copies a hash: only a person
  passes a script. Don't record voice or build cutscenes from a scene that isn't Reviewed.
- **Order:** missions sort by `fields.order`; scenes sort by the order their mission article links them.

## Pages

- `/dialogue/` hub: every scene in play order with lines, choices, flags and checks.
- `/dialogue/<slug>/`: the scene's words, editable where they stand (Jordan, Dec 28: no second window of condensed
  text). Click a line, direction, choice, place heading or bark and type; change the speaker or how it's said; add,
  delete and move lines. Conversations also have a Branch map, Play it, Flags, Checks, and Ink code for branches and
  flags. One draft per scene is kept in the browser with one Undo; Save commits the scene to main through the GitHub
  API, the same sign-in as the article editor. Until the site rebuilds, that browser shows what it saved.
- `/types/thread/`: the story threads tracker. Each thread is an article in `threads/` with one core `person`,
  the relationship it plays out in (`with`), the scenes that carry it (`planted_in`), `pays_off` (leave empty
  until Jordan has agreed it) and `status` (Planned, Planted, Growing, Resolved). Scene pages list the threads
  they have to carry. Move a thread to Planted once its moment is in a script.
- `/dialogue/consequences/`: every story flag, the choice that changes it and every place that checks
  it; the grid shows flags that carry from one scene into later ones.
- `/dialogue/guide/`: how to write Ink here, with a live example (nothing saves).

## Code

- `src/lib/dialogue.mjs`: no-dependency reader of our Ink: flow graph (knots, choices, gathers,
  diverts, loop-backs), VARs, sets, reads, line table, barks parser, game story builder. Runs in the
  build and in the browser. inkjs still compiles and plays; its errors win.
- `src/lib/dialogue-data.ts`: build-time index of all scenes, flags and the game story.
- `src/lib/convo-map.ts` (dagre layout), `convo-player.ts`, `convo-view.ts` (tabs + Ink code).
- `src/lib/script-rows.mjs`: a script as editable rows and back to text. An untouched line is written back exactly as it
  was. `script-editor.ts` draws the rows; `scene-store.ts` holds the draft, undo and save for the whole scene.

## Voice IDs

Every spoken line has a permanent ID in its `# vo:` tag, such as `GAB_OTR_001`: speaker, scene code, number.
It names the line's wav, face animation and subtitle in Unreal.

- **It stays with its line** when the words change, and is **never reused**, even after the line is cut.
- **Nobody types one.** The site's editors add missing IDs on save (`stampScene` in `src/lib/gh.ts`). In a clone,
  run `npm run voice` after editing a scene; `npm run voice -- --check` only reports. /admin and GitHub's own editor
  skip this: the hub then shows "without a voice ID" until the scene is saved on the site or the command is run.
- The rules live in `src/lib/voice-ids.mjs`. A line retyped without its tag gets its own ID back by comparing with
  the version before. A copied line gets a new ID. If a line changes speaker, the ID stays.
- Each scene's front matter holds `voice: {code, used}`: its own code, and the highest number given to each speaker.
  Don't edit it or lower a number. `OTR` belongs to Declan's pitch; "before Declan" kept its old `OTR` IDs and gets
  `OTB` for new lines.
- **Deleting a scene:** add its code to `RETIRED_CODES` in `src/lib/voice-ids.mjs`.
- In ```script blocks the tag goes at the end of the line, after `[trim]`. In bark tables it follows each quoted line.
  Sounds and notes in (brackets) are not lines and get no ID.
- One ID is one written line. A line that several voices share (the shared guard barks, "any of the three",
  "GABE and LU") has one ID, so its recordings need a suffix per voice. How to name those isn't decided.
- Shots use the same scene code: `# shot: GT1_010` in the scene whose voice code is `GT1`.
- Tests: `npm test`.

## For the game

- `/dialogue/voice-lines.json`: every scene and every spoken line (conversations, cutscenes and barks) with voice ID,
  speaker, direction, words, place, condition and review state. The file for Tony's planned import.
- `/ink/game.ink`: every conversation and cutscene in one Ink story. All VARs are hoisted to the top, so a flag set
  in one scene can be checked in any later one. Each scene starts at `scene_<slug_with_underscores>`.
  Cutscenes play straight through; scene headings carry `# slug` and trimmable lines `# optional`. Barks aren't in it,
  because the game picks them by trigger instead of playing them in order.
  Knot and flag names must be unique across the game; the hub's story checks flag clashes.
- `/ink/game.json`: the same, compiled by inkjs.
- `/dialogue/barks.csv`: one row per bark line (Name is the voice ID; Scene, Group, Trigger, Variant, Line, Speaker).
- `/dialogue/lines.csv`: every spoken line except barks, with voice ID, speaker, direction, where and condition.
- Unreal: Inkpot (MIT, The Chinese Room) is installed in the project and the story is imported as
  `/Game/Megavan/Dialogue/game`. Reimport that asset from `SourceArt/Dialogue/game.ink`; never import a
  second copy. Mission charts will take over running conversations (Dec 22): see the "Conversation player build" article.
