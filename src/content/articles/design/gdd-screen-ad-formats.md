---
title: "GDD: Screen ad formats"
type: "gdd"
canon: "Canon"
summary: "The six outdoor digital ad formats any in-world company can use around the game (pier, docks, later Mega Van): sizes, picture shapes, textures, read distances and brightness caps. Approved by Jordan, Dec 21."
tags: ["design", "art", "signs", "screens"]
fields: {"doc": "GDD", "area": "Whole game", "part_of": "[[Game design (GDD)]]", "order": 260, "updated": "2026-12-22"}
related: ["Game design (GDD)", "Signs and names register", "Art direction rules", "Brunhold", "Second Shift", "HARBOUR 11", "Lookalong"]
source: "Thread \"Design Brunhold logo and screen ads\", Dec 21 2026; sheet in project files brunhold/screen-sizes/"
decisions: [{"date": "2026-12-22", "text": "No adverts anywhere on the Pacific Crown Security property at the docks. Adverts belong downtown.", "quote": "no logic to the placement here - no adverts should be anywhere on the propety here. it's pac crown sec. not downtown."}, {"date": "2026-12-22", "text": "The screens look like 1990 Times Square and Blade Runner: older tech, with the individual dots visible up close. The clunky lamp board in the Lookalong mockup is the look to match.", "quote": "think more 1990 times square or blade runner - i like the way you can see the individual dots up close - that older tech."}, {"date": "2026-12-22", "text": "Getting the adverts into the game comes first, to help set the vibe. Every brand needs its prop visuals and its screen adverts.", "quote": "i want adverts in game asap to help establish vibe"}, {"date": "2026-12-21", "text": "The billboards will be animated later. Not yet.", "quote": "approved. tho we'll want to animate our billboards later - this is great."}, {"date": "2026-12-21", "text": "The six screen ad formats are approved as the set for in-world adverts, and go in the Codex and GDD.", "quote": "ad formats approved. mark for add in codex/gdd."}, {"date": "2026-12-21", "text": "The ad screens are outdoor signs (the CRT video wall included), not indoor ones.", "quote": "these are menat to be very much outdoors"}]
gallery: [{"src": "/images/gdd-screen-ad-formats/screen-ad-size-set-r3.jpg", "caption": "The approved size set: the three fixed skyline screens for scale, the six street formats beside a 1.8 m person, and the spec table", "kind": "sheet", "status": "Approved", "date": "2026-12-21", "source": "Project files: brunhold/screen-sizes/screen-size-set-r3.png (script brunhold/tools/sizeboard_r3.py)"}]
---
A reusable set of digital advert formats for dispersal through the game. They belong to no brand: any in-world company can run a campaign on them. [[Brunhold]] is the first to use them; its adverts in all six formats were approved on Dec 21, and [[Second Shift]]'s followed the same day. [[HARBOUR 11]]'s were approved on Dec 22. Every format is a 1989 machine with a real light source, built for outdoors in the rain (Jordan, Dec 21). Full-colour LED walls did not exist yet.

## The formats
| Format | Size | Picture shape | Texture to author | Read distance and copy | Brightness cap (x Otter sign) | Where |
|---|---|---|---|---|---|---|
| 1 CRT video wall | 3 x 3 27-inch tubes, 1.8 x 1.4 m, in a steel weather cabinet with a rain hood | 4:3 | 1536 x 1152 (512 x 384 a tube) | 5-40 m: picture, word, short line | 0.3 | Walls, frames, platforms |
| 2 Column | Three 20-inch tubes stacked on a post, 0.5 x 1.2 m | 4:9 (same as the Fairfield screens, so the art is shared) | 1024 x 2304, with a safe zone per tube | 5-15 m: picture plus one word | 0.3 | Posts, platforms, gates |
| 3 Single tube | 20-inch CRT in a steel hood | 4:3 | 800 x 600 | 1-8 m: picture, a line, small print | 0.2 | Kiosks, booths, shelters, canteens |
| 4 LED message strip | Dot matrix, 2.88 x 0.18 m | 16:1, text only | One line of copy as 1-bit dots | 2-30 m: one line, about 24 letters, scrolling | 0.25 | Kiosk tops, platforms, other bars (never the Flying Otter) |
| 5 Video board | Lamp-cell board, 6 x 4.5 m, on a steel frame | 4:3 (shares the tube art) | 1536 x 1152 | 30-120 m: picture plus one word | 0.3, judged by area too | A rare landmark: one or two hero spots, below rooflines, out of the Otter's views |
| 6 Booth hologram | Crude one-colour mark, 0.8 x 0.8 m, from the booth kit's projector | Square, mark only | 512 x 512 one-colour mark | 2-20 m: the logo, no words | 0.2 | At most three vendor pockets (Dec 9) |

One campaign is two pictures (4:3 and 4:9), one line of copy and the logo.

## Rules
- No adverts on the Pacific Crown Security property at the docks (Jordan, Dec 22). Adverts go where someone would pay for them and people walk past: downtown and the pier.
- Dots show up close and blend into a picture from far away (Jordan, Dec 22). Never smooth them out to hide a shimmer; fix the shimmer another way.
- The three skyline screens (the Fairfield pair, Block 7 and HARBOUR 11) stay capped at three and keep their owners; see [[Signs and names register]]. The street video board sits below the roofline, so it is not a fourth skyline screen.
- At gameplay distance a screen reads as a picture plus one short word; no currency symbols.
- The Flying Otter's TVs show news only, with no sponsors (Dec 1), so no ads there.
- 1989 look: tubes have scanlines, curved glass, and may roll or flicker; video walls keep their black mullions and one weak tube; the lamp-cell board shows visible cells, low resolution and slow cuts; the LED strip is amber by choice for the palette (red was the 1989 norm; no blue or white LEDs).
- Textures are authored at the face's shape and imported with power-of-two padding so they still mip. One emissive material covers all tube formats (scanlines, curvature, rain on the glass), one the lamp-cell board, and one the dot-matrix strip.
- Save each picture ad in separate layers (background, face, food, lettering) as well as flat, so it can be animated later without redrawing. Second Shift's are done; Brunhold's are not layered yet.
- Owners: the Lead Writer writes the copy, the Graphic Designer lays out each brand's art, the Art Director reviews, and Environment Art places. Placements are shown to Jordan before anything goes in Unreal.

## Open
- Animating the billboards: what moves, and how many frames. Jordan wants this later.
- Placements: proposals for the pier and the city row across from it are being shown to Jordan. Nothing is placed yet.
- The Gravik Metals ad for the Fairfield screen still needs artwork; it uses the 4:9 shape.
