---
title: "Backers' pets in the game"
type: "gdd"
canon: "Proposed"
summary: "How early supporters could get their own cat or dog into the opening pier: a photo board that holds everyone, plus twelve pets modelled from photos. Costs measured on Jordan's three pets, and the AI rules of the crowdfunding sites."
aliases: ["Backer pets", "Pet rewards", "Pet board", "Kickstarter pets"]
tags: ["design", "prologue", "pier", "studio"]
fields: {"doc": "GDD", "area": "Funding and community", "part_of": "[[Game design (GDD)]]", "order": 720, "updated": "2026-12-31"}
related: ["People you pass on the pier", "GDD: Open design questions", "AI 3D models: Meshy and Tripo"]
source: "Jordan's idea, Dec 31, 2026; the system is Claude's proposal"
decisions: [{"date": "2026-12-31", "text": "Backers' pets are added to the Kickstarter and funding options. An option, not a promise: prices and numbers are still open.", "quote": "this is great - add this to a kickstarter/funding option - codex and miros"}]
gallery: [{"src": "/images/backer-pets/two-ways-in.jpg", "caption": "Rough sketch: everyone's photo on a pet board, and a few pets modelled on the pier.", "kind": "concept", "status": "Exploration", "date": "2026-12-31", "source": "/mnt/project-files/backer-pets/two-ways-in.jpg"}]
---
**A Kickstarter and funding option, and the idea is Jordan's** (Dec 31, 2026): early supporters send a picture of their cat or dog, and it appears in a particular spot at the beginning of the game. Jordan likes this plan and added it to the funding options the same day. The numbers below are still proposals. Nothing is built, promised or announced.

## Two ways in
1. **Everyone: the pet board.** A board of instant photos on the pier with each pet's name. The backer's real photo is used, so it needs no 3D work and no AI. It is one flat object, so hundreds of photos fit at very little cost to the game.
2. **Twelve backers: their pet on the pier.** Modelled from photos like Jordan's three. About four fixed spots, with different pets on each new game, so the pier doesn't fill up. Backers can choose their own pet in the settings so it always shows in their copy.

Twelve is a judgement, not a measured limit. Four extra pets at once still need a frame time test: the pier ran at 17 to 25 ms in the editor when measured in late December.

## What a modelled pet takes
Measured on Jordan's two cats and dog on Dec 31, 2026:

| | Measured |
|---|---|
| Credits | 183 for three (248 down to 65), so about 61 each, with one retry |
| Time | About 3 hours for all three, from photos to the last fix in the pier, with Jordan answering at once |
| By hand | Markings painted from the photos, eyes, whiskers, fur, a small skeleton, an idle, a check in the real light |
| Weight | 38,500 to 48,800 triangles up close, with two lighter versions |

- At C$28 for 1,000 credits, that is about C$2 of credits a pet. The hand work is the real cost, and waiting for owners will stretch it.
- **Without Meshy:** pay for a single month when the batch is due, or repaint a few cat and dog bodies we already have. Don't use Meshy's free plan: its models need a public credit and anyone may reuse them.

## Steps for each pet
1. The backer sends a front, a side and a back photo, the pet's name and anything special, such as a missing eye.
2. They sign a short permission.
3. We crop out people and rooms, then model the pet.
4. The owner sees it beside the photo and gets one round of changes.
5. It goes in the game, and they get a picture and a short clip to share.

**The permission** should say that they own or may use the photo, that we may use the pet in the game and its trailers for good, that we may turn a photo down, and that AI tools help make the model. Remove location data from photos and delete the originals when done. Meshy may train on uploads unless we email them to opt out, so opt out first. Have a lawyer check the wording.

## AI rules (checked Dec 31, 2026)
| Site | Rule |
|---|---|
| [Kickstarter](https://updates.kickstarter.com/introducing-our-new-ai-policy/) | Allowed. The page must say what is AI-made and what is original |
| [BackerKit](https://help.backerkit.com/article/862-backerkit-ai-policy) | Not allowed in the campaign or the finished product (page updated Dec 16, 2026) |
| [Gamefound](https://icv2.com/articles/news/view/61734/gamefound-updates-terms-service-require-ai-usage-disclosure) | Must be disclosed before pledging starts (reported Feb 2026) |
| [Steam](https://www.pcgamer.com/software/ai/steam-updates-ai-disclosure-form-to-specify-that-its-focused-on-ai-generated-content-that-is-consumed-by-players-not-efficiency-tools-used-behind-the-scenes/) | AI-made content that players see must be disclosed, marketing included |

These cover the whole game, not only pets. A [preprint on 35,832 Kickstarter projects](https://arxiv.org/pdf/2602.15698) (not peer reviewed) found that AI-related projects raised 39.8% less after disclosure became compulsory. Clear, honest disclosure softened the drop. It covers all kinds of projects, not games alone.

## An earlier example
[Buck](https://operationrainfall.com/2014/05/08/buck-kickstarter/) (Kickstarter, 2014) sold this in steps: A$45 for a photo and sketch in the credits, A$200 for the pet in the background, A$350 for a pet you can talk to.

## Open
- Prices, and the final number of modelled pets.
- Where the board hangs, and who in the world keeps it.

## On Miro
- A reward card beside the Kickstarter campaign on the [Terminal City Roadmap to Launch](https://miro.com/app/board/uXjVEG3wwJI=/).
- A page beside "12 The ask" on the [Megavan board](https://miro.com/app/board/uXjVEIc4HjA=/).
