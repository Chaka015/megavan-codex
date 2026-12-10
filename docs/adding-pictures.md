# Adding pictures to the Codex

Every reference picture belongs to one article and lists in its `gallery`. The /gallery/ page collects them all.

**In the browser:** open the article in /admin, scroll to Pictures, add a row, upload the image, and set caption, kind, status, date and source. To change only a status, click the status pill on any picture on the site.

**From a script or another Claude thread:** save the image as a JPEG, at most 2000 px on the long side, at `public/images/<article-slug>/<short-name>.jpg`. Then add an entry to the article's `gallery` list:

```yaml
gallery:
  - src: /images/the-laurel-gate/front-elevation-r3b.jpg
    caption: What it shows, in plain words
    kind: concept      # logo, sign, concept, sheet, model, capture, map, reference
    status: Approved   # Locked, Approved, Working, Exploration, Superseded
    date: 2026-12-09
    source: Where the original lives (Drive, a doc, a project-files path)
    source_url: https://...
```

When newer art replaces a picture, mark the old one Superseded instead of deleting it.
