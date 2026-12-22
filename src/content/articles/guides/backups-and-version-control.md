---
title: "Backups and version control"
type: "guide"
canon: "Canon"
summary: "Diversion is the version control for the Unreal project; a full copy sits on Jordan's external E: drive; Saved/ folders are zipped to Drive. How to refresh each."
aliases: ["Backups", "Diversion"]
tags: ["studio", "unreal", "backups"]
fields: {"topic": "Backups", "applies_to": "MEGAVAN_5.9 Unreal project", "updated": "2026-12-13"}
related: ["Unreal working rules"]
decisions: [{"date": "2026-12-07", "text": "Full project copy goes to E:\\Unreal Project Backup (Jordan's external drive)."}, {"date": "2026-12-04", "text": "The GitHub LFS backup is retired; Diversion is the version control."}]
---
## The rule
Diversion (repo MEGAVAN, branch main) is the primary copy. Commit only when Jordan asks.

## Where the copies are
| Copy | What it holds | Notes |
|---|---|---|
| Diversion, repo MEGAVAN | The project, without Saved/ | In "Jordan Ivey's organization". Check it in the Diversion Desktop app; the app.diversion.dev web login is a different account with no repos. |
| E:\Unreal Project Backup\MEGAVAN_5.9 | Full copy (Dec 7: 28,325 files, 32.4 GB) without Intermediate, DerivedDataCache and .diversion | E: is Jordan's external USB drive. |
| E:\Unreal Project Backup\pre-pack-move_2026-12-08 | Copy before the Dec 8 pack move (9.4 GB) | |
| Drive > Project Megavan > Backups | Saved/HarbourBlockin and Saved/SplitRegression, zipped Dec 7 | Saved/ is not in Diversion. |

## Refreshing the E: copy
Close Unreal, then run robocopy /E with the same /XD exclusions (Intermediate, DerivedDataCache, .diversion). Never use /MIR or /PURGE. The full command is in the TDD hub, section 7.

## History
GitHub (Chaka015/MEGAVAN, Git LFS) held the project from Nov 21 until Jordan retired it on Dec 4.
