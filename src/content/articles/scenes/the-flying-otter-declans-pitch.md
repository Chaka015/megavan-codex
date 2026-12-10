---
title: "The Flying Otter: Declan's pitch"
type: scene
canon: Proposed
summary: "Format example for dialogue trees: Declan pitches Gabe in the bar. Two lines are Jordan's; the rest are placeholders for the Lead Writer to replace."
tags: ["prologue", "example"]
fields:
  mission: "[[Prologue: the pier]]"
  kind: dialogue tree
  location: "[[The Flying Otter]]"
  cast: "[[Gabe]], [[Declan]]"
  status: Idea
---
## Overview

Declan turns up at [[The Flying Otter]] after a long silence and pitches Gabe a rushed job. He tells Gabe the decker they had lined up fell out of a window, and that Wren saw it. The story is a cover. Wren and Lu wait outside, so Declan is alone with Gabe.

This page is a **format example** for Ink. Gabe's wary line and Declan's "Fair enough, listen up" come from Jordan's prologue notes. Every other line, and the choices, are placeholders.

## Dialogue tree

```ink
VAR wary = 0
-> bar

== bar ==
Declan slides into the booth like he never left.
DECLAN: Gabe. You look good. # vo: DEC_PRO_001
* [Warm] GABE: Declan. Good to see you. # vo: GAB_PRO_001
* [Wary] GABE: It's great to see you, Declan, but it's been a long time. This is a little weird. # vo: GAB_PRO_002
  ~ wary = 1
- Declan leans in closer.
DECLAN: Fair enough. Listen up. # vo: DEC_PRO_002
-> pitch

== pitch ==
DECLAN: Placeholder: we had a decker lined up. He went out a window an hour ago.
* [Ask how] GABE: Placeholder: went out, or got put out?
  DECLAN: Placeholder: Wren saw it. Ask her.
* [Ask about the job] GABE: Placeholder: what's the job?
- {wary: GABE: Placeholder: I'm listening. Not promising.}
DECLAN: Placeholder: a plane leaves tonight.
-> END
```

## Production

Status: Idea. Placeholder lines need the Lead Writer. The `# vo:` tags show how each line would map to a voice file.
