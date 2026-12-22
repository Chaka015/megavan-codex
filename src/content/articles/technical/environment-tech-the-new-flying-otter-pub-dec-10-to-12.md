---
title: "Environment tech: The new Flying Otter pub (Dec 10 to 12)"
type: "tdd"
canon: "Canon"
summary: "State: parked on Dec 12, committed in dv.commit.40. This pub replaces the stilts bar, so the older notes above on the Otter's interior, stairs and lighting are history. The old Otter actors are hidden in place in..."
tags: ["technical"]
fields: {"doc": "TDD", "area": "Levels and materials", "part_of": "[[Environment tech: Victoria pier backdrop (LVL_MV_Prologue_Pier)]]", "order": 508, "updated": "2026-12-21"}
related: ["Environment tech: Victoria pier backdrop (LVL_MV_Prologue_Pier)"]
source: "Moved from Google Docs on Dec 21, 2026 (Jordan: the Codex holds everything, GDD and TDD included)"
source_url: "https://docs.google.com/document/d/1CKhwt20tsQaDL0g99PBu49N7Sho7AffYSxnxfpbo3a0/edit"
---
* State: parked on Dec 12, committed in dv.commit.40. This pub replaces the stilts bar, so the older notes above on the Otter's interior, stairs and lighting are history. The old Otter actors are hidden in place in Otter\_Pub\_Shell/\_Retired.  
* Shell: a two-storey shiplap pub on the pier deck, 37 x 18 m, with its front to Wharf St, a covered balcony, an outside stair and the neon otter over the roof sign. Assets are in /Game/Megavan/Environment/OtterPubShell (interior kit in its Interior folders), with M\_OTP\_\* and MI\_OTP\_\* materials. The whole pub moved \+600 in X after the Dec 11 dressing pass, so pub coordinates in the Dec 10 and 11 logs are 600 short. The ground floor is at z 100 and the upper floor plate at z 625, with no inner stair yet.  
* People: 16 seated patrons (HB\_Otter\_Patron\_\*) are basic stand-ins on SKM\_UEFN\_Mannequin, coloured per actor. Orc\_Bartender stands behind the counter on AS\_OTP\_Bartender\_Idle. Gabe\_Player starts at his stool, (-4112, 6755). The story cast in the pub is hidden in game with collision off, not deleted.  
* Rain: M\_MV\_RainStreaks\_PubMask keeps the inside dry. If the pub moves again, change its PubMin and PubMax parameters to match.  
* Meshes: keep Nanite off on the long, thin pub kit pieces. Its position precision made their edges ragged.  
* Open on the pub: the bartender uses Ray's MetaHuman and needs his own look; Gabe has no sitting pose; the hidden cast needs re-staging; HB\_Otter\_Fence\_A stands about 1 m off the deck edge.
