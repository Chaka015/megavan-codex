---
title: "Late news on the bar TV"
type: "build"
canon: "Draft"
summary: "What the Otter's TV shows after the glow: painted stills of an anchor, a reporter at the pier and a fishing skipper, cut to the agreed late news words. Approved by Jordan as the sequence for now; nothing needs to move yet."
aliases: ["Late news segment", "TV news segment", "Bar TV footage"]
tags: ["production", "cinematics", "prologue", "screens"]
fields: {"area": "Prologue: the pier", "level": "None yet. The Otter's TVs are in the pier level", "status": "Looks approved. Stills are the sequence for now and are timed to the words. Not in Unreal", "lead": "Graphic Designer and Cinematics Leads (Claude); Art Director reviewed", "updated": "2026-12-26"}
related: ["Opening seafloor shot", "HARBOUR 11", "The glow and the late news", "Opening pier storyboards", "The glow"]
decisions: [{"date": "2026-12-26", "text": "The painted anchor and skipper are approved, and the painted stills are the TV sequence for now. Nothing on the TV needs to move for some time.", "quote": "that works - and again - for the video her we don't need anything moving for some time - we'll use this as the sequence"}]
gallery:
  - src: /images/late-news-on-the-bar-tv/sequence.jpg
    caption: "The eight pictures of the timed sequence, on the bar TV. The kraken headline and the weather card are HARBOUR 11's approved graphics."
    kind: concept
    status: Working
    date: 2026-12-26
    source: "project-files/seafloor-shot/tv-news/sequence/"
  - src: /images/late-news-on-the-bar-tv/people.jpg
    caption: "The anchor and the fishing skipper. Paintings, not game models. Both are invented people."
    kind: concept
    status: Approved
    date: 2026-12-26
    source: "project-files/seafloor-shot/tv-news/people/. Painted in Gemini to match the approved reporter; graphics, the skipper's cap colour and the mic's 11 are added by script."
  - src: /images/late-news-on-the-bar-tv/painted.jpg
    caption: "The six TV pictures with the painted people. The words on screen are suggestions."
    kind: concept
    status: Approved
    date: 2026-12-26
    source: "project-files/seafloor-shot/tv-news/people/"
  - src: /images/late-news-on-the-bar-tv/layouts.jpg
    caption: "Proposed: the six TV pictures in order. The anchor and skipper are drawing stand-ins, the reporter is the approved painting, and all words are suggestions. The anchor's strap here is wrong and has been redrawn."
    kind: concept
    status: Superseded
    date: 2026-12-25
    source: "project-files/seafloor-shot/tv-news/"
---
Jordan, Dec 25: "We need material to go on the tv from there on. But we can move to talking heads with pic In pic and speaking to someone else after." Asked whether the layout works, Jordan wrote "awesime" (Dec 25), read as a yes. On Dec 26 Jordan approved the two looks and made **the stills the sequence for now**. Don't build, animate or film anyone for the TV until Jordan asks.

## The sequence
Still pictures, cut to the agreed words. Only the tape grain moves, plus the glow, which is the slow turning clip made earlier. It comes in three clips.

**1. Opening, 31 s**, under NWS 020 to 060 of [[Opening pier storyboards]]. The opening stays its length.

| From | Picture | Heard |
|---|---|---|
| 0:00 | Glow | Fishing crews have talked about it for weeks |
| 0:06 | Anchor | Something on the seafloor. The cut falls just as the wide shot of the bar begins |
| 0:12 | Glow | Crews who passed over it |
| 0:17 | Anchor | Pacific Crown has closed those waters |
| 0:24 | Glow | Nothing, until Declan speaks |

**2. Interview, 1 min 15 s**, starts with [[The Flying Otter: Declan's pitch]]. Words: [[The late news, under Declan's pitch]].

| From | Picture | Heard |
|---|---|---|
| 0:00 | Anchor | We go live to the pier |
| 0:02 | Hand-over | Where one skipper says he went straight over it |
| 0:07 | Reporter | Thirty years at sea |
| 0:10 | Two people | What did you see? Nothing |
| 0:21 | Skipper | In at nine, then midnight. Three hours |
| 0:37 | Two people | Could you have fallen asleep? |
| 0:39 | Skipper | All three of us? Standing up? |
| 0:42 | Two people | The area is closed. Will you go back? |
| 0:55 | Skipper | A long wait, then "Boat's for sale." |
| 1:01 | Anchor | Thank you |
| 1:02 | Kraken headline | The driver on the swamp road |
| 1:09 | Weather card | Rain tonight. Rain tomorrow |

**3. Murmur, 30 s, repeats** until the pitch ends: glow, anchor, weather, 10 s each. The interview never plays twice.

The lengths are worked out from word counts, not recordings. The anchor's pace comes from the rough voice track; the reporter's and the skipper's are guesses. When the lines are recorded, put their lengths in `sequence/lengths.json` and run `sequence.py` again.

The kraken headline and weather card are [[HARBOUR 11]]'s approved graphics, resized to fit this set, with the headline's clock left off. Using them for the last two lines is Claude's pick.

## The two people

- **Anchor.** Twenty years of absurd stories, and he has never once smiled. Late fifties, dyed hair sprayed solid with grey at the temples, big metal glasses, camel suit, pale blue shirt, burgundy tie.
- **Skipper.** He has told nobody this story until tonight. Sixties, wind-burned, tired pale eyes, short grey beard, faded rust wool cap, worn ochre oilskin, cream roll-neck. The cap isn't navy because [[Declan]] wears a navy one. He is human because dwarves and orcs rarely go on the water, and his eyes don't glow.

Neither has a name.

## Open

- Names for the anchor and the skipper.
- The words on screen are suggestions. The anchor's strap now reads "Pacific Crown has closed those waters", because Pacific Crown closed them for the danger (Jordan, Dec 26). The older layout picture and the rough film still show the wrong strap, "No danger to the public".
- Putting it on the Otter's TVs. They are in the pier level, which is Tony's for now.

## If it has to move later

- The anchor and skipper are paintings, and the figures in the rough film are drawing stand-ins. None are game assets. The Art Director suggests ageing the anchor a little when he is built. The reporter already exists as a MetaHuman (see [[Prologue vehicles build]]).
- Likely route: film the final people in Unreal in a small set of their own, away from the pier level, then run the clips through the same tape treatment.
- The TV crops the picture to about x 36 to 1088 of 1280, so keep faces and words inside that.

## Files

`seafloor-shot/tv-news/sequence/`: `tv_opening.mp4`, `tv_interview.mp4`, `tv_murmur_loop.mp4` (clean, silent, 1280 x 960, 24 fps), `stills/`, `timing.csv` (every picture and line), and `late_news_review.mp4` with the lines written underneath. Made by `source/sequence.py`.

Older: `seafloor-shot/tv-news/`: the sheet, five stills, `late_news_rough.mp4` (silent), the Art Director's review, and the scripts in `source/`. The paintings and look sheet are in `people/`.
