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
};
export const TYPE_KEYS = Object.keys(TYPES);
export const CANON = ['Canon', 'Draft', 'Proposed'];
export const fieldLabel = (k) => k.replace(/_/g, ' ').replace(/^./, (c) => c.toUpperCase());
