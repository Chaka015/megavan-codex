---
title: "ElevenLabs voice setup"
type: "guide"
canon: "Canon"
summary: "How ElevenLabs (AI voices) is set up for Megavan: where the key lives, how Claude calls it, what the account allows, and the rules before any voice line is made."
aliases: ["ElevenLabs", "AI voices", "Temp voices", "Temp VO"]
tags: ["studio", "audio", "voice", "claude", "tools"]
fields: {"topic": "ElevenLabs", "applies_to": "Claude's cloud sessions in the Megavan project; temp VO", "updated": "2026-12-26"}
related: ["How we work", "Unreal working rules"]
decisions: [{"date": "2026-12-21", "text": "ElevenLabs is set up early, for later. Jordan designs the voices himself in the ElevenLabs app first; Claude automates the voice work after that.", "quote": "just early setup for down the road. i'll need to use the app to design what i'll need to get rolling then we can auto do the work later..."}, {"date": "2026-12-21", "text": "No voice lines are made from the scripts until they have been reviewed by a person; none of them have been yet."}, {"date": "2026-12-26", "text": "Character voices are guided by the character's species.", "quote": "make sure when we're creating characters, we're looking at their species for guidence"}, {"date": "2026-12-28", "text": "Temp voices may be recorded for the docks lines Jordan hasn't reviewed yet. Any line that changes later is redone.", "quote": "yes you can"}]
---
## What it's for
Temp character voices (temp VO) for the prologue blockout, later. Nothing is generated yet. Jordan designs the voices in the ElevenLabs app first; after that Claude can make the lines in bulk.

## Rules
- **Species first:** before making or changing a character's voice with any tool, read that character's page and their people's page, and let the species guide the voice (Jordan, Dec 26). If the Codex gives no species, ask.
- No voice lines from a script until a person has reviewed that script (its review state on /dialogue/ says so). Exception, from Jordan on Dec 28: the docks scenes may get temp voices before review, and lines that change are redone. This doesn't mark them as reviewed.
- Ask Jordan before any test request or anything that spends characters.
- The API key is never pasted in chat, never written in a file in a repo, and never put in Unreal or Diversion.

## How it's set up (Dec 21)
- **Account:** Jordan's ElevenLabs account, free tier: 10,000 characters a month and 3 custom voice slots (all 3 were in use on Dec 21). Bigger runs will need a paid plan; that's Jordan's call.
- **Where the key lives:** in the Megavan project's Claude cloud environment ("Default"), as a network secret: type Bearer, allowed website `api.elevenlabs.io`, header name `xi-api-key`, empty prefix. The environment's network allowlist includes `api.elevenlabs.io` and `elevenlabs.io`.
- **How Claude calls it:** the network proxy adds the real key to every request to api.elevenlabs.io, so code and the CLI only need a dummy key (for example `ELEVENLABS_API_KEY=sk_` followed by 48 zeros in a temp `.env`). Never print or open a real key.
- **Check it works:** `npx -y @elevenlabs/cli@latest onboard check --env-path <temp folder>/.env`. On Dec 21 this passed in the same session the secret was saved in, with no restart.
- **Tools:** the ElevenLabs CLI (`npx -y @elevenlabs/cli@latest`), the SDKs (`@elevenlabs/elevenlabs-js` or Python `elevenlabs`), and ElevenLabs' own agent skills (`onboard skills <folder>`), to read before writing voice code.

## Not set up
- Nothing on Jordan's PC or in the Unreal project.
