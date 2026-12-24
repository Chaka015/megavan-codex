// Article types for the Megavan Codex. Each type lists the infobox fields an
// article of that type is expected to fill. Missing ones show on Needs work.
export const TYPES = {
  character:   { label: 'Character',            plural: 'Characters',            fields: ['people', 'house', 'faction', 'role', 'born', 'location', 'status'] },
  house:       { label: 'House, Clan & Family', plural: 'Houses, Clans & Families',     fields: ['people', 'seat', 'head', 'founded', 'motto'] },
  faction:     { label: 'Faction & Megacorp',   plural: 'Factions & Megacorps',  fields: ['kind', 'leader', 'base', 'founded', 'allies', 'rivals'] },
  institution: { label: 'Institution',          plural: 'Institutions',          fields: ['kind', 'leader', 'base', 'jurisdiction'] },
  people:      { label: 'People & Species',     plural: 'Peoples & Species',     fields: ['homeland', 'population', 'languages', 'lifespan'] },
  place:       { label: 'Place',                plural: 'Places',                fields: ['kind', 'district', 'parent', 'controlled_by'] },
  vehicle:     { label: 'Vehicle',              plural: 'Vehicles',              fields: ['kind', 'maker', 'operator'] },
  item:        { label: 'Item & Tech',          plural: 'Items & Tech',          fields: ['kind', 'maker', 'owner'] },
  brand:       { label: 'Brand & Product',      plural: 'Brands & Products',     fields: ['owner', 'products'] },
  concept:     { label: 'Concept',              plural: 'Concepts',              fields: ['kind'] },
  event:       { label: 'Event',                plural: 'Events',                fields: ['date', 'era', 'location', 'participants', 'outcome'] },
  term:        { label: 'Term',                 plural: 'Glossary',              fields: ['meaning'] },
  language:    { label: 'Language & Names',     plural: 'Languages & Names',     fields: ['people', 'script', 'status'] },
  mission:     { label: 'Mission',              plural: 'Missions',              fields: ['act', 'location', 'level', 'giver', 'cast', 'status'] },
  scene:       { label: 'Scene & Script',       plural: 'Scenes & Scripts',      fields: ['mission', 'kind', 'location', 'cast', 'status'] },
  thread:      { label: 'Story Thread',         plural: 'Story Threads',         fields: ['person', 'with', 'planted_in', 'pays_off', 'status'] },
  gdd:         { label: 'Game Design',          plural: 'Game Design (GDD)',     fields: ['doc', 'area', 'updated'] },
  tdd:         { label: 'Technical Design',     plural: 'Technical Design (TDD)', fields: ['doc', 'area', 'updated'] },
  build:       { label: 'Build',                plural: 'Builds',                fields: ['area', 'level', 'status', 'lead', 'updated'] },
  guide:       { label: 'Guide',                plural: 'Guides & Rules',        fields: ['topic', 'applies_to', 'updated'] },
};
// Sidebar sections. Each type belongs to one; the nav groups types under these headings.
// world = lore; story = missions, scenes, dialogue; production = what's being built and its state;
// design = the GDD and TDD (moved in from Google Docs, Dec 21); studio = how the team works (rules, pipelines, tools).
export const SECTIONS = {
  world:      { label: 'World',      types: ['character', 'house', 'faction', 'institution', 'people', 'place', 'vehicle', 'item', 'brand', 'concept', 'event', 'term', 'language'] },
  story:      { label: 'Story',      types: ['mission', 'scene', 'thread'] },
  design:     { label: 'Design',     types: ['gdd', 'tdd'] },
  production: { label: 'Production', types: ['build'] },
  studio:     { label: 'Studio',     types: ['guide'] },
};
export const sectionOf = (type) => Object.keys(SECTIONS).find((k) => SECTIONS[k].types.includes(type)) || 'world';
// Folder under src/content/articles/ for each type.
export const FOLDERS = { character: 'characters', house: 'houses', faction: 'factions', institution: 'institutions', people: 'peoples', place: 'places', vehicle: 'vehicles', item: 'items', brand: 'brands', concept: 'concepts', event: 'events', term: 'glossary', language: 'languages', mission: 'missions', scene: 'scenes', thread: 'threads', build: 'builds', guide: 'guides', gdd: 'design', tdd: 'technical' };
// Production status for missions and scenes (free text is allowed; these sort first on the dashboard).
export const PROD_STATUS = ['Idea', 'Written', 'Blockout', 'Playable', 'Final'];
// Where a story thread stands. Planned: not in a script yet. Planted: the player can see or hear it. Resolved: it has paid off.
export const THREAD_STATUS = ['Planned', 'Planted', 'Growing', 'Resolved'];
// Script review for scenes: has a person read and passed the words? Separate from production status and canon.
export const REVIEW = ['Draft', 'In rewrite', 'Reviewed'];
// Build status for production pages (free text allowed; these sort first).
export const BUILD_STATUS = ['Planned', 'Concept', 'Blockout', 'Grey model', 'In engine', 'AAA pass', 'Done', 'Paused'];
export const TYPE_KEYS = Object.keys(TYPES);
export const CANON = ['Canon', 'Draft', 'Proposed'];
export const fieldLabel = (k) => k.replace(/_/g, ' ').replace(/^./, (c) => c.toUpperCase());

// Relation kinds. Each has a label as read from the article that owns it, and
// the inverse label shown on the other article.
export const RELATIONS = {
  member:   { label: 'Member of',        inverse: 'Members',          color: '#6fa9a4' },
  leads:    { label: 'Leads',            inverse: 'Led by',           color: '#6fa9a4' },
  parent:   { label: 'Parent of',        inverse: 'Child of',         color: '#d9d4cb' },
  spouse:   { label: 'Partner of',       inverse: 'Partner of',       color: '#d9d4cb' },
  sibling:  { label: 'Sibling of',       inverse: 'Sibling of',       color: '#d9d4cb' },
  ally:     { label: 'Allied with',      inverse: 'Allied with',      color: '#7fae6a' },
  rival:    { label: 'Rival of',         inverse: 'Rival of',         color: '#c46a5a' },
  enemy:    { label: 'Enemy of',         inverse: 'Enemy of',         color: '#c46a5a' },
  friend:   { label: 'Trusts',           inverse: 'Trusted by',       color: '#7fae6a' },
  owes:     { label: 'In debt to',       inverse: 'Holds debt of',    color: '#d6a24a' },
  controls: { label: 'Controls',         inverse: 'Controlled by',    color: '#d6a24a' },
  owns:     { label: 'Owns',             inverse: 'Owned by',         color: '#d6a24a' },
};
export const RELATION_KINDS = Object.keys(RELATIONS);
export const TYPE_COLORS = {
  character: '#e0b45c', house: '#b98fd6', faction: '#c46a5a', institution: '#9a8f7a', people: '#6fa9a4', place: '#7f9fc4',
  vehicle: '#8a9a5b', item: '#a7a39a', brand: '#d68a5c', concept: '#c9c2b4', event: '#d9d4cb', term: '#6d757c', language: '#a3b88c', mission: '#e07a4a', scene: '#c98fb0', thread: '#a88fd0', build: '#8fb0c9', guide: '#b0a07a', gdd: '#d0b070', tdd: '#7fb0a0',
};

// Reference pictures (gallery). Kind says what the picture is; status says how far it got.
export const GALLERY_KINDS = ['logo', 'sign', 'concept', 'sheet', 'model', 'capture', 'map', 'reference'];
export const GALLERY_KIND_LABELS = { logo: 'Logo', sign: 'Sign & screen', concept: 'Concept art', sheet: 'Design sheet', model: 'Grey model', capture: 'In-game capture', map: 'Map', reference: 'Reference' };
export const GALLERY_STATUS = ['Locked', 'Approved', 'Working', 'Exploration', 'Superseded'];
