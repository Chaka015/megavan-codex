---
title: "Brunhold"
type: "brand"
canon: "Canon"
summary: "Independent dwarf brewers with no family clan behind them. They make the Flying Otter's house stout."
aliases: ["Brunhold stout", "Gravik stout"]
tags: ["brands", "dwarves"]
fields: {"owner": "Independent dwarves, no family clan", "products": "Beer, including the Flying Otter's house stout"}
related: ["The Flying Otter", "Dwarves", "Gravik", "Lumarite"]
source: "Jordan, Dec 21 2026 (project chat); Brand Bible, section 4 and Dec 1 change"
source_url: "https://docs.google.com/document/d/1QHlHCjRbOSCH54vRCj-wzq21ikvVQHDcZM2PEQgsA1A"
relations: [{"to": "The Flying Otter", "kind": "ally", "note": "the house beer"}]
gallery: [{"src": "/images/brunhold/logo-sheet.jpg", "caption": "The Brunhold Dwarf Stout logo: full colour, the simpler screen version, and one colour", "kind": "logo", "status": "Approved", "date": "2026-12-21", "source": "Design page https://claude.ai/artifact/BM9i6CAJNCW5BrFccwo4C5; masters and scripts in /mnt/project-files/brunhold/. Jordan approved it Dec 21, 7:52 PM PT."}, {"src": "/images/brunhold/label-bottle-screens.jpg", "caption": "The logo as a label, on a bottle, and on a 4:9 and a 4:3 screen at night in rain. The bottle and screens are mock-ups.", "kind": "sheet", "status": "Working", "date": "2026-12-21", "source": "Design page https://claude.ai/artifact/BM9i6CAJNCW5BrFccwo4C5; masters and scripts in /mnt/project-files/brunhold/. Jordan approved it Dec 21, 7:52 PM PT."}, {"src": "/images/brunhold/advert-sheet.jpg", "caption": "The Brunhold adverts in all six screen formats: video wall, column, single tube, message strip, video board and booth hologram", "kind": "sheet", "status": "Approved", "date": "2026-12-21", "source": "Design page https://claude.ai/artifact/BM9i6CAJNCW5BrFccwo4C5; SVGs and game-size PNGs in /mnt/project-files/brunhold/ads/ (script brunhold/tools/ads.py). Jordan approved it Dec 21, 8:44 PM PT."}, {"src": "/images/brunhold/packaging-sheet.jpg", "caption": "The Brunhold can, bottle, neck band, cap and case, with the flat art for each", "kind": "sheet", "status": "Approved", "date": "2026-12-21", "source": "Design page https://claude.ai/artifact/BM9i6CAJNCW5BrFccwo4C5; Flat art in /mnt/project-files/brunhold/packaging/ (script brunhold/tools/pack.py). Jordan approved it Dec 21, 8:44 PM PT."}, {"src": "/images/brunhold/advert-sheet-r2.jpg", "caption": "Brunhold's approved adverts redrawn in the approved lamp board look: the wall and column are one board each. The wall has finer lamps and its words are set closer together. Approved by Jordan, Dec 23.", "kind": "sheet", "status": "Approved", "date": "2026-12-23", "source": "Project files: ad-screens/brand-sheets/r2/ (script ad-screens/tools/brand_sheets_r2.py)"}]
decisions: [{"date": "2026-12-23", "text": "Brunhold's advert sheet approved: the wall board has 192 x 144 lamps so its words can be read. This approves the art, not any spot in a level.", "quote": "Approved"}, {"date": "2026-12-21", "text": "Brunhold's adverts in all six screen formats, and the can, bottle and case art, are approved as shown on their two sheets.", "quote": "all approved."}, {"date": "2026-12-21", "text": "Brunhold's logo is the arched-top label in cobalt and amber, with DWARF STOUT on the banner.", "quote": "c / approved"}, {"date": "2026-12-21", "text": "No brown on Brunhold: it has to look good on giant screens.", "quote": "I don't want the brown. it's ugly. it won't look good on giant screens."}]
---
Brunhold are brewers. They make beer, they have no family clan behind them, and they are independent dwarves (Jordan, Dec 21). Everything else about them is still to be decided.

Their stout is [[The Flying Otter]]'s house beer and is on tap there (decided Dec 1, when it was still Gravik stout). It gets a mention in the prologue dialogue.

## Look
The logo is approved (Jordan, Dec 21; see the gallery): an arched-top label with the name in old-style blackletter, INDEPENDENT BREWERS on an arc above a small hop, and DWARF STOUT on a banner across the lower part.

| Part | Colour |
|---|---|
| Field | Cobalt #1540D8 in print, #2456F0 on lit screens |
| Banner, rings, hop | Amber #FFB31A |
| Name and rim | Cream #FFF4DC |
| Banner words and shading | Navy #0A1F78, #071B6B |

- No brown anywhere (Jordan, Dec 21).
- Screens use the simpler version: no INDEPENDENT BREWERS line, no thin inner ring, a bigger hop. Those details vanish at a distance.
- The hop stays small and inside the label (Jordan, Dec 21).

Vector logos (SVG masters): [colour](/images/brunhold/logo-colour.svg), [screen](/images/brunhold/logo-screen.svg) and [one colour](/images/brunhold/logo.svg). The lettering is set in two open-licence fonts for now (UnifrakturMaguntia and IM Fell English SC); redrawing the name as Brunhold's own lettering is still to do.

## Adverts
Approved Dec 21. One idea runs across every screen: a cold pint of stout lit from behind by the logo's arch. The sizes and rules are in [[GDD: Screen ad formats]].

| Format | What it shows |
|---|---|
| Wall board | The pint, BRUNHOLD and DWARF STOUT |
| Column | The name at the top, the pint below |
| Single tube | The full message, for reading up close |
| Message strip | BRUNHOLD ON ICE in amber dots |
| Video board | Just the pint and the name |
| Booth hologram | The B in its arch, no words |

The wall and the column are each one lamp board now, not stacked tubes (Jordan, Dec 22). The sheet in the gallery draws the wall board with 192 x 144 lamps, about as fine as the column, because its small words couldn't be read at 96 x 72. Jordan approved this on Dec 23. The Unreal version still has 96 x 72 and needs updating.

## Packaging
Approved Dec 21.
- **Can:** a big B in the amber arch, with the name and banner below. 355 ml.
- **Bottle:** near-black glass (never brown), an arched label, a neck band and a B cap. 341 ml.
- **Case:** 24 bottles. The name runs down the long side, the pint is on the end and the B is on top.

## Renamed from Gravik stout
Until Dec 21 the house beer was Gravik stout, made by the Gravik clan with a bronze chevron label. Jordan took beer away from [[Gravik]], who are now only metals, and gave the stout to a different set of dwarves. He picked the name Brunhold from a shortlist the same day; it was suggested for its root, "brown", which suits a dark beer. The old bronze chevron label was a Gravik clan mark, so Brunhold does not use it.

The script now says Brunhold where it means the beer (Dec 21, at Jordan's ask): [[The Flying Otter: Declan's pitch]] ("Another Brunhold, Carrick."), and the drafts The glow and the late news and The Flying Otter, before Declan.

The GARRET'S BOTTLES kiosk on the [[Victoria harbourfront]] now reads BRUNHOLD ON ICE (locked Dec 21; it was GRAVIK ON ICE). [[The Fairfield]]'s screen no longer shows a beer: that spot is now an ad for [[Gravik Metals Consolidated]].

## Open
- Dwarf clans take in outsiders who swear the clan's oath (Jordan, Dec 21), so Brunhold's dwarves are ones who have sworn to no clan. Why they never swore is open.
- Where they brew, who runs it, and how big they are.
- Whether they make anything besides the stout.
