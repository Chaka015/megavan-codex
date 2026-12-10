// Maps the Codex knows about. Pins live on articles: map: [{id, x, y}] in percent of the image.
// Layers are drawn over the image and toggled on the map page:
//   areas: text labels for districts and zones; line: a route with stations; pac: rings Pac-tagged pins.

// Victoria city map: world metres (x north, y east, Unreal level) to percent of public/maps/victoria.jpg.
const vic = (x, y) => {
  const r = 700 - (x - 600) / 2.857, c = 700 + (y + 600) / 2.857;
  return [+(((c - 250) * 1.25 - 130) / 1120 * 100).toFixed(2), +(((r - 350) * 1.25 - 255) / 745 * 100).toFixed(2)];
};
const at = (name, x, y, extra = {}) => { const [px, py] = vic(x, y); return { name, x: px, y: py, ...extra }; };
// Skytrain guideway from the Dec 9 blockout (build_blockout.py), Ogden end first. The Laurel Gate leg was cut Dec 9.
const GUIDE = [[780, -830], [600, -990], [414, -980], [180, -1150], [-9, -1228], [-150, -900], [-258, -469], [-343, -57], [-340, 20], [-361, 69], [-389, 171], [-389, 537], [-370, 697], [-293, 948]];

export const MAPS = {
  region: {
    title: 'Region map',
    article: 'mega-van',
    image: '/maps/region.jpg',
    width: 1062,
    height: 593,
    caption: 'Painted night map from the Fraser delta to Victoria, fading to fog in the south. Concept art (Keeper), not yet a locked map.',
    source: 'Concept Art doc, section 2',
    source_url: 'https://docs.google.com/document/d/100C10pcMf8TSMmtgKTgHXEYZK6vw2KrCCWMyyh60HMg/edit#heading=h.tmpul82qw7lo',
  },
  victoria: {
    title: 'Victoria city map',
    article: 'victoria',
    parent: 'region',
    image: '/maps/victoria.jpg',
    width: 1120,
    height: 745,
    caption: 'Victoria as built in the Unreal level, from above: James Bay and the inner harbour in the middle, the Otter pier on the harbour strip. North is up. Skyscraper spots and the skytrain follow the Dec 9 blockout.',
    source: 'Skyline plan top-down, cleaned (project files: skyline-plan/plan-topdown-v2.png)',
    source_url: '',
    layers: [
      { id: 'districts', label: 'Districts', type: 'areas', on: true, items: [
        at('Downtown core', -250, 150), at('James Bay', 250, -330), at('Inner Harbour', 100, 120),
        at('South-west towers', -470, -1120), at('South-east towers', -470, 690),
      ] },
      { id: 'skytrain', label: 'Skytrain', type: 'line', on: true, href: '/wiki/harbour-line/', title: 'Harbour Line',
        points: GUIDE.map(([x, y]) => vic(x, y)),
        stations: [at('Ogden', 780, -830), at('Fairfield', 414, -980), at('Block 7', -258, -469), at('Central', -340, 20), at('Rock Bay', -293, 948)] },
      { id: 'pac', label: 'Pac sites', type: 'pac', on: false },
    ],
  },
  pier: {
    title: 'Pier map',
    article: 'victoria-harbourfront',
    parent: 'victoria',
    image: '/maps/pier.jpg',
    width: 2000,
    height: 1200,
    caption: 'The Otter pier and harbourfront as built in the Unreal level, straight down (unlit, 10 cm a pixel, Dec 10). North is up: the Otter on its pier, the forecourt plaza and market row below it, the Pac checkpoint and seaplane float to the right, Wharf Street along the bottom.',
    source: 'Orthographic capture of LVL_MV_Prologue_Pier, centre (-6500, 8000) cm, 200 m wide',
    source_url: '',
    layers: [
      { id: 'zones', label: 'Zones', type: 'areas', on: true, items: [
        { name: 'Forecourt plaza', x: 59, y: 59 }, { name: 'Market row', x: 69.5, y: 86 }, { name: 'Car park', x: 49.5, y: 71 },
        { name: 'Wharf Street', x: 78, y: 93 }, { name: 'Harbour Walk parks', x: 22, y: 84 }, { name: 'South Wedge garden', x: 20, y: 54 },
        { name: 'Marina', x: 9, y: 22 }, { name: 'Seaplane float', x: 89.5, y: 28 }, { name: 'Inner Harbour', x: 66, y: 20 },
      ] },
      { id: 'pac', label: 'Pac sites', type: 'pac', on: false },
    ],
  },
};
