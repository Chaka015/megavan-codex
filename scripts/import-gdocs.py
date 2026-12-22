# One-off import of the GDD and TDD Google Docs into the Codex (Dec 21, 2026). Kept for the record;
# re-running it would overwrite edits made in the Codex since. Input: markdown exports in /tmp/gdocs/.
import re, json, os, base64, io, sys
from PIL import Image

SRC = '/tmp/gdocs'
REPO = '/home/user/megavan-codex'
ART = f'{REPO}/src/content/articles'
DOC = lambda i: f'https://docs.google.com/document/d/{i}/edit'

# file, id, type, overview title, prefix for subpages, area, canon, split?
DOCS = [
  ('gdd-hub', '1K_vdlvyYjiPiJhFll9LABFKM6zsyuYW9ySWz10q69PA', 'gdd', 'Game design (GDD)', 'GDD', 'Whole game', 'Canon', True),
  ('gdd-gameplay', '1poKQtM5Qkt5ZK4iVD_wVQqBM37GaspOzEFKaT_vdyYs', 'gdd', 'Gameplay design', 'Gameplay design', 'Docks vertical slice', 'Canon', True),
  ('gdd-prologue-story', '17E7kZk4WmpV5gS60_D2hTgfhzmJfWWYGZn08m8cS7Is', 'gdd', 'Prologue story', 'Prologue story', 'Prologue', 'Canon', False),
  ('gdd-demo-plan', '1457GMggKjIcN1cbggadr-xnFrCO2OPf_2RLtoQH4qAw', 'gdd', 'Prologue demo plan', 'Demo plan', 'Prologue demo', 'Draft', True),
  ('tdd-hub', '1O3lnee7PM_bGEEbpJZRB64psoq0_ldZAyd2hBJpfX0Q', 'tdd', 'Technical design (TDD)', 'TDD', 'Whole game', 'Canon', True),
  ('tdd-gameplay', '1P0MS0CSFxvjVcw5yVJ_F79ME9T7jk5Gga3rTIaAZbnI', 'tdd', 'Gameplay systems', 'Gameplay systems', 'Gameplay code and Blueprints', 'Canon', True),
  ('tdd-environment', '1CKhwt20tsQaDL0g99PBu49N7Sho7AffYSxnxfpbo3a0', 'tdd', 'Environment tech', 'Environment tech', 'Levels and materials', 'Canon', True),
  ('tdd-characters', '1Y2G_XS0veWzRIpWVJVfKxT64M4ND0lOTI7MedGGotAU', 'tdd', 'Character tech', 'Character tech', 'Characters', 'Canon', True),
  ('tdd-dressing', '1oSNq9R0k2YXRQxSaDD4Q83PvxFNgKnsgTjL_O-a9oZ8', 'tdd', 'Character dressing workflow', 'Dressing workflow', 'Characters', 'Canon', True),
  ('tdd-bald', '1dNj5mYQgUJFXSnlQeWITHZ_AmVCeEaGctfkDsyrXCzo', 'tdd', 'Bald conform workflow', '', 'Characters', 'Canon', False),
  ('tdd-hair', '1nMT-Z1T-xVwlNnBWdwsP2uqjvTTlrUrtRJzboAau0kk', 'tdd', 'Hair grooms workflow', '', 'Characters', 'Canon', False),
  ('tdd-clothing', '1v4PWyX-v4toL8D_0RFcEa7hjQMxUcTPMeiaNiZTG-V4', 'tdd', 'Clothing and gear (history)', 'Clothing history', 'Characters', 'Canon', True),
  ('tdd-team', '1wy_HurzqWmktVq9Ycb3oJJNRAYzV-RL8bgR8yiN2zDA', 'tdd', 'Team, protocols and Claude tooling', 'Team and protocols', 'Studio', 'Canon', True),
  ('credits', '1mmA2YjkDVQudlLq6kvTKC_w0oMN5oVMpc469CdtGoFY', 'tdd', 'Asset credits', '', 'Licensing', 'Canon', False),
  ('onboarding', '14jjcFdv2fdosh-rBQ90R-WR5dEVm7c8VGM591n_yXCw', 'tdd', 'Collaborator onboarding', '', 'Studio', 'Canon', False),
  ('cpp', '17ovjWa-lUJoUs9BB2KrVLK42N4BL-aCxVtakbSi4MuM', 'tdd', 'C++ setup for collaborators', '', 'Studio', 'Canon', False),
]
ID2TITLE = {d[1]: d[3] for d in DOCS}
FOLDER = {'gdd': 'design', 'tdd': 'technical'}

def slugify(t):
    t = t.lower().replace('&', 'and').replace('+', 'plus')
    t = re.sub(r"[’'().,:/]", '', t)
    t = re.sub(r'[^a-z0-9]+', '-', t).strip('-')
    if len(t) > 64:
        t = t[:64]
        t = t[:t.rfind('-')] if '-' in t else t
    return t.strip('-')

def clean_heading(h):
    h = h.replace('**', '').strip()
    h = re.sub(r'^\d+\\?\.\s*', '', h)       # "1\. Foo" -> "Foo"
    h = h.replace('\\', '')
    return h.strip()

def tidy(body):
    body = re.sub(r'^> ?', '', body, flags=re.M)  # Google exports indented paragraphs as quotes
    # bold-wrapped headings -> plain
    body = re.sub(r'^(#+)\s+\*\*(.*?)\*\*\s*$', lambda m: f"{m.group(1)} {m.group(2)}", body, flags=re.M)
    # links to migrated docs -> wiki links
    def link(m):
        text, did = m.group(1), m.group(2)
        if did in ID2TITLE:
            return f'[[{ID2TITLE[did]}|{text}]]'
        return m.group(0)
    body = re.sub(r'\[([^\]]+)\]\(https://docs\.google\.com/document/d/([A-Za-z0-9_-]+)[^)]*\)', link, body)
    body = re.sub(r'\n{3,}', '\n\n', body)
    return body.strip() + '\n'

def first_para(body, loose=False):
    for para in re.split(r'\n\s*\n', body):
        p = para.strip()
        if loose:
            p = re.sub(r'^(>\s*)?([*-]|\d+\\?\.)\s+', '', p.split('\n')[0].strip())
        if not p or p.startswith(('#', '|', '!', '<', '-', '*  ', '>')) or (p.startswith('[') and not p.startswith('[[')):
            continue
        p = re.sub(r'\[\[([^\]|]+)\|([^\]]+)\]\]', r'\2', p)
        p = re.sub(r'\[\[([^\]]+)\]\]', r'\1', p)
        p = re.sub(r'\[([^\]]+)\]\([^)]*\)', r'\1', p)
        p = re.sub(r'[*_`\\]', '', p).replace('\n', ' ').strip()
        if len(p) < 20 or p.startswith('Moved here from the Google Doc'): continue
        if len(p) > 220:
            cut = p[:220]
            p = cut[:cut.rfind(' ')] + '...'
        return p
    return '' if loose else first_para(body, True)

def demote(body, by):
    return re.sub(r'^(#{2,6})(\s)', lambda m: '#' * max(2, len(m.group(1)) - by) + m.group(2), body, flags=re.M)

def split(body, level):
    """Split on headings of exactly `level` #s. Returns intro, [(heading, text)]."""
    pat = re.compile(r'^' + '#' * level + r'\s+(.*)$', re.M)
    ms = list(pat.finditer(body))
    if not ms: return body, []
    intro = body[:ms[0].start()]
    out = []
    for i, m in enumerate(ms):
        end = ms[i + 1].start() if i + 1 < len(ms) else len(body)
        out.append((clean_heading(m.group(1)), body[m.end():end].strip('\n')))
    return intro, out

def fm(d):
    lines = ['---']
    for k, v in d.items():
        if v is None or v == [] or v == '': continue
        lines.append(f'{k}: {json.dumps(v, ensure_ascii=False)}')
    lines.append('---')
    return '\n'.join(lines) + '\n'

pages = []   # (folder, slug, frontmatter dict, body)

def add(typ, title, body, src_id, area, canon, parent, order, extra=None):
    d = {'title': title, 'type': typ, 'canon': canon, 'summary': first_para(body) or f'Part of {parent or title}.',
         'tags': ['design' if typ == 'gdd' else 'technical'],
         'fields': {'doc': ('GDD' if typ == 'gdd' else 'TDD'), 'area': area, 'part_of': f'[[{parent}]]' if parent else '', 'order': order, 'updated': '2026-12-21'},
         'related': [parent] if parent else [],
         'source': 'Moved from Google Docs on Dec 21, 2026 (Jordan: the Codex holds everything, GDD and TDD included)',
         'source_url': DOC(src_id)}
    if extra: d.update(extra)
    d['fields'] = {k: v for k, v in d['fields'].items() if v != ''}
    pages.append((FOLDER[typ], slugify(title), d, body))
    return title

def images(name, body):
    """Pull base64 images out to public/images/<slug>/ and rewrite refs."""
    refs = dict(re.findall(r'^\[(image\d+)\]: <data:image/[a-z]+;base64,([^>]+)>', body, flags=re.M))
    body = re.sub(r'^\[image\d+\]: <data:.*$\n?', '', body, flags=re.M)
    gallery = []
    slug = slugify(name)
    os.makedirs(f'{REPO}/public/images/{slug}', exist_ok=True)
    def rep(m):
        alt, ref = m.group(1), m.group(2)
        if ref not in refs: return m.group(0)
        im = Image.open(io.BytesIO(base64.b64decode(refs[ref]))).convert('RGB')
        if max(im.size) > 2000: im.thumbnail((2000, 2000))
        path = f'/images/{slug}/{ref}.jpg'
        im.save(f'{REPO}/public{path}', quality=88)
        gallery.append({'src': path, 'caption': alt.replace('\\', ''), 'kind': 'concept', 'status': 'Working', 'date': '2026-11-26', 'source': 'Megavan GDD: Prologue Story (Google Doc)'})
        return f'![{alt}]({path})'
    body = re.sub(r'!\[([^\]]*)\]\[(image\d+)\]', rep, body)
    return body, gallery

overview = {}
OLDNAMES = {'gdd-hub': ['Megavan GDD', 'GDD', 'Game Design Document'], 'gdd-gameplay': ['Megavan GDD: Gameplay Design', 'Gameplay Design doc'],
  'gdd-prologue-story': ['Megavan GDD: Prologue Story'], 'gdd-demo-plan': ['Megavan GDD: Prologue Demo Plan', 'Demo plan'],
  'tdd-hub': ['Megavan TDD', 'TDD', 'Technical Design Document'], 'tdd-gameplay': ['Megavan TDD: Gameplay Systems'],
  'tdd-environment': ['Megavan TDD: Environment', 'TDD: Environment'], 'tdd-characters': ['Megavan TDD: Characters', 'TDD: Characters'],
  'tdd-dressing': ['Megavan TDD: Character Dressing Workflow'], 'tdd-bald': ['Megavan TDD: Bald Conform Workflow'],
  'tdd-hair': ['Megavan TDD: Hair Grooms Workflow'], 'tdd-clothing': ['Megavan TDD: Clothing and Gear', 'TDD: Clothing and Gear'],
  'tdd-team': ['Megavan TDD: Team, Protocols and Claude Tooling'], 'credits': ['Megavan Asset Credits'],
  'onboarding': ['Megavan: Collaborator Onboarding'], 'cpp': ['Megavan: C++ setup for collaborators']}
for di, (fn, did, typ, title, prefix, area, canon, do_split) in enumerate(DOCS, 1):
    raw = open(f'{SRC}/{fn}.md').read()
    extra = {'aliases': OLDNAMES.get(fn, [])}
    if 'data:image' in raw:
        raw, gal = images(title, raw)
        extra['gallery'] = gal
    raw = tidy(raw)
    raw = re.sub(r'^#\s+.*\n', '', raw, count=1)  # drop doc title
    raw = raw.replace('This Google Doc is now the master: add credits here.', 'This Codex page is now the master: add credits here.')
    note = f'*Moved here from the Google Doc [{OLDNAMES[fn][0]}]({DOC(did)}) on Dec 21, 2026. This page is the master now; the Doc is frozen history.*\n\n'
    raw = note + raw
    if not do_split:
        add(typ, title, raw.strip() + '\n', did, area, canon, '', di, extra)
        overview[did] = title
        continue
    intro, secs = split(raw, 2)
    # merge tiny sections into the one before
    merged = []
    for h, t in secs:
        if merged and len(t) < 500 and not h.lower().startswith(('changes', 'open')):
            ph, pt = merged[-1]
            merged[-1] = (ph, pt + f'\n\n### {h}\n\n' + t)
        else:
            merged.append((h, t))
    kids = []
    for n, (h, t) in enumerate(merged, 1):
        sub_title = f'{prefix}: {h}'
        t = demote(t, 1)
        # very long sections: split again on (now) ## headings
        if len(t) > 16000:
            sintro, subs = split(t, 2)
            grand = []
            for m_, (h2, t2) in enumerate(subs, 1):
                gt = f'{prefix}: {h2}'
                if gt in [p[2]['title'] for p in pages] or gt in grand: gt = f'{prefix}: {h} - {h2}'
                add(typ, gt, demote(t2, 1).strip() + '\n', did, area, canon, sub_title, n * 100 + m_)
                grand.append(gt)
            t = sintro.strip() + '\n\n## Pages\n\n' + '\n'.join(f'- [[{g}]]' for g in grand) + '\n'
        add(typ, sub_title, t.strip() + '\n', did, area, canon, title, n * 100)
        kids.append(sub_title)
    body = intro.strip() + '\n\n## Pages\n\n' + '\n'.join(f'- [[{k}]]' for k in kids) + '\n'
    add(typ, title, body, did, area, canon, '', di, extra)
    overview[did] = title

# write
slugs = {}
for folder, slug, d, body in pages:
    if slug in slugs:
        print('DUP', slug, d['title'], slugs[slug]); sys.exit(1)
    slugs[slug] = d['title']
for f in ('design', 'technical'):
    os.makedirs(f'{ART}/{f}', exist_ok=True)
for folder, slug, d, body in pages:
    open(f'{ART}/{folder}/{slug}.md', 'w').write(fm(d) + body)
json.dump({did: slugify(t) for did, t in overview.items()}, open('/tmp/overview.json', 'w'), indent=1)
print(len(pages), 'pages')
for folder, slug, d, body in pages:
    print(f'{len(body):6d} {folder}/{slug}')
