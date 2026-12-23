---
title: "GDD: Screen ad formats"
type: "gdd"
canon: "Canon"
summary: "The seven outdoor ad formats any in-world company can use around the game (pier, docks, later Mega Van): sizes, picture shapes, textures, read distances and brightness caps. Sizes approved by Jordan Dec 21, look approved Dec 22."
tags: ["design", "art", "signs", "screens"]
fields: {"doc": "GDD", "area": "Whole game", "part_of": "[[Game design (GDD)]]", "order": 260, "updated": "2026-12-23"}
related: ["Game design (GDD)", "Signs and names register", "Art direction rules", "Brunhold", "Second Shift", "HARBOUR 11", "Lookalong"]
source: "Thread \"Design Brunhold logo and screen ads\", Dec 21 2026; sheet in project files brunhold/screen-sizes/"
decisions: [{"date": "2026-12-23", "text": "Fairlead gets two spots on the pier: a small TV on the newsstand by the Otter and a column outside the Cormorant Diner.", "quote": "Sure."}, {"date": "2026-12-23", "text": "The redrawn advert sheets are approved, with the wall board at 192 x 144 small lamps so its smaller words can be read.", "quote": "Approved"}, {"date": "2026-12-23", "text": "The first five adverts go in the pier level, two of them on rooftops: Lookalong's lamp board and Brunhold's lit sign. So the big street signs may stand on the roofs of low buildings.", "quote": "Place all five (chosen on a decision card)"}, {"date": "2026-12-22", "text": "The look of the advert screens is approved: lamp boards with visible lamps, chasing border bulbs, a lit painted sign with neon, a bulb message strip, TVs in a shop window, and a one-piece lamp column.", "quote": "that works real well. that's the look."}, {"date": "2026-12-22", "text": "Anything stacked is one lamp board, not stacked tubes. Smaller boards can carry finer lamps and more detail.", "quote": "i don't like this - if it's stacked it should be more a lamp board. maybe smaller ones can be a little moredetailed."}, {"date": "2026-12-22", "text": "No adverts anywhere on the Pacific Crown Security property at the docks. Adverts belong downtown.", "quote": "no logic to the placement here - no adverts should be anywhere on the propety here. it's pac crown sec. not downtown."}, {"date": "2026-12-22", "text": "The screens look like 1990 Times Square and Blade Runner: older tech, with the individual dots visible up close. The clunky lamp board in the Lookalong mockup is the look to match.", "quote": "think more 1990 times square or blade runner - i like the way you can see the individual dots up close - that older tech."}, {"date": "2026-12-22", "text": "Getting the adverts into the game comes first, to help set the vibe. Every brand needs its prop visuals and its screen adverts.", "quote": "i want adverts in game asap to help establish vibe"}, {"date": "2026-12-21", "text": "The billboards will be animated later. Not yet.", "quote": "approved. tho we'll want to animate our billboards later - this is great."}, {"date": "2026-12-21", "text": "The six screen ad formats are approved as the set for in-world adverts, and go in the Codex and GDD.", "quote": "ad formats approved. mark for add in codex/gdd."}, {"date": "2026-12-21", "text": "The ad screens are outdoor signs (the CRT video wall included), not indoor ones.", "quote": "these are menat to be very much outdoors"}]
gallery: [{"src": "/images/gdd-screen-ad-formats/fairlead-two-spots.jpg", "caption": "Fairlead at the newsstand and outside the Cormorant Diner (mockups over game captures)", "kind": "concept", "status": "Approved", "date": "2026-12-23", "source": "Project files: ad-screens/placements-fairlead/"}, {"src": "/images/gdd-screen-ad-formats/five-spots-in-unreal.jpg", "caption": "The five approved spots, tried out in Unreal at night in the rain", "kind": "capture", "status": "Approved", "date": "2026-12-23", "source": "Project files: ad-screens/five-spots-in-unreal.jpg"}, {"src": "/images/gdd-screen-ad-formats/approved-look-r3.jpg", "caption": "The approved look, near and far. The look is approved; the spots have since moved, see the five approved spots", "kind": "sheet", "status": "Approved", "date": "2026-12-22", "source": "Project files: ad-screens/housings/advert-screens-round-3.png"}, {"src": "/images/gdd-screen-ad-formats/second-shift-lamp-column.jpg", "caption": "The column as one tall lamp board, 72 x 162 small lamps, with Second Shift's advert", "kind": "concept", "status": "Approved", "date": "2026-12-22", "source": "Project files: ad-screens/housings/second-shift-lamp-column.png"}, {"src": "/images/gdd-screen-ad-formats/screen-ad-size-set-r3.jpg", "caption": "The size set approved on Dec 21. The sizes stand; the stacked tubes in formats 1 and 2 have since become lamp boards: the three fixed skyline screens for scale, the six street formats beside a 1.8 m person, and the spec table", "kind": "sheet", "status": "Approved", "date": "2026-12-21", "source": "Project files: brunhold/screen-sizes/screen-size-set-r3.png (script brunhold/tools/sizeboard_r3.py)"}]
---
A reusable set of digital advert formats for dispersal through the game. They belong to no brand: any in-world company can run a campaign on them. [[Brunhold]] is the first to use them; its adverts in all six formats were approved on Dec 21, and [[Second Shift]]'s followed the same day. [[HARBOUR 11]]'s were approved on Dec 22. Every format is a 1989 machine with a real light source, built for outdoors in the rain (Jordan, Dec 21). Full-colour LED walls did not exist yet.

## The formats
| Format | Size | Picture shape | Texture to author | Read distance and copy | Brightness cap (x Otter sign) | Where |
|---|---|---|---|---|---|---|
| 1 Wall board (was the CRT video wall) | One lamp board, 1.8 x 1.4 m, 192 x 144 small lamps (about 9 mm each), in a steel weather cabinet with a rain hood | 4:3 | 1536 x 1152 | 5-40 m: picture, word, short line | 0.3 | Walls, frames, platforms |
| 2 Column | One tall lamp board on a post, 0.5 x 1.2 m, 72 x 162 small lamps | 4:9 (same as the Fairfield screens, so the art is shared) | 1024 x 2304 | 5-15 m: picture plus one word | 0.3 | Posts, platforms, gates |
| 3 Single tube | 20-inch CRT in a steel hood | 4:3 | 800 x 600 | 1-8 m: picture, a line, small print | 0.2 | Kiosks, booths, shelters, canteens |
| 4 LED message strip | Dot matrix, 2.88 x 0.18 m | 16:1, text only | One line of copy as 1-bit dots | 2-30 m: one line, about 24 letters, scrolling | 0.25 | Kiosk tops, platforms, other bars (never the Flying Otter) |
| 5 Video board | Lamp-cell board, 6 x 4.5 m, on a steel frame | 4:3 (shares the tube art) | 1536 x 1152 | 30-120 m: picture plus one word | 0.3, judged by area too | A rare landmark: one or two hero spots, on a wall with no windows to cover or on the roof of a low street building |
| 6 Booth hologram | Crude one-colour mark, 0.8 x 0.8 m, from the booth kit's projector | Square, mark only | 512 x 512 one-colour mark | 2-20 m: the logo, no words | 0.2 | At most three vendor pockets (Dec 9) |
| 7 Lit painted sign | Backlit panel, 5.2 x 3.9 m, with a neon outline and chasing border bulbs | 4:3 | 1024 x 1024 | 30-120 m: the logo and one line | 0.3, judged by area too | Rooftops and blank walls downtown |

One campaign is two pictures (4:3 and 4:9), one line of copy and the logo.

## Rules
- No adverts on the Pacific Crown Security property at the docks (Jordan, Dec 22). Adverts go where someone would pay for them and people walk past: downtown and the pier.
- Dots show up close and blend into a picture from far away (Jordan, Dec 22). Never smooth them out to hide a shimmer; fix the shimmer another way.
- The three skyline screens (the Fairfield pair, Block 7 and HARBOUR 11) stay capped at three and keep their owners; see [[Signs and names register]]. A street sign on the roof of a five-storey building is not a fourth skyline screen: it stays low, and the clock tower stays the main thing on the skyline.
- A sign never covers windows. Where a front has no blank wall, the sign goes on the roof on a steel frame.
- At gameplay distance a screen reads as a picture plus one short word; no currency symbols.
- The Flying Otter's TVs show news only, with no sponsors (Dec 1), so no ads there.
- 1989 look: tubes have scanlines, curved glass, and may roll or flicker; lamp boards show every lamp, a few dead ones, thin seams between panels, low resolution and slow cuts; the LED strip is amber by choice for the palette (red was the 1989 norm; no blue or white LEDs).
- Textures are authored at the face's shape and imported with power-of-two padding so they still mip. One emissive material covers the tubes (red, green and blue dots, scanlines), and one covers every lamp board and the message strip.
- Save each picture ad in separate layers (background, face, food, lettering) as well as flat, so it can be animated later without redrawing. Second Shift's are done; Brunhold's are not layered yet.
- Owners: the Lead Writer writes the copy, the Graphic Designer lays out each brand's art, the Art Director reviews, and Environment Art places. Placements are shown to Jordan before anything goes in Unreal.

## The first five spots (approved Dec 23)
| Advert | Where | Why there |
|---|---|---|
| [[Lookalong]] lamp board, 7.5 x 5.6 m | Roof of Beacon Hill Savings & Trust, on the city row | Seen by everyone on the pier and the Otter's deck |
| [[Brunhold]] lit sign, 5.7 x 4.3 m | Roof of the Kingston building beside it | Beer, facing a street of bars and diners |
| [[HARBOUR 11]] on five TVs | The window of Kingston Radio & TV Repair | A repair shop leaves its sets on |
| [[Second Shift]] column | The kerb of the pier market | Hot noodles, beside the food stalls |
| [[Brunhold]] message strip and small TV | A market wagon two along from REPAIRS | Sells what the wagon pours |

## Fairlead's two spots (approved Dec 23, not placed yet)
| Advert | Where | Why there |
|---|---|---|
| [[Fairlead]] small TV | A bracket on the side of the newsstand by the Otter | People buy cigarettes and papers here |
| [[Fairlead]] column | The pavement outside the Cormorant Diner, by the shuttered bay | Open all night; people step out to smoke |

Which adverts rotate on which screen is still a proposal: Jordan will go through that plan later.

The screens and housings are in Unreal under `/Game/Megavan/Props/AdScreens`. The five were placed and saved in `LVL_MV_Prologue_Pier` on Dec 23 as actors named `HB_Ad_*`, and their border bulbs chase in Play (not committed to Diversion yet); `place_ad_screens.py` in the source folder `SourceArt/AdScreens/Dec22_r2` can check them or take them out. Import only with a blank level open: building the materials with the pier open crashed Unreal once.

## Open
- The finer wall board is in Unreal but not placed. In a test at 10 m it shows a grid of darker squares (moiré); fix that before placing one, without smoothing the dots up close.
- Animating the billboards: what moves, and how many frames. Jordan wants this later.
- The Gravik Metals ad for the Fairfield screen still needs artwork; it uses the 4:9 shape.
