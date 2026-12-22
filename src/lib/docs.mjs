// The project's Google Docs and where their content lives now. Shown on /design-docs/.
// Jordan, Dec 21 (5:37 PM PT): the Codex holds everything, the GDD and TDD included.
// role: moved = copied into the Codex on Dec 21 (codex = the slug of its page there); the Doc is kept, frozen, as history.
// summary = the Codex is master and the Doc keeps short versions that point here. master = still lives in Google Docs.
const doc = (id) => `https://docs.google.com/document/d/${id}/edit`;
export const DOC_GROUPS = [
  { title: 'Game design (GDD)', note: 'Moved into the Codex on Dec 21 (Design section). The Google Docs are kept as frozen history.', docs: [
    { title: 'Megavan GDD (hub)', url: doc('1K_vdlvyYjiPiJhFll9LABFKM6zsyuYW9ySWz10q69PA'), role: 'moved', codex: 'game-design-gdd', what: 'What the game is, gameplay, choices and consequences, story and cast overview, open design questions.' },
    { title: 'Megavan GDD: Gameplay Design', url: doc('1poKQtM5Qkt5ZK4iVD_wVQqBM37GaspOzEFKaT_vdyYs'), role: 'moved', codex: 'gameplay-design', what: 'Moment-to-moment design for the docks slice: combat, crew, weapons, shooting feel.' },
    { title: 'Megavan GDD: Prologue Story', url: doc('17E7kZk4WmpV5gS60_D2hTgfhzmJfWWYGZn08m8cS7Is'), role: 'moved', codex: 'prologue-story', what: 'The locked prologue told as a story, with its art. The script itself lives in the Codex as scenes.' },
    { title: 'Megavan GDD: Prologue Demo Plan (draft)', url: doc('1457GMggKjIcN1cbggadr-xnFrCO2OPf_2RLtoQH4qAw'), role: 'moved', codex: 'prologue-demo-plan', what: 'Beat map, what the demo builds and skips, blockout order.' },
  ] },
  { title: 'Technical design (TDD)', note: 'Moved into the Codex on Dec 21 (Design section). The Google Docs are kept as frozen history.', docs: [
    { title: 'Megavan TDD (hub)', url: doc('1O3lnee7PM_bGEEbpJZRB64psoq0_ldZAyd2hBJpfX0Q'), role: 'moved', codex: 'technical-design-tdd', what: 'Targets, toolchain, pipeline, standing rules, engine gotchas, status.' },
    { title: 'Megavan TDD: Gameplay Systems', url: doc('1P0MS0CSFxvjVcw5yVJ_F79ME9T7jk5Gga3rTIaAZbnI'), role: 'moved', codex: 'gameplay-systems', what: 'Ability framework, shooting, cover, crew and swap, health, input, HUD, pawn split.' },
    { title: 'Megavan TDD: Environment', url: doc('1CKhwt20tsQaDL0g99PBu49N7Sho7AffYSxnxfpbo3a0'), role: 'moved', codex: 'environment-tech', what: 'Levels, texture sets and import, greybox, harbour build history.' },
    { title: 'Megavan TDD: Characters', url: doc('1Y2G_XS0veWzRIpWVJVfKxT64M4ND0lOTI7MedGGotAU'), role: 'moved', codex: 'character-tech', what: 'Heads, MetaHuman conform and assembly, heights, walkers, animation.' },
    { title: 'Megavan TDD: Character Dressing Workflow', url: doc('1oSNq9R0k2YXRQxSaDD4Q83PvxFNgKnsgTjL_O-a9oZ8'), role: 'moved', codex: 'character-dressing-workflow', what: 'The locked way to dress characters in free MetaHuman wardrobe items.' },
    { title: 'Megavan TDD: Bald Conform Workflow', url: doc('1dNj5mYQgUJFXSnlQeWITHZ_AmVCeEaGctfkDsyrXCzo'), role: 'moved', codex: 'bald-conform-workflow', what: 'Conforming a MetaHuman head from a bald reference.' },
    { title: 'Megavan TDD: Hair Grooms Workflow', url: doc('1nMT-Z1T-xVwlNnBWdwsP2uqjvTTlrUrtRJzboAau0kk'), role: 'moved', codex: 'hair-grooms-workflow', what: 'Putting hair, beards and stubble back on as grooms.' },
    { title: 'Megavan TDD: Clothing and Gear (history)', url: doc('1v4PWyX-v4toL8D_0RFcEa7hjQMxUcTPMeiaNiZTG-V4'), role: 'moved', codex: 'clothing-and-gear-history', what: 'Superseded Z-Weave route, kept as history.' },
    { title: 'Megavan TDD: Team, Protocols and Claude Tooling', url: doc('1wy_HurzqWmktVq9Ycb3oJJNRAYzV-RL8bgR8yiN2zDA'), role: 'moved', codex: 'team-protocols-and-claude-tooling', what: 'The Claude leads, protocols, skills and the learnings log.' },
    { title: 'Megavan Asset Credits', url: doc('1mmA2YjkDVQudlLq6kvTKC_w0oMN5oVMpc469CdtGoFY'), role: 'moved', codex: 'asset-credits', what: 'Third-party assets that need attribution, and the licence watch list.' },
    { title: 'Megavan: Collaborator Onboarding', url: doc('14jjcFdv2fdosh-rBQ90R-WR5dEVm7c8VGM591n_yXCw'), role: 'moved', codex: 'collaborator-onboarding', what: 'Getting a new collaborator set up.' },
    { title: 'Megavan: C++ setup for collaborators', url: doc('17ovjWa-lUJoUs9BB2KrVLK42N4BL-aCxVtakbSi4MuM'), role: 'moved', codex: 'cplusplus-setup-for-collaborators', what: 'C++ toolchain for collaborators.' },
  ] },
  { title: 'Lore and art docs (the Codex is master now)', note: 'Since Dec 21 the Codex is the source of truth for lore, brands, characters, places and art. These Docs keep short versions and older history; where they disagree with the Codex, the Codex wins.', docs: [
    { title: 'Megavan GDD: World Bible', url: doc('1Rf-6QGtxRtVm6PaXCkfDtDm3M_leNOtHh4_y4mSIQNA'), role: 'summary', what: 'Setting, peoples, history, the glow, factions. Detail lives in the Codex World section.' },
    { title: 'Megavan GDD: Brand Bible', url: doc('1QHlHCjRbOSCH54vRCj-wzq21ikvVQHDcZM2PEQgsA1A'), role: 'summary', what: 'In-world brands and marks. Its Changes list beats its section 2. Current marks are on the Codex brand pages.' },
    { title: 'Megavan GDD: Art Bible', url: doc('1Xc848gWjMwGeCqLCMS51UelPsQub66j78mXnCrD-760'), role: 'summary', what: 'Visual rules and cast looks. Current rules: the Codex guide "Art direction rules".' },
    { title: 'Megavan GDD: Concept Art', url: doc('1bpA7WjxUFp_35B8HGcXK9BNhLx01Fo0xuqoMglxRTBQ'), role: 'summary', what: 'Catalogue of concept art up to Dec 10. New art is filed in Codex galleries.' },
    { title: 'Megavan GDD: Worldbuilding Method', url: doc('1tclgWsighL3NLL0ZxTCAGpOT9KrXwTPB5Vih_hriyJM'), role: 'summary', what: 'The seven-level method and its traps.' },
    { title: 'Megavan Prologue Props: Approved, Revisions and Still Needed', url: doc('1NrO1GLm-84ZIYYcvA4gh7biQjwP9psa5GubwD1wdgxY'), role: 'summary', what: 'Prop review doc (Nov 26).' },
    { title: 'Megavan Vehicles: Existing Art, Direction and Revisions', url: doc('1mkfs4Yr9Up2BrEgia7CJok0fwvwFLIEqrlc1CuTkqdg'), role: 'summary', what: 'Vehicle review doc (Nov 26).' },
  ] },
  { title: 'Index and logs', note: '', docs: [
    { title: 'Megavan Docs Index (start here)', url: doc('1y7rofbPvtBSkDC3ENNHSgQ8KIONNZND6U5K3_C_XmIk'), role: 'master', what: 'Where every Google Doc lives.' },
    { title: 'Megavan Dev Log', url: doc('1Qfi_5zLP1WmvRhK0KFtS7NALHvpEtTkIWO-MdeX_lAg'), role: 'master', what: 'Daily record: built, decisions, blockers.' },
  ] },
];
