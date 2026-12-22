---
title: "Dev Log routine"
type: "guide"
canon: "Canon"
summary: "How the nightly Megavan Dev Log run works: when it fires, where the day's work is found, and its known quirks."
aliases: ["Dev log run"]
tags: ["studio", "claude", "dev-log"]
fields: {"topic": "Dev Log", "applies_to": "The nightly Claude run", "updated": "2026-12-10"}
related: ["How we work", "Source of truth"]
source: "Megavan Dev Log"
source_url: "https://docs.google.com/document/d/1Qfi_5zLP1WmvRhK0KFtS7NALHvpEtTkIWO-MdeX_lAg/edit"
decisions: [{"date": "2026-11-30", "text": "A daily team-internal Dev Log in a Google Doc (docs > 00 Start Here), updated every night: a one-page Summary tab plus a tab per month, newest entry on top, crediting who did what, with screenshots."}]
---
## The rule
Every night the Dev Log gets one entry for the day: what was built, decisions, blockers and next up, credited to who did it, with pictures.

## Details
- The run fires about 23:05 Vancouver time (07:05 UTC), so the day is the Vancouver date that is ending.
- Sources for the day: this project's threads (active since 08:00 UTC that day), the Codex change log and Decisions page, and Drive docs > 04 Claude Logs.
- Diversion commit numbers come from thread reports; an unattended run can't sign in to Diversion, so mark it as not checked.
- Images: copy a capture into the Dev Log Images folder and embed it. Drive create_file refuses files under /mnt/project-files; copy to a scratch folder first (a 1600 px JPEG is fine).
- Summary week paragraphs inserted at the end of the "Highlights by week" heading inherit the heading style; restyle them afterwards.
- Known gap: there is no entry for Sat Dec 5.
