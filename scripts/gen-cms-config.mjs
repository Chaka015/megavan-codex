// Writes public/admin/config.yml for the /admin editor (Sveltia CMS) from src/lib/types.mjs,
// so the editor's forms always match the Codex's article types. Runs before every build.
import { MAPS } from '../src/lib/maps.mjs';
import { writeFileSync } from 'node:fs';
import { TYPES, CANON, FOLDERS, RELATIONS, fieldLabel, GALLERY_KINDS, GALLERY_KIND_LABELS, GALLERY_STATUS } from '../src/lib/types.mjs';

const EXTRA = { character: ['height'] }; // keys already used in seeds beyond the type's list
const opt = { required: false };

const common = (type) => [
  { name: 'title', label: 'Title', widget: 'string' },
  { name: 'type', widget: 'hidden', default: type },
  { name: 'canon', label: 'Canon status', widget: 'select', options: CANON, default: 'Draft', hint: 'Canon = locked by Jordan. Draft = working. Proposed = a suggestion.' },
  { name: 'summary', label: 'Summary', widget: 'text', hint: 'One or two sentences. Shows on cards, hover previews and the map.', ...opt },
  { name: 'aliases', label: 'Other names', widget: 'list', ...opt, hint: 'Other names that [[wiki links]] should find.' },
  { name: 'tags', label: 'Tags', widget: 'list', ...opt },
  { name: 'fields', label: 'Infobox', widget: 'object', ...opt, collapsed: false, hint: 'You can use [[wiki links]] in these.',
    fields: [...TYPES[type].fields, ...(EXTRA[type] || [])].map((k) => ({ name: k, label: fieldLabel(k), widget: 'string', ...opt })) },
  { name: 'related', label: 'Related articles', widget: 'list', ...opt, hint: 'Article titles, one per item.' },
  { name: 'relations', label: 'Relations (web and trees)', widget: 'list', ...opt, summary: '{{fields.kind}} → {{fields.to}}',
    fields: [
      { name: 'to', label: 'To (article title)', widget: 'string' },
      { name: 'kind', label: 'Kind', widget: 'select', options: Object.entries(RELATIONS).map(([k, r]) => ({ label: `${r.label} (${k})`, value: k })) },
      { name: 'note', label: 'Note', widget: 'string', ...opt },
    ] },
  ...(type === 'event' ? [{ name: 'timeline', label: 'Timeline', widget: 'object', ...opt,
    fields: [
      { name: 'order', label: 'Order (sorts the timeline)', widget: 'number', value_type: 'float' },
      { name: 'when', label: 'When (label shown)', widget: 'string', ...opt },
    ] }] : []),
  { name: 'map', label: 'Map pins', widget: 'list', ...opt, collapsed: true, summary: '{{fields.id}} ({{fields.x}}, {{fields.y}})', hint: 'One pin per map. x and y are percent of the map image. Shift-click the map page to get them.',
    fields: [
      { name: 'id', label: 'Map', widget: 'select', options: Object.keys(MAPS), default: 'region' },
      { name: 'x', label: 'x (%)', widget: 'number', value_type: 'float', min: 0, max: 100 },
      { name: 'y', label: 'y (%)', widget: 'number', value_type: 'float', min: 0, max: 100 },
      { name: 'side', label: 'Label side', widget: 'select', options: ['right', 'left', 'top', 'bottom'], default: 'right', ...opt },
      { name: 'label', label: 'Pin text (optional)', widget: 'string', ...opt, hint: 'Leave empty to use the article title.' },
      { name: 'from', label: 'On the map from year', widget: 'number', value_type: 'int', ...opt },
      { name: 'to', label: 'On the map until year', widget: 'number', value_type: 'int', ...opt },
    ] },
  { name: 'calendar', label: 'Calendar days', widget: 'list', ...opt, collapsed: true, summary: '{{fields.date}} {{fields.label}}', hint: 'Date as 1989-11-14, or 03-21 with Yearly on for a holiday.',
    fields: [
      { name: 'date', label: 'Date', widget: 'string' },
      { name: 'label', label: 'Label', widget: 'string', ...opt },
      { name: 'yearly', label: 'Yearly', widget: 'boolean', default: false, ...opt },
    ] },
  ...(type === 'language' ? [{ name: 'words', label: 'Dictionary', widget: 'list', ...opt, summary: '{{fields.word}}: {{fields.meaning}}',
    fields: [
      { name: 'word', label: 'Word', widget: 'string' },
      { name: 'meaning', label: 'Meaning', widget: 'string' },
      { name: 'root', label: 'Real root', widget: 'string', ...opt },
      { name: 'notes', label: 'Notes', widget: 'string', ...opt },
      { name: 'canon', label: 'Status', widget: 'select', options: CANON, default: 'Draft', ...opt },
    ] }] : []),
  { name: 'unreal', label: 'In Unreal', widget: 'object', ...opt, collapsed: true,
    fields: [
      { name: 'level', label: 'Level', widget: 'string', ...opt },
      { name: 'assets', label: 'Asset paths', widget: 'list', ...opt },
      { name: 'actors', label: 'Actor labels (wildcards ok)', widget: 'list', ...opt },
      { name: 'location', label: 'Location (cm)', widget: 'object', ...opt, fields: [
        { name: 'x', label: 'X', widget: 'number', value_type: 'float' }, { name: 'y', label: 'Y', widget: 'number', value_type: 'float' }, { name: 'z', label: 'Z', widget: 'number', value_type: 'float', ...opt } ] },
      { name: 'notes', label: 'Notes', widget: 'text', ...opt },
    ] },
  { name: 'image', label: 'Main image (optional)', widget: 'image', ...opt, hint: 'Leave empty to use the first Locked picture below.' },
  { name: 'gallery', label: 'Pictures', widget: 'list', ...opt, summary: '{{fields.status}} · {{fields.caption}}', hint: 'Reference pictures for this article. They also show on the Gallery page.',
    fields: [
      { name: 'src', label: 'Picture', widget: 'image' },
      { name: 'caption', label: 'Caption', widget: 'string', ...opt },
      { name: 'kind', label: 'Kind', widget: 'select', options: GALLERY_KINDS.map((k) => ({ label: GALLERY_KIND_LABELS[k], value: k })), default: 'concept' },
      { name: 'status', label: 'Status', widget: 'select', options: GALLERY_STATUS, default: 'Working' },
      { name: 'date', label: 'Date', widget: 'string', ...opt, hint: 'e.g. 2026-12-09' },
      { name: 'source', label: 'Source', widget: 'string', ...opt },
      { name: 'source_url', label: 'Source link', widget: 'string', ...opt },
    ] },
  { name: 'decisions', label: 'Decisions', widget: 'list', ...opt, collapsed: true, summary: '{{fields.date}} {{fields.text}}', hint: 'Dated calls about this page. They also show on the Decisions page, newest first.',
    fields: [
      { name: 'date', label: 'Date', widget: 'string', hint: 'e.g. 2026-12-21' },
      { name: 'text', label: 'Decision', widget: 'text' },
      { name: 'by', label: 'By', widget: 'string', default: 'Jordan', ...opt },
      { name: 'quote', label: 'Their words (optional)', widget: 'string', ...opt },
      { name: 'source', label: 'Where it was decided', widget: 'string', ...opt },
      { name: 'superseded', label: 'Superseded by a later call', widget: 'boolean', default: false, ...opt },
    ] },
  { name: 'featured', label: 'Show on the home page', widget: 'boolean', default: false, ...opt },
  { name: 'source', label: 'Source', widget: 'string', ...opt, hint: 'Where this comes from, e.g. World Bible, section 2.' },
  { name: 'source_url', label: 'Source link', widget: 'string', ...opt },
  { name: 'body', label: 'Article', widget: 'markdown', ...opt, hint: 'Use [[Name]] to link. A secret is a quote that starts with [!secret].' },
];

const config = {
  app_title: 'Megavan Codex editor',
  backend: { name: 'github', repo: 'Chaka015/megavan-codex', branch: 'main', commit_messages: { create: 'Codex: add {{slug}}', update: 'Codex: edit {{slug}}', delete: 'Codex: delete {{slug}}', uploadMedia: 'Codex: upload {{path}}', deleteMedia: 'Codex: delete {{path}}' } },
  site_url: 'https://codex.yachtmoneygames.com',
  display_url: 'https://codex.yachtmoneygames.com',
  media_folder: 'public/images/uploads',
  public_folder: '/images/uploads',
  output: { omit_empty_optional_fields: true },
  collections: Object.entries(TYPES).map(([type, t]) => ({
    name: FOLDERS[type],
    label: t.plural,
    label_singular: t.label,
    folder: `src/content/articles/${FOLDERS[type]}`,
    format: 'frontmatter',
    create: true,
    slug: '{{slug}}',
    identifier_field: 'title',
    summary: '{{title}} · {{canon}}',
    sortable_fields: ['title', 'canon'],
    preview_path: 'wiki/{{slug}}/',
    fields: common(type),
  })),
};

// JSON is valid YAML, so no YAML library is needed.
writeFileSync(new URL('../public/admin/config.yml', import.meta.url), '# Generated by scripts/gen-cms-config.mjs. Edit that file, not this one.\n' + JSON.stringify(config, null, 2) + '\n');
console.log('Wrote public/admin/config.yml');
