---
title: "Hero zone and poly budgets"
type: "guide"
canon: "Canon"
summary: "Inside Jordan's green box round the Flying Otter pier everything is AAA; outside it, mid-poly at best. Prop budgets: Hero 120k, Mid 25k, Low 5k triangles."
aliases: ["Quality zones", "Green box", "Poly budgets"]
tags: ["studio", "art", "rules", "pier"]
fields: {"topic": "Quality and budgets", "applies_to": "LVL_MV_Prologue_Pier and all props", "updated": "2026-12-21"}
related: ["Art direction rules", "Booth and cart upgrade", "The Flying Otter build"]
decisions: [{"date": "2026-12-21", "text": "The game ships with AAA-quality assets. Whether this replaces the mid-poly zone and the Dec 8 triangle budgets is still open. (9:34 PM PT)", "quote": "we need to upgrade the status of this project to a high quality game assets. AAA. that's what we're shipping as. we need to have assets that reflect that."}, {"date": "2026-12-10", "text": "Budgets are per mesh: up to 120k in the hero zone; skyline buildings 30-80k each."}, {"date": "2026-12-08", "text": "Prop poly budgets: Hero 120k triangles, Mid 25k, Low 5k. Nanite on Hero and Mid."}, {"date": "2026-12-08", "text": "Inside the green box (walk-and-talk and cinematics) everything must be AAA. Outside it, mid-poly at best.", "quote": "mid poly at best is needed"}, {"date": "2026-12-08", "text": "Booths keep their styles with variety, AAA or as close as free assets get; mid-poly minimum. No paid packs."}]
---
## The rule
**Dec 21:** Jordan set AAA as the quality we ship at, for the whole project. The zone and budgets below are from Dec 8 and still stand until Jordan says whether AAA replaces them.

The green box Jordan drew on Dec 8 is where the walk-and-talk and the cinematics happen, so everything inside it is AAA. Everything outside is seen from a distance and needs mid-poly at best.

## Where the box is
Mapped to the ground from Jordan's viewport (approximate, plus or minus 5 m) in LVL_MV_Prologue_Pier: corners (-7900, 17760), (-6830, 1665), (-2370, 15380), (-1740, 5800). In words: the Flying Otter pier and its deck, the water basin beside it, the red-lit pier to the north (Y about 15000) and the quay edge strip. Note the Otter moved X -2200 on Dec 9, closer to Wharf St.

Outside (mid-poly): the parking lots, Harbour Walk, parks, Quay Market, Ship Point, the Causeway and Belleville harbourfront strip, the city row.

The old kit booths on the hero edge (HB_WF_SW_Stall_0..3, HB_WF_SW_Booth_0/1 at the South Wedge corner, and HB_WF_Forecourt_CoffeeCart) were treated as hero; the SW booths have since been retired, so the forecourt coffee cart is the only hero booth left.

## Budgets
| Tier | Triangles | Nanite |
|---|---|---|
| Hero | 120k per mesh | Yes |
| Mid | 25k | Yes |
| Low | 5k | No |
| Skyline building | 30-80k each | |

Examples: the south wedge food truck counts as Mid (outside the box); a Pac kiosk is Low, a cruiser Mid, the harbour clock Low.

## Medium quality
Development runs at Medium quality (for example MetaHuman Assembly Quality Medium) until there's money for better machines (Nov 23).
