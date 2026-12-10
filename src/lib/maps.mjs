// Maps the Codex knows about. Pins live on articles: map: {id, x, y} in percent of the image.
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
    caption: 'Victoria as built in the Unreal level, from above: James Bay and the inner harbour in the middle, the Otter pier on the harbour strip. North is up. Skyscraper spots follow the Dec 9 blockout; the skytrain route is not drawn yet.',
    source: 'Skyline plan top-down, cleaned (project files: skyline-plan/plan-topdown-v2.png)',
    source_url: '',
  },
};
