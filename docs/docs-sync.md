# Codex → Google Docs sync

The Codex is master for detail; the Google Docs (World Bible, Brand Bible, Art Bible, GDD hub) hold the short versions and the locked facts. When articles change here, the matching Docs may need a line updated.

Last synced to the Google Docs: c3f32e9 (2026-12-10). Everything up to and including that commit is reflected in the Docs (the 1989 year change was applied to both sides on Dec 10).

## How Claude syncs (read this first)

1. `git log --format='%h %ad %an %s' --date=short <last-synced>..HEAD -- src/content` lists what changed since the last sync. The site's Change log page (/changes/) shows the same list with links.
2. For each change, `git show <sha> -- src/content` and decide whether a Doc states that fact. Only summaries and locked facts go to the Docs; detail stays in the Codex.
3. Update the Doc (dated line in its Changes section where it has one), then update the "Last synced" line above to the newest commit and commit this file with the message `Docs sync: <sha range>`.
4. Commit messages from the in-page editor read `Codex edit: <slug>: <what changed>` and new articles `Codex new: <slug> (<type>)`; picture status changes read `Codex: <slug> picture ...` and rarely need a Docs change.
