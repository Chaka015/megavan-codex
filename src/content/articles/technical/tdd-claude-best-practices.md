---
title: "TDD: Claude best practices"
type: "tdd"
canon: "Canon"
summary: "How to run Claude on Megavan so sessions stay on task and the plan's usage lasts. Section 5 holds the production rules every lead follows; this section is about working with Claude itself, and it applies to anyone on..."
tags: ["technical"]
fields: {"doc": "TDD", "area": "Whole game", "part_of": "[[Technical design (TDD)]]", "order": 1000, "updated": "2026-12-21"}
related: ["Technical design (TDD)"]
source: "Moved from Google Docs on Dec 21, 2026 (Jordan: the Codex holds everything, GDD and TDD included)"
source_url: "https://docs.google.com/document/d/1O3lnee7PM_bGEEbpJZRB64psoq0_ldZAyd2hBJpfX0Q/edit"
---
How to run Claude on Megavan so sessions stay on task and the plan's usage lasts. Section 5 holds the production rules every lead follows; this section is about working with Claude itself, and it applies to anyone on the team who uses it, Tony included.  
**Docs and memory.**

* Start at the Megavan Docs Index (start here). Reference docs say what is true now; session logs and handoffs in Drive, docs \> 04 Claude Logs, are history, and the reference doc wins when the two disagree.  
* Google Drive is the master. Edit reference docs in Drive; the Claude Project syncs them on its own. After each working session, merge anything lasting from that session's log into its reference doc, then move the log to docs \> 99 Archive.  
* Workflow learnings go into the TDD as step-by-step recipes as they are found. A fix that lives only in Claude's memory is invisible to the rest of the team.  
* Never delete an old doc. Move superseded ones into docs \> 99 Archive so nothing is lost.  
* A Gemini image that belongs in a doc is captured and embedded, never left as a link to a Gemini chat, since teammates can't open Jordan's Gemini history.

**Team and tools.**

* Use the team leads (the Megavan skills: art director, gameplay lead, character art lead, props and vehicles lead, environment art lead, audio lead, cinematics lead, VFX lead and lead writer; see Megavan TDD: Team, Protocols and Claude Tooling) so the right lead owns each problem. One solo agent doing everything is what causes trouble. The section 5 preflight applies to every lead.  
* Prefer MCP and browser routes over computer use. Taking the screen hides all of Jordan's other windows, so check first that nobody, Jordan or another agent, is using the machine or holding the Unreal MCP.  
* Check the device name before folder or Unreal work. MEGAVAN\_5.9 lives on the main PC, not the laptop.  
* Trello (Megavan: Prologue Prototype) is the only task tracker.

**Overnight and away runs.**

* Ask every question up front before Jordan leaves, then work through the list unattended. A real blocker gets reported and skipped, not ground on.

**Credit Saver Pack.**  
Installed in Claude on Jordan's main PC on Dec 3, 2026 to cut usage. The mods switch on in a new chat or after /reload-plugins. Teammates who want them install the pack on their own machine. The one-page summary of all seven tips is CHEAT-SHEET.md in the credit-saver-pack folder under Jordan's .claude folder.

* Usage Audit: /usage-audit shows where the last 7 days of usage went, the top three leaks and the fix for each. It uses none of the plan.  
* Effort Picker: suggests how hard Claude should think for each message, and nothing changes unless you press its button. /effort-picker auto lets it decide.  
* Handoff: /handoff moves a long job into a fresh chat.  
* Usage Meter: a line above the chat that warns before a message wakes up a big chat that has gone cold.  
* One job per chat: a rule in C:\\Users\\jorda\\.claude\\CLAUDE.md. Claude reminds you to /clear or /handoff when you switch to an unrelated job. It pairs with the one-asset-at-a-time rule: one asset, one chat.  
* Connectors trimmed: the Sprout Finance plugin is off (claude plugin enable sprout-finance@synced turns it back on). Miro, Trello, the Google connectors and Claude Docs stay on. The Design plugin's Figma, Linear, Atlassian, Notion and Intercom connectors fail to connect but load no tools, so they cost nothing per message.  
* Still to do (Jordan): disconnect Slack in claude.ai \> Settings \> Connectors, since it is managed by the account. /mcp hides it for one folder only.
