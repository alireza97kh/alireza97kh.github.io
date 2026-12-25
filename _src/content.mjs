// All words and facts on the site live here. Edit this file, then run:  node _src/build.mjs
// Text fields may contain inline HTML. Keep facts to what is true and checkable.

// Stills are files in assets/stills/, kept in the site so they load without YouTube.
// They are 1280 by 720 unless a still gives its own w and h.
const still = (name) => `assets/stills/${name}.jpg`;
const docs = 'https://alireza97kh.github.io/zerotogame-docs/';

export const site = {
  name: 'AliReza Khishvand',
  role: 'Unity gameplay and multiplayer engineer',
  url: 'https://alireza97kh.github.io',
  description:
    'AliReza Khishvand is a Unity gameplay and multiplayer engineer. Server-authoritative netcode for a hero shooter with 100K+ players, a mobile builder shipped to 106K+ installs, and Unity tools published as ZeroToGame.',
  email: 'alireza97khish@gmail.com',
  portrait: 'AliReza.jpg',
  year: 2026,
  links: {
    linkedin: 'https://www.linkedin.com/in/alireza-khishvand/',
    github: 'https://github.com/alireza97kh',
    youtube: 'https://www.youtube.com/@ZeroToGameByAliReza',
    cv: 'https://drive.google.com/file/d/1RJ_dEmfswGEuA69y7QDsPD8OHEHMpFmJ/view',
    assetStore: 'https://assetstore.unity.com/publishers/146836',
    docs,
  },
};

export const home = {
  title: 'AliReza Khishvand, Unity gameplay and multiplayer engineer',
  hero: {
    heading: 'Unity multiplayer that stays fair under lag',
    lede:
      'I’m AliReza Khishvand, a gameplay and systems engineer. Since 2017 I’ve built server-authoritative netcode for a hero shooter with 100K+ players, shipped a mobile builder to 106K+ installs as its only engineer, and released Unity tools as ZeroToGame.',
    primary: 'Start a project',
    secondary: 'See the work',
    figure:
      '<b>Fig. 1</b> Lag compensation, as built for Pookeh. The server rewinds to the tick the shooter saw, checks the hit there, then confirms it.',
  },
  proof: [
    { label: 'Registered players', value: '100K+', note: 'Pookeh, hero shooter' },
    { label: 'Mobile installs', value: '106K+', note: 'Everyone’s Train Town' },
    { label: 'Festival awards', value: '3', note: '9th Fajr International Game Festival' },
    { label: 'Released titles', value: '5', note: 'Unity and Cocos, since 2017' },
  ],
  work: {
    heading: 'Selected work',
    note: 'Five projects, from a festival-winning shooter to a three-month side game. Each has a write-up of what I built and the problems I solved.',
  },
  services: {
    heading: 'Ways to work together',
    note: 'Contract work and consulting for studios and founders, done remotely.',
    items: [
      {
        title: 'Contract Unity development',
        text: 'I join your team or work as the only engineer, from prototype to store release. Gameplay systems, economy, UI, SDK integrations, Addressables content pipelines, and performance work for mid and low-end devices.',
        example: { label: 'Everyone’s Train Town, sole engineer', href: 'work/train-town.html' },
      },
      {
        title: 'Multiplayer architecture and consulting',
        text: 'Server-authoritative design, lag compensation, client-side prediction, matchmaking and tournaments. I work with Photon PUN2 and Fusion, Mirror and Netcode for GameObjects, and have written a TCP/UDP layer from raw sockets.',
        example: { label: 'Pookeh, lag compensation and hit validation', href: 'work/pookeh.html' },
      },
      {
        title: 'Unity tools',
        text: 'Packages I build and maintain as ZeroToGame, published on the Unity Asset Store with a quick start, a manual and a changelog for each.',
        example: { label: 'ZeroToGame tools', href: 'tools/index.html' },
      },
    ],
    fulltime: 'I’m also open to full-time roles, remote or with relocation.',
  },
  tools: {
    heading: 'ZeroToGame tools',
    note: 'Unity packages I publish on the Asset Store. Each comes with full documentation.',
  },
  about: {
    heading: 'About',
    paragraphs: [
      'I’m a Unity gameplay and systems developer, working professionally since 2017 and specialised in real-time multiplayer. I turn game ideas into systems that hold up in production, from core gameplay loops to multiplayer architecture.',
      'I’ve shipped a multiplayer hero shooter, a mobile simulation builder and casual games, and spent three years on a MOBA prototype with my own networking layer. I’ve been the only engineer on a project and one developer in a studio of more than 100 people.',
      'I also run ZeroToGame: Unity packages on the Asset Store, and a YouTube channel where I show the systems and experiments behind the games.',
    ],
    stack: [
      ['Multiplayer', 'Photon PUN2, Photon Fusion, Mirror, Netcode for GameObjects, TCP and UDP sockets, WebSocket'],
      ['Unity', 'C#, URP, Addressables, editor scripting, ScriptableObjects, DOTween'],
      ['Architecture', 'Server-authoritative design, state machines, MVC, client-side prediction, input-based networking, lag compensation, object pooling'],
      ['Integrations and tools', 'Zepeto SDK, Gmail OAuth, Cocos Creator, Git and GitHub, Agile and Scrum'],
    ],
  },
  experience: {
    heading: 'Experience',
    items: [
      {
        when: 'Sep 2024 – Present',
        who: 'Alif Game Studio',
        role: 'Senior Unity developer, sole engineer',
        what: 'Sole engineer on Everyone’s Train Town, shipped to iOS and Android with 106K+ installs. Built all gameplay systems: economy, locomotion, UI, Gmail OAuth, Zepeto SDK and a live content pipeline on Addressables.',
      },
      {
        when: 'Sep 2023 – Sep 2024',
        who: 'ANU Game Studio',
        role: 'Unity developer',
        what: 'Lead technical developer on Pookeh, a hero shooter that passed 100K players and won Best Action Game, Best Technical Achievement and an honorary art diploma at the 9th Fajr International Game Festival. Owned the competitive multiplayer stack.',
      },
      {
        when: 'Mar 2020 – Jul 2022',
        who: 'Badbadak Haft Aseman',
        role: 'Gameplay and systems developer',
        what: 'Shipped WordRace and Backgammon, two published multiplayer mobile games built in Cocos Creator at a studio of 100+ people. UI systems, leaderboard architecture, gameplay programming and real-time multiplayer features.',
      },
      {
        when: 'Jul 2017 – Mar 2020',
        who: 'Dobiel Game Studio',
        role: 'Solo developer',
        what: 'Built a MOBA prototype alone over three years: custom TCP/UDP networking, server-authoritative architecture and client-side prediction.',
      },
    ],
  },
  quotes: {
    heading: 'From people I’ve worked with',
    items: [
      {
        text: 'A person with high perseverance, speed in learning, interest in progress, and challenges.',
        name: 'Ebrahim Karimi',
        role: 'Badbadak Haft Aseman',
      },
      {
        text: 'It was a really pleasure for me to work with AliReza. We worked perfectly together. He is a hard-working and motivated programmer. He has good experience in game development. He was one of the most talented and successful programmers on the Wini team.',
        name: 'Sajad Imani',
        role: 'Badbadak Haft Aseman, Wini team',
      },
    ],
    source: 'Read the recommendations on LinkedIn',
  },
  videos: {
    heading: 'On YouTube',
    note: 'ZeroToGame by AliReza: gameplay showcases and the systems behind them.',
    items: [
      { title: 'Everyone’s Train Town gameplay showcase', href: 'https://www.youtube.com/watch?v=F9coDnuH7TU', img: still('train-town'), alt: 'Everyone’s Train Town: an isometric town with tracks and buildings' },
      { title: 'Dobiel MOBA gameplay demo', href: 'https://www.youtube.com/watch?v=HMJwhbS_e68', img: still('dobiel'), alt: 'Dobiel: a hero beside a tower, with ability buttons on screen' },
      { title: 'DinoWay casual puzzle game', href: 'https://www.youtube.com/shorts/VS3cV1VbruY', img: still('dinoway'), alt: 'DinoWay: a blue dinosaur on the character screen' },
    ],
    channel: 'Open the channel',
  },
  contact: {
    heading: 'Tell me about your game',
    text: 'I take contract Unity work and multiplayer consulting, and I’m open to full-time roles. Send a few lines about the project and what you need.',
  },
};

// Order here is the order on the home page and in the next/previous links.
export const work = [
  {
    slug: 'pookeh',
    name: 'Pookeh',
    title: 'Pookeh: Company Fighters',
    card: {
      layout: 'lead',
      meta: 'PC and Android · Hero shooter · Lead gameplay developer',
      text: 'A team-based online hero shooter with 100K+ registered players. I owned the technical stack: multiplayer, server-side hit validation, lag compensation, the tournament system and core combat.',
      figures: [['Registered players', '100K+'], ['Festival awards', '3'], ['FPS gain', '20%+']],
    },
    still: { src: still('pookeh'), w: 760, h: 720, alt: 'Pookeh gameplay: heroes fighting across a grass map, seen from above' },
    lede: 'A team-based online hero shooter for PC and Android. I was lead gameplay developer and owned the technical stack, from server architecture to hit validation.',
    meta: 'ANU Game Studio · Sep 2023 – Sep 2024',
    video: { id: 'Ndxj9DbeLCI', label: 'Play gameplay', caption: 'Pookeh, competitive PvP gameplay' },
    links: [
      { label: 'Cafebazaar', href: 'https://cafebazaar.ir/app/com.PilehGames.Lotus' },
    ],
    facts: [
      ['Genre', 'Hero shooter, online PvP'],
      ['Engine', 'Unity'],
      ['Development', 'About 1 year'],
      ['Role', 'Lead gameplay developer'],
      ['Platform', 'PC and Android'],
      ['Network', 'Photon PUN2 and Fusion'],
    ],
    about: [
      'Pookeh (<bdi lang="fa" dir="rtl">پوکه؛ مبارزان کمپانی</bdi>) is a real-time online hero shooter set in a sci-fi future run by a multinational corporation. Players pick heroes and fight team battles.',
      'It reached 100,000+ registered players and won three awards at the 9th Fajr International Game Festival (1402), which had 200+ submissions and returned after a four-year break.',
    ],
    builtIntro: 'The team handled art and design. I owned the technical side, from the moment players connect to the end of the match.',
    built: [
      ['Multiplayer stack', 'Lobby, matchmaking, real-time room management and team assignment on Photon PUN2 and Fusion. Players go from menu to match in seconds.'],
      ['Server-side hit validation', 'All hit detection runs on the server. No client can fake a kill or change damage.'],
      ['Lag compensation', 'Latency of 150 ms or more is common on Iranian networks. I built a compensation layer on Photon Fusion’s tick-based rollback, so fights stay responsive and fair on poor connections.'],
      ['Tournament system', 'Bracket generation, match scheduling, result tracking, prize distribution and the UI, all synced with the multiplayer backend. Built from zero, with no existing framework.'],
      ['Core combat', 'Character controllers, weapon handling, reloads, abilities, hit detection and the feedback that makes combat feel good.'],
      ['Spectator mode', 'Eliminated players and observers can watch live matches, which the tournament scene needed.'],
      ['Performance', 'Profiled rendering and physics, then applied LOD, object pooling and draw call batching for a 20%+ FPS gain across target hardware.'],
    ],
    problems: [
      [
        'High latency was the main gameplay problem. A fair competitive shooter for this audience had to work on connections where 150 ms is normal.',
        'Lag compensation on Photon Fusion’s tick-based system, with server-side rollback and validation. Each client predicts locally and the server stays authoritative. Packet loss stayed at 5% or less, even on worst-case networks.',
      ],
      [
        'The tournament system started from nothing: no schema, no bracket logic, no backend, no UI. The only requirement was that players need to compete in tournaments.',
        'I designed the whole system: a bracket generation algorithm, match scheduling tied to Photon room creation, server-synced result tracking and prize distribution. It shipped on time and was tied to a measurable rise in daily active users and in-app purchase conversion.',
      ],
      [
        'Players use a wide range of mid and low-end Android hardware. Some devices reached 60 FPS, others dropped below 30.',
        'Profiling showed the bottlenecks in rendering (overdraw, dynamic shadows) and physics (unnecessary collision checks). I applied LOD groups, GPU instancing, object pooling for projectiles and draw call batching. Average FPS rose by more than 20% across target devices.',
      ],
    ],
    results: {
      figures: [['Registered players', '100K+'], ['Festival awards', '3'], ['Max packet loss', '5%'], ['FPS gain', '20%+']],
      points: [
        'Competitive multiplayer that works on unreliable networks.',
        'A tournament system built from zero, tied to a rise in daily active users and in-app purchase conversion.',
        'Best Action Game (Golden Deer), Best Technical Achievement and an honorary diploma for artistic achievement at the 9th Fajr International Game Festival, among 200+ submissions.',
        'A competitive scene of 100K+ players grew around the game.',
      ],
    },
  },
  {
    slug: 'train-town',
    name: 'Everyone’s Train Town',
    title: 'Everyone’s Train Town',
    card: {
      layout: 'half',
      meta: 'iOS and Android · Simulation builder · Sole engineer',
      text: 'A railway-town builder with 106K+ installs. I was the only engineer on a team of eight and built every system: economy, trains, building, UI, SDK integrations and a live content pipeline.',
    },
    still: { src: still('train-town'), alt: 'Everyone’s Train Town gameplay: an isometric town with tracks, buildings and a train' },
    lede: 'A mobile simulation builder with 106K+ installs on iOS and Android. I was the only engineer on a team of eight and built every system from scratch.',
    meta: 'Alif Game Studio · Sep 2024 – Present',
    video: { id: 'F9coDnuH7TU', label: 'Play gameplay', caption: 'Everyone’s Train Town, gameplay showcase' },
    links: [
      { label: 'Google Play', href: 'https://play.google.com/store/apps/details?id=com.jr.mintrain' },
      { label: 'App Store', href: 'https://apps.apple.com/jp/app/%E3%81%BF%E3%82%93%E3%81%AA%E3%81%AE%E3%83%88%E3%83%AC%E3%82%A4%E3%83%B3%E3%82%BF%E3%82%A6%E3%83%B3/id6739932061' },
    ],
    facts: [
      ['Genre', 'Mobile simulation builder'],
      ['Engine', 'Unity'],
      ['Development', 'About 8 months to ship'],
      ['Role', 'Sole engineer'],
      ['Platform', 'iOS and Android'],
      ['Team', '8 people, 1 engineer'],
    ],
    about: [
      'Players build and run their own railway town: placing buildings, laying out tracks, running trains and growing an in-game economy.',
      'It shipped to iOS and Android as a live title. The team of eight included designers, artists and QA, and I wrote all of the gameplay code.',
    ],
    builtIntro: 'The art team provided assets and I made them into a game.',
    built: [
      ['Building and customization', 'Snap-to-grid placement with rotation, collision detection, upgrade paths and visual feedback. Players rearrange their town freely, with undo, redo and persistent saves.'],
      ['Train locomotion', 'Trains follow spline-based tracks with physics-influenced speed, acceleration curves and station stops. Several trains run at once without collisions or desync.'],
      ['In-game economy', 'Earning, spending, pricing and progression rewards tuned for a mobile loop, with production buildings, passive income and timed rewards.'],
      ['Addressables and ScriptableObject pipeline', 'A content system that lets the art team add new train types (models, stats, pricing) through a shared spreadsheet, without a new app build.'],
      ['SDK integrations', 'Gmail OAuth, so players keep their progress across devices, and the Zepeto SDK for character sync and social avatar features.'],
      ['UI', 'Every screen, menu, HUD element, shop and popup, built for touch input.'],
    ],
    problems: [
      [
        'The art team added new train types often, but every content change needed a full app build, a QA cycle and a store submission: one to two weeks per update.',
        'A live-update pipeline. Unity Addressables load assets remotely, and ScriptableObjects hold the data, synced from a shared spreadsheet. The art team updates the sheet and publishes Addressables, and new trains appear in the live game with no app rebuild.',
      ],
      [
        'One engineer and a full game: economy, locomotion, building, UI and SDKs at the same time, with a team and players waiting.',
        'Modular, decoupled architecture from the first day. Each system works on its own behind a clean interface, so adding a feature doesn’t break another. The game shipped on schedule.',
      ],
    ],
    results: {
      figures: [['iOS installs', '65K'], ['Android installs', '40K'], ['Total installs', '106K+'], ['App builds for new content', '0']],
      points: [
        'A team of eight shipped a complete mobile game with one engineer.',
        'Content that took two weeks to ship now takes hours, and the art team publishes it without engineering.',
        'iOS and Android at launch, with one identity across devices through Gmail OAuth and the Zepeto social layer.',
      ],
    },
  },
  {
    slug: 'dobiel',
    name: 'Dobiel',
    title: 'Dobiel: MOBA prototype',
    card: {
      layout: 'half',
      meta: 'PC · MOBA prototype · Solo developer',
      text: 'A multiplayer MOBA prototype on a custom TCP/UDP layer, server-authoritative with client-side prediction. Three years, no networking library.',
    },
    still: { src: still('dobiel'), alt: 'Dobiel gameplay: a hero beside a tower, with ability buttons on screen' },
    lede: 'A multiplayer MOBA prototype I built alone over three years, on a TCP/UDP networking layer written from raw sockets.',
    meta: 'Dobiel Game Studio · Jul 2017 – Mar 2020',
    video: { id: 'HMJwhbS_e68', label: 'Play demo', caption: 'Dobiel, server-authoritative multiplayer prototype' },
    links: [],
    facts: [
      ['Genre', 'MOBA, multiplayer'],
      ['Engine', 'Unity'],
      ['Development', 'About 3 years'],
      ['Role', 'Solo developer'],
      ['Platform', 'PC, prototype'],
      ['Networking', 'Custom TCP/UDP sockets'],
    ],
    about: [
      'Dobiel is a working MOBA prototype with heroes, lanes, creeps, towers and team objectives, built with no team and no networking framework.',
      'I started it to understand how competitive multiplayer games work at the infrastructure level. The networking layer, the server authority model and the game simulation are all built from first principles. The result is a near-complete playable demo.',
    ],
    builtIntro: 'Everything, with nothing beyond Unity and C#.',
    built: [
      ['TCP/UDP networking layer', 'Raw C# sockets: packet serialization, reliable and unreliable channels, connection management and reconnection. No third-party networking library.'],
      ['Server-authoritative architecture', 'Movement, combat, ability resolution and creep behaviour are computed on the server. Clients send inputs and receive world state.'],
      ['Input-based networking', 'Clients send discrete inputs (move, attack, ability) instead of positions, and the server simulates the game tick by tick. It is the model Valve’s Source engine uses.'],
      ['Client-side prediction and reconciliation', 'Clients predict their own hero’s movement so controls feel instant, then reconcile with server corrections when they arrive.'],
      ['Creep AI', 'Lane creeps with spawn logic, pathfinding along lanes, aggro ranges, a combat state machine and death and respawn sequences, all simulated on the server.'],
      ['Tower combat and hero abilities', 'Tower targeting, ranges, cooldowns and destruction. Hero abilities with cooldowns, hitboxes and projectiles, validated on the server.'],
    ],
    problems: [
      [
        'A MOBA has many entities (heroes, creeps, towers, projectiles) that must stay in sync on every client. Any desync makes the game unplayable.',
        'Server-authoritative state sync. Every tick, the server computes the world state and sends delta updates to each client. Clients never calculate outcomes.',
      ],
      [
        'Raw sockets mean handling packet fragmentation, out-of-order delivery, dropped connections and reliability yourself.',
        'A light reliability layer on top of UDP. Gameplay-critical messages such as ability use and deaths are acknowledged and resent if dropped. Position updates go over unreliable UDP, since a stale position is replaced by the next update.',
      ],
    ],
    results: {
      figures: [['Years of solo development', '3'], ['Third-party networking libraries', '0']],
      points: [
        'A near-complete playable multiplayer MOBA demo: heroes, lanes, creeps, towers and abilities, networked and in sync.',
        'The architecture informed what I built afterwards, including Pookeh’s lag compensation.',
        'Real-time systems designed and implemented from first principles, not only assembled from frameworks.',
      ],
    },
  },
  {
    slug: 'dinoway',
    name: 'DinoWay',
    title: 'DinoWay',
    card: {
      layout: 'narrow',
      meta: 'Android · Casual puzzle · Co-developer',
      text: 'A casual puzzle game built and published with two friends in 90 days. Players find their way by following procedurally generated footsteps.',
    },
    still: { src: still('dinoway'), alt: 'DinoWay: a blue dinosaur on the character screen' },
    lede: 'A casual mobile puzzle game built and published with two friends in three months, alongside a full-time job.',
    meta: 'Independent · Sep 2024 – Nov 2024',
    video: { id: 'VS3cV1VbruY', label: 'Play gameplay', caption: 'DinoWay, casual mobile gameplay' },
    links: [
      { label: 'Cafebazaar', href: 'https://cafebazaar.ir/app/studio.enchanters.dinoway' },
    ],
    facts: [
      ['Genre', 'Casual mobile puzzle'],
      ['Engine', 'Unity'],
      ['Development', '3 months'],
      ['Role', 'Co-developer, team of 3'],
      ['Platform', 'Android'],
      ['Status', 'Published'],
    ],
    about: [
      'Instead of waypoint markers or a minimap, players find their way by following footsteps the character leaves, generated as they play.',
      'It began as a side project with one question: what if navigation was part of the game world instead of a layer on top of it?',
    ],
    built: [
      ['Core mechanic', 'The footstep guidance system: the idea, the design and the implementation.'],
      ['Procedural footsteps', 'A real-time path generator creates footstep sequences ahead of the player and adapts to the level layout. Footsteps spawn, animate in and fade as the player moves.'],
      ['Player controls', 'Touch controls tuned for one-handed play, with clear input response.'],
      ['Feedback', 'Particles, sound triggers and animation hooks for the footstep reveal, player actions and puzzle completion.'],
    ],
    problems: [
      [
        'Casual games lose players in the first 30 seconds when navigation is confusing, and waypoint arrows break the feel of a character-driven puzzle game.',
        'Navigation inside the world: players follow their character’s footprints, with no overlays, arrows or minimap. It also works as a puzzle mechanic, because the footstep path isn’t always the obvious route.',
      ],
      [
        'Three months to design, build, test and publish a game, as a side project next to a full-time job.',
        'Tight scope: one core mechanic, polished well. Modular systems let the team design levels without new code. We published on schedule.',
      ],
    ],
    results: {
      figures: [['Days from start to store', '90'], ['People on the team', '3'], ['Core mechanic', '1']],
      points: [
        'A published game on Cafebazaar, built in 90 days as a side project.',
        'An original navigation mechanic, designed to solve a real problem in mobile games.',
        'Built in parallel with full-time work on Everyone’s Train Town.',
      ],
    },
  },
  {
    slug: 'wordrace-backgammon',
    name: 'WordRace and Backgammon',
    title: 'WordRace and Backgammon',
    card: {
      layout: 'text',
      meta: 'Mobile · Studio work at Badbadak · UI and gameplay developer',
      text: 'Two published multiplayer mobile games, built in Cocos Creator at a studio of more than 100 people. I worked on UI, the leaderboard system and gameplay for both.',
      figures: [['Published titles', '2'], ['People in the studio', '100+'], ['Years', '2']],
    },
    lede: 'Two published multiplayer mobile games at a studio of more than 100 people. I worked on UI, the leaderboard system and gameplay for both.',
    meta: 'Badbadak Haft Aseman · Mar 2020 – Jul 2022',
    links: [
      { label: 'WordRace on the web', href: 'http://wordrace.wini.games/' },
      { label: 'Backgammon on the web', href: 'http://backgammon.wini.games/' },
    ],
    facts: [
      ['Titles', 'WordRace and Backgammon'],
      ['Engine', 'Cocos Creator'],
      ['Development', 'About 2 years'],
      ['Role', 'UI and gameplay developer'],
      ['Platform', 'Mobile, published'],
      ['Studio size', '100+ employees'],
    ],
    aboutHeading: 'The studio',
    about: [
      'Badbadak Haft Aseman was a mobile game studio with 100+ employees across engineering, design, localization, QA and product. Working there meant task breakdowns, sprints, code reviews and shipping on schedule with a full team.',
      'WordRace is a real-time multiplayer word game and Backgammon is an online multiplayer board game. Both shipped commercially on mobile while I was at the studio, and both were built in Cocos Creator.',
      'The game servers have since been shut down. The web versions may still load at the links above.',
    ],
    built: [
      ['UI for both titles', 'Main menus, lobby screens, in-game HUD, results screens, settings and profile pages in Cocos Creator.'],
      ['Leaderboard system', 'Score fetching from the backend, ranking display, player highlighting, pagination and friend-list filtering, sized for both games’ active players.'],
      ['WordRace gameplay', 'Round timer, letter validation, scoring and the multiplayer game flow: turns, scores and match state across connected players.'],
      ['Backgammon gameplay', 'Dice rolls, legal-move validation, piece animation and the turn-based multiplayer flow, with state sync between players.'],
      ['Real-time multiplayer integration', 'Player synchronization, connection handling and real-time state updates for the online modes.'],
    ],
    learned: [
      'Cocos Creator: picking up its JavaScript and TypeScript environment and component model after Unity.',
      'Large teams: formal code review, sprint planning and coordination across departments.',
      'Two titles at once: context switching, clean code standards and keeping patterns separate between projects.',
      'A professional shipping pipeline: QA cycles, store submissions, localization and live-service support.',
    ],
    results: {
      figures: [['Published titles', '2'], ['People in the studio', '100+'], ['Years', '2']],
      points: [
        'Both games shipped commercially on mobile, on schedule and within the studio’s production cadence.',
        'A teammate’s LinkedIn recommendation calls me “one of the most talented and successful programmers on the Wini team”.',
      ],
    },
  },
];

export const toolsPage = {
  title: 'ZeroToGame tools',
  lede: 'Unity packages I build, use and maintain, published on the Asset Store as ZeroToGame. Each has a quick start, a full manual and a changelog.',
  support: {
    heading: 'Docs and support',
    text: 'Every package is documented at the ZeroToGame docs site. If you hit a bug or need a feature, email me with your package version and Unity version, and I’ll reproduce it against the right build.',
  },
};

export const tools = [
  {
    slug: 'inventorycore',
    name: 'InventoryCore',
    schematic: 'inventory',
    short: 'A framework-agnostic inventory system for Unity 6: items, stacking, weight, equipment, crafting, persistence and drag-and-drop UI, with no third-party dependencies.',
    lede: 'A complete, framework-agnostic inventory system for Unity 6. A pure C# data model with no MonoBehaviour god-objects and no hard coupling to a UI or a save system. Bring your own, and the core does the inventory correctly.',
    meta: 'Unity 6000.0 LTS+ · No third-party dependencies · Mono and IL2CPP',
    status: { live: true, label: 'Free on the Asset Store' },
    store: 'https://assetstore.unity.com/packages/tools/utilities/inventorycore-386756',
    docs: docs + 'inventorycore/',
    startTime: 'A working inventory in five minutes',
    glance: [
      ['Items', 'ScriptableObject definitions, an allocation-free <code>ItemStack</code>, GUID-stable IDs and an open <code>CustomData</code> bag'],
      ['Containers', 'Configurable capacity and weight, partial-stack fill, per-slot lock and filter'],
      ['Constraints', 'A pluggable <code>IInventoryConstraint</code>, built-in weight, category and quantity rules, AND/OR composition'],
      ['Equipment', 'Named slots, category filtering, automatic swap to backpack, a stat-provider bridge'],
      ['Crafting', 'Sync and async (UniTask or coroutine), atomic rollback, station and skill gates'],
      ['Persistence', 'A single JSON blob, schema versioning with migrators, loads that survive renamed items'],
      ['UI', 'Optional drag-and-drop panels with a screen-edge tooltip, fully replaceable'],
    ],
    namespaces: 'Core types live in <code>ZeroToGame.InventoryCore</code>. Persistence is in <code>ZeroToGame.InventoryCore.Persistence</code> and crafting in <code>ZeroToGame.InventoryCore.Crafting</code>.',
  },
  {
    slug: 'tycoon-gamecore',
    name: 'TyCoon GameCore',
    schematic: 'map',
    short: 'A tycoon and management framework: grid placement, 13 vehicle types with pathfinding, economy, map expansion and a pluggable save system.',
    lede: 'A reusable tycoon and management game framework for Unity. Grid placement, 13 built-in vehicle types with pathfinding, a pluggable economy, parcel expansion and a save system, wired together by one <code>TycoonManager</code> and a static event bus.',
    meta: 'Unity 2022.3 LTS+ · Event-driven · Pluggable save system',
    status: { live: true, label: 'On the Asset Store' },
    store: 'https://assetstore.unity.com/packages/tools/integration/tycoon-gamecore-385380',
    docs: docs + 'tycoon-gamecore/',
    startTime: 'A running tycoon scene in about ten minutes',
    glance: [
      ['Grid and placement', '2D cell tracking with a lifecycle-managed <code>PlacementManager</code>: preview, rotate, drag, confirm'],
      ['Structures', 'Abstract base classes, a visual state machine and a <code>StructureManager</code> registry'],
      ['Vehicles', '13 built-in types, hub stations (depot, garage, harbor), switchable junctions and BFS routing over 5 surface networks'],
      ['Economy', '<code>ITycoonCurrency</code>, <code>TycoonInventory</code> and resource-producing buildings with a repair flow'],
      ['Expansion', 'Township-style parcel unlock: buy, wait, and reveal new buildable regions'],
      ['Save system', 'A multi-slot <code>ITycoonSaveSystem</code>, PlayerPrefs by default and cloud-ready, through Newtonsoft.Json'],
      ['UI', 'Event-driven UI: edit panel, hub gates, vehicle picker, collision warnings, resource floats and a slot switcher'],
    ],
    namespaces: 'All runtime types live in <code>TycoonCore</code>. Systems talk only through the static <code>TycoonEvents</code> bus, so no manager references another directly.',
  },
  {
    slug: 'build-pipeline-tools',
    name: 'Build Pipeline Tools',
    schematic: 'queue',
    short: 'One-click Android and iOS builds, Addressables builds with cloud upload, and pre-build checklists, all driven from ScriptableObjects.',
    lede: 'An automated Android and iOS build pipeline for the Unity Editor. One-click multi-store builds, Addressables content builds with cloud upload, pre-build checklists and per-config player settings, all driven from ScriptableObjects.',
    meta: 'Unity 2021.3+ · Editor only · Android and iOS · Works without Odin',
    status: { live: false, label: 'In Asset Store review' },
    store: null,
    docs: docs + 'build-pipeline-tools/',
    startTime: 'Your first build in a few steps',
    glance: [
      ['Build configs as assets', 'One <code>BuildConfig</code> per target, such as <code>GooglePlayAAB</code> or <code>AppStore</code>, versioned and shareable'],
      ['Multi-build mode', 'Queue several variants and ship them one after another with one click'],
      ['Addressables automation', 'A content build and upload per config, deduplicated across shared builds'],
      ['Cloud uploaders', 'FTP, Amazon S3 and Aliyun OSS, or subclass <code>BuildAssetUploader</code> for your own'],
      ['Pre-build checklists', 'Required items block the Build button until satisfied, and optional pre-actions fix them automatically'],
      ['No Odin required', 'Ships with lightweight attribute stubs, and uses Odin Inspector automatically if it is present'],
    ],
    namespaces: 'Editor and runtime code live under <code>BuildPipelineTools</code>. The toolset is Editor-only, and every menu item sits under <strong>Tools › Build Pipeline</strong>.',
  },
];
