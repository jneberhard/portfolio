/** Content contract consumed by static case-study routes and metadata generation. */
export type CaseStudy = {
  slug: string;
  number: string;
  title: string;
  category: string;
  summary: string;
  liveHref: string;
  liveLabel?: string;
  repositoryHref: string;
  technologies: string[];
  challenge: string;
  approach: string;
  highlights: Array<{
    title: string;
    description: string;
  }>;
  outcomes: string[];
};

// Case-study copy lives outside the page component so the layout stays reusable and
// each slug has one source of truth for metadata, links, narrative, and outcomes.
export const caseStudies: CaseStudy[] = [
  {
    slug: "code-practice",
    number: "18",
    title: "CodePractice",
    category: "Developer learning & coding practice",
    summary:
      "A browser-based interview practice lab with 366 original coding challenges in nine languages, automatic grading, daily exercises, achievement badges, and configurable timed assessments.",
    liveHref: "https://code-practice-two.vercel.app/",
    repositoryHref: "https://github.com/jneberhard/code-practice",
    technologies: ["C# / .NET 10 WebAssembly", "JavaScript", "Web Workers", "Wandbox API", "Neon / PostgreSQL", "Vercel"],
    challenge:
      "I needed a way to keep my coding knowledge sharp, so I created CodePractice to help me practice problem-solving, strengthen my understanding of algorithms and data structures, and prepare for technical interviews. I wanted one place to explore programming languages and get immediate feedback rather than simply read solutions.",
    approach:
      "CodePractice brings practice problems, code editing, automated tests, and worked solutions into a single browser interface. A shared challenge catalog describes the same task across supported languages. C# compiles locally in a Web Worker using .NET WebAssembly; the other languages use a remote sandbox after consent. User accounts and a dedicated PostgreSQL database preserve practice results and support administrator-managed assessment workflows.",
    highlights: [
      {
        title: "Nine programming languages",
        description:
          "Practice the same challenge in C#, C++, Python, JavaScript, TypeScript, Java, PHP, C, or Ruby. Starter code, method signatures, drafts, and reference solutions adapt to the selected language.",
      },
      {
        title: "Feedback from real tests",
        description:
          "Run sample tests for immediate feedback, then submit against extended cases. Execution time limits and capped console output keep practice runs bounded; test results measure observed behavior rather than formally proving algorithmic complexity.",
      },
      {
        title: "Practice with purpose",
        description:
          "Use difficulty and topic filters, hints, and worked solutions to reinforce technical concepts; timed practice sessions help build confidence before an interview.",
      },
      {
        title: "Progress by language",
        description:
          "Separate drafts and results for each language let learners return to a partially solved problem or compare approaches without overwriting their work. Signed-in users can track completed challenges by language and earn ten achievement badges at progressive practice milestones.",
      },
      {
        title: "Daily challenge calendar",
        description:
          "Assign a coding challenge to a particular calendar day, revisit scheduled exercises, and build a regular problem-solving habit.",
      },
      {
        title: "Configurable assessments and account roles",
        description:
          "Test administrators choose the questions and number of exercises in timed assessments, then share recipient-bound invitation links and review saved results in their dashboard. A Super Admin role provides oversight of all accounts. Hints and worked solutions are hidden in assessment mode; scores reflect browser-graded practice tests, not proctored or tamper-resistant exams.",
      },
    ],
    outcomes: [
      "Creates a repeatable space for maintaining coding skills and practicing interview-style problems.",
      "Supports learning across nine languages through shared challenges and language-specific tools.",
      "Extends personal practice into configurable assessments with administrator-managed invitations and results.",
      "Demonstrates browser-based compilation, asynchronous worker execution, remote sandbox integration, automated test feedback, account management, and database-backed progress.",
    ],
  },
  {
    slug: "music-info-us",
    number: "11",
    title: "Music Info US",
    category: "Music discovery & API integration",
    summary:
      "A responsive music discovery application that connects artist and song search, US iTunes charts, genre browsing, and catalog detail pages through a shared music API.",
    liveHref: "https://musicinfous.netlify.app/",
    repositoryHref: "https://github.com/jneberhard/musicinfous",
    technologies: ["JavaScript / ES Modules", "Vite", "iTunes Search API", "Netlify Functions", "HTML / CSS"],
    challenge:
      "Music discovery needs consistent navigation between charts, search results, artists, and songs, even when upstream services return different data formats or become unavailable. The project also needed to recover from a former provider's subscription restriction and explain what its replacement catalog could reliably supply.",
    approach:
      "I organized the interface into page-specific JavaScript modules backed by a shared music data layer. iTunes search, lookup, and US song-chart responses are normalized into common artist and song objects. A Netlify Function exposes a fixed set of validated operations through /api/music, with the same handler used during local Vite development. The current discovery workflow requires no API key or subscription.",
    highlights: [
      {
        title: "Connected discovery paths",
        description:
          "Links song and artist searches with US top-song lists and genre charts. Catalog IDs travel in detail-page URLs, while song lookups can fall back to title and artist matching. Artist pages show popular catalog songs with duplicate entries filtered out.",
      },
      {
        title: "A focused serverless API",
        description:
          "Allows only GET requests and known chart, search, and lookup operations. Validates IDs and genres, bounds result counts and query length, and constructs requests against a fixed upstream. Successful responses include browser and shared-cache directives.",
      },
      {
        title: "Resilient data loading",
        description:
          "Shares identical requests while they are in flight, applies timeouts and a retry, and clears completed requests so later attempts can run. Detail pages provide loading, missing-result, and failure messages. Automated source-project tests cover upstream failures, proxy validation, chart parsing, and catalog lookups.",
      },
      {
        title: "Clear catalog context",
        description:
          "Song pages combine artwork, album, duration, genre, and catalog release date with links to Apple Music, YouTube search, Genius, and Wikipedia. The interface explains that catalog dates may differ from original releases; chart artists are derived from distinct artists appearing in the top songs.",
      },
    ],
    outcomes: [
      "Connects search, charts, genre exploration, and catalog details in a responsive browser experience.",
      "Replaces unavailable provider dependencies with a music discovery workflow that requires no API credentials.",
      "Demonstrates modular JavaScript, response normalization, validated serverless requests, request coordination, and graceful failure handling.",
      "Keeps data and hosting limits explicit: artist lists reflect song-chart appearances, catalog dates describe specific editions, and production music requests require the Netlify Function alongside the static build.",
    ],
  },
  {
    slug: "macro-play",
    number: "15",
    title: "Macro Play",
    category: "No-code desktop automation",
    summary:
      "A Python desktop app that records everyday mouse and keyboard workflows, turns them into an editable timeline, and replays them through reusable macro slots and global hotkeys.",
    liveHref: "https://github.com/jneberhard/macro-play/releases/latest",
    liveLabel: "Download desktop app",
    repositoryHref: "https://github.com/jneberhard/macro-play",
    technologies: ["Python", "Tkinter", "pynput", "JSON", "PyInstaller"],
    challenge:
      "Repetitive desktop work often spans applications without an automation API. Recording every raw input event produces a noisy, difficult-to-edit script, while replaying coordinates against the wrong window can make a workflow unreliable. The app needed to make recording, correction, timing, reuse, and stopping playback understandable without requiring users to write code.",
    approach:
      "I separated input recording, the action model, playback, global hotkeys, and window handling into Python modules behind a Tkinter interface. Raw events become readable text actions and compact mouse moves between interactions. Each timeline action stores timing, enabled state, and action-specific data in a versioned JSON document. A threaded player handles replay while the interface provides progress, pause, stop, and editing controls.",
    highlights: [
      {
        title: "From raw input to readable actions",
        description:
          "Captures clicks, drags, scrolling, typing, and special keys across the desktop. Consolidates dense mouse-coordinate recordings into editable moves and groups normal typing into readable Type text actions, while ignoring interactions with the recorder itself.",
      },
      {
        title: "An editor for reusable workflows",
        description:
          "Numbered macro slots keep separate timelines and unsaved state. Users can add, duplicate, reorder, disable, or delete actions, bulk-edit timing, and preview recorded cursor targets. Versioned .macro.json files keep recordings portable and inspectable.",
      },
      {
        title: "Controlled playback across applications",
        description:
          "Supports playback speed, pause and resume, repeat counts, looping, and a global emergency-stop shortcut. Window title, position, and size are recorded for restoration, and timing validation repairs invalid recorded waits when loading affected macros.",
      },
      {
        title: "Desktop delivery and discoverability",
        description:
          "Global shortcuts launch selected or saved macros while other applications have focus, with duplicate assignments rejected. A searchable F1 manual explains the workflow, and PyInstaller build scripts package desktop applications on the target operating system.",
      },
    ],
    outcomes: [
      "Turns repeated desktop tasks into editable, reusable workflows without a scripting requirement.",
      "Demonstrates event normalization, concurrent playback control, native input hooks, file-format design, and desktop packaging.",
      "Provides a downloadable Windows release and source-based workflows for other supported desktop environments.",
      "Makes practical limits explicit: playback sends real input, window matching depends on titles, global hooks require operating-system permissions, and packaged builds must be created on their target platform.",
    ],
  },
  {
    slug: "the-feud",
    number: "08",
    title: "The Feud",
    category: "Host-controlled team survey game",
    summary:
      "A browser game that brings team setup, face-offs, answer reveals, strikes, steals, and scoring into one host-controlled experience, with six category packs and 60 rounds.",
    liveHref: "https://the-feud.vercel.app/",
    repositoryHref: "https://github.com/jneberhard/the-feud",
    technologies: ["Next.js", "React", "TypeScript", "Tailwind CSS", "Web Audio API", "Vercel"],
    challenge:
      "Hosting a survey-style team game means tracking more than visible answers. Face-offs determine control, wrong guesses produce strikes, the other team can steal, and the host must award the board total exactly once. The interface needed to keep that sequence clear while supporting flexible answers, editable teams, a countdown, and game-show feedback.",
    approach:
      "I modeled face-off, play, steal, and completion as explicit React game phases with TypeScript types. Revealed answers, banked points, incorrect guesses, strikes, and team totals are tracked separately so the display reflects the rules. Category data lives in a separate typed module, and the host controls the shared browser session from setup through the final score.",
    highlights: [
      {
        title: "A structured game loop",
        description:
          "Moves teams through face-offs, active play, three-strike transitions, steal attempts, and round completion. A phase check and awarded flag prevent the host from banking the same round twice, while the board total is derived from banked answers.",
      },
      {
        title: "Flexible answer handling",
        description:
          "Normalizes case, accents, punctuation, and spacing before comparing guesses. Phrase matching and filtered, lightly stemmed tokens accept common answer variations, while already-revealed matches are distinguished from new answers and incorrect guesses remain visible for review.",
      },
      {
        title: "Fast setup and reusable content",
        description:
          "Accepts a player roster, randomly distributes players between two teams, and allows custom team names. Six typed category packs cover work, family, kids, food, Hollywood, and music, each with ten rounds and explicit answer point values.",
      },
      {
        title: "Feedback designed for the host",
        description:
          "Combines visible control indicators, team rosters, answer reveals, and a 15-second answer timer. Browser-generated buzzer, bell, and timer sounds add feedback without separate audio assets, and the host can disable sound.",
      },
    ],
    outcomes: [
      "Consolidates team setup, round progression, answer handling, and scorekeeping into a shared browser experience.",
      "Demonstrates typed React state modeling, derived scoring, reusable content data, timer lifecycle management, and synthesized browser audio.",
      "Supports repeat play through shuffled rounds and six distinct category packs.",
      "Keeps scope clear: this is a host-controlled shared-screen game, with gameplay state held in the browser rather than persistent online rooms.",
    ],
  },
  {
    slug: "tour-of-utah",
    number: "17",
    title: "Tour of Utah",
    category: "Turn-based road-trip strategy game",
    summary:
      "A digital Utah board game that combines route planning, destination trivia, construction obstacles, and scenario cards for one to eight human and computer drivers, with local play and persistent online rooms.",
    liveHref: "https://road-trip-eta-two.vercel.app/",
    repositoryHref: "https://github.com/jneberhard/road-trip",
    technologies: ["React", "TypeScript", "Vinext / Vite", "Nitro / Vercel", "Drizzle ORM", "Neon / PostgreSQL"],
    challenge:
      "Turning a physical road-trip game into a browser experience meant translating movement rules, road categories, destination cards, trivia, and construction into consistent game state. The board needed to remain understandable as a connected map, computer drivers needed to complete trips, and online players needed to share progress without exposing each other's private cards or overwriting a newer turn.",
    approach:
      "I separated the TypeScript rules engine from the React interface and modeled the board as connected spaces and road edges. Explicit game phases govern rolling, movement, destination choices, card effects, trivia, and winning. Local games run without a database; online games persist room state through Drizzle and Neon PostgreSQL. Server actions check player identity, turn ownership, and state revisions, then return a player-specific view of the game. Vinext and Vite build the application, with Nitro producing Vercel deployment output.",
    highlights: [
      {
        title: "A playable road network",
        description:
          "Uses bundled road geometry and connected travel spaces to turn Utah destinations into a strategic board. Road categories, movement costs, intersections, and construction affect valid moves. The map is deliberately schematic for gameplay rather than turn-by-turn navigation.",
      },
      {
        title: "Rules and computer opponents",
        description:
          "Keeps movement, road changes, scenario cards, construction, and destination progress in a reusable rules engine. Supports up to eight drivers in mixed human and computer games, with tests covering map connectivity, player combinations, winning, and complete computer-played games.",
      },
      {
        title: "Persistent, player-specific rooms",
        description:
          "Uses six-character room codes and player tokens to connect online drivers. The server enforces turn and host permissions, rejects stale revisions, and filters private hands and pending choices before returning game state to each player.",
      },
      {
        title: "A complete destination experience",
        description:
          "Brings 80 destination cards and 479 questions into the game alongside a printable rule book and a password-protected shared map-label editor. Trivia responses are judged by the group because the supplied destination questions do not include an answer key.",
      },
    ],
    outcomes: [
      "Translates a physical game's cards, routes, obstacles, and turn sequence into an interactive browser experience.",
      "Supports database-free local play and persistent online rooms through a shared TypeScript rules model.",
      "Demonstrates graph-based game modeling, computer opponents, server-side action validation, private player views, and deployment beyond a standard Next.js build.",
      "Keeps product limits explicit: the board is for gameplay, trivia is group-judged, and online rooms require the configured database.",
    ],
  },
  {
    slug: "guess-it-live",
    number: "05",
    title: "Guess It Live",
    category: "Multiplayer trivia & media experience",
    summary:
      "A browser guessing game that brings music, film, literature, history, sports, and geography into host-led rooms, with individual answers, automatic scoring, and a leaderboard that carries across games.",
    liveHref: "https://guess-it-live.vercel.app/",
    repositoryHref: "https://github.com/jneberhard/named-that-tune",
    technologies: ["JavaScript / ES Modules", "YouTube IFrame API", "Vercel Functions", "Neon / PostgreSQL", "HTML / CSS"],
    challenge:
      "A group trivia game needs more than a question bank. The host must control playback and pacing while players submit answers on their own devices, rounds end consistently, and scores survive replays. Embedded videos also introduce unavailable clips and browser autoplay restrictions, while strict spelling checks can penalize players who know the answer.",
    approach:
      "I separated the browser game, category catalogs, and multiplayer interface into JavaScript modules. Single-device games work without a database; online rooms use a Vercel API function and Neon PostgreSQL. The host handles shared media while players receive focused answer screens. Room codes and join links connect participants, browser-saved host access supports returning to a room, and shared room state coordinates guesses, answer locks, round progression, and cumulative scores.",
    highlights: [
      {
        title: "One host, individual players",
        description:
          "Supports code-based rooms configured for up to 40 players, with separate host and player views. Players submit their own guesses without loading the host's YouTube player. Rooms expire after 24 hours, and the host can return using access saved in the same browser.",
      },
      {
        title: "Coordinated rounds and replay",
        description:
          "Combines answer locking, playback completion, and timers to advance rounds. Multiplayer autoplay saves guesses as players type. Replays keep the same room code and returning players, while the leaderboard accumulates points across games and preserves the latest game's score.",
      },
      {
        title: "Flexible, explainable scoring",
        description:
          "Normalizes case, spacing, punctuation, and accents before applying character-similarity matching to text answers. Numeric years require an exact match. Each round offers two points, skipped clips do not count against players, and single-device results allow the host to credit valid answer variations.",
      },
      {
        title: "Media with practical fallbacks",
        description:
          "Offers timed clips, full-song playback, and autoplay through YouTube. Text clues allow music and movie rounds without video; quotes and other trivia use text prompts. Unavailable songs are skipped in autoplay, and manual playback or a timestamped YouTube link helps the host recover from playback restrictions.",
      },
    ],
    outcomes: [
      "Supports both one-device play and multi-device group games through the same browser-based product.",
      "Connects media events, answer submission, scoring rules, room persistence, and repeat play into a complete game loop.",
      "Demonstrates external media integration, serverless persistence, asynchronous interface coordination, and modular content design.",
      "Makes deployment tradeoffs explicit: online rooms require the database, host recovery depends on browser-saved access, and YouTube playback remains subject to provider availability and browser policies.",
    ],
  },
  {
    slug: "stock-and-simmer",
    number: "16",
    title: "Stock & Simmer",
    category: "Connected pantry & meal planning",
    summary:
      "A full-stack kitchen app that turns what is on hand into meal ideas, weekly plans, and shopping lists, with private accounts and kitchen data synced across devices.",
    liveHref: "https://shopping-pantry.vercel.app/",
    repositoryHref: "https://github.com/jneberhard/shopping-pantry",
    technologies: ["Next.js", "TypeScript", "Prisma 7", "PostgreSQL / Neon", "Better Auth", "Vercel"],
    challenge:
      "Pantry inventory, recipes, and grocery lists are often managed separately, making it easy to buy ingredients twice or lose track of what a meal actually uses. The Shopping Pantry project needed to connect these workflows while handling different measurement units, partial packages, cooking corrections, private account data, and edits made on multiple devices.",
    approach:
      "I connected pantry records, recipe ingredients, meal plans, shopping extras, and cooking history through a relational Prisma and PostgreSQL model. Ingredient calculations compare compatible units and account for package sizes before determining what is missing. Better Auth establishes the account on the server, while local-first edits sync through validated transactions and optimistic revision checks. Independent record edits merge; competing changes to the same record require an explicit choice.",
    highlights: [
      {
        title: "Quantity-aware shopping",
        description:
          "Calculates missing ingredients from meal plans and pantry stock, converts compatible weight and volume units, and uses optional package sizes without guessing how much an unspecified can or bag contains. Shopping items are grouped by grocery aisle.",
      },
      {
        title: "Cooking that updates stock",
        description:
          "Scheduling a meal leaves inventory unchanged. Confirming a cooked meal records actual ingredient use and deductions; corrections recalculate the effect, and undo restores the deducted quantities. Recipe suggestions prioritize ingredients marked Use soon and skip expired stock.",
      },
      {
        title: "Private accounts and resilient sync",
        description:
          "Verifies sessions server-side and derives kitchen ownership from the authenticated account. Separate browser caches, atomic saves, revision checks, retryable offline edits, and explicit conflict resolution protect kitchen data across devices.",
      },
      {
        title: "Practical kitchen integrations",
        description:
          "Supports camera or manual barcode entry with product details remembered within the kitchen. Revocable, read-only calendar subscription links publish planned meals to Google or Apple Calendar while excluding pantry inventory and private notes.",
      },
    ],
    outcomes: [
      "Connects inventory, recipes, planning, shopping, and cooking history in one responsive application.",
      "Makes ingredient availability and shopping needs explicit through unit-aware calculations and reversible stock updates.",
      "Demonstrates relational domain modeling, server-side authorization, transaction-based persistence, and conflict-aware synchronization.",
      "Keeps the current scope clear: each account owns one private kitchen, and offline edits retry while the app is open; a fresh offline launch and household invitations are future work.",
    ],
  },
  {
    slug: "royalty-ops",
    number: "01",
    title: "Royalty Ops",
    category: "Multi-tenant operations platform",
    summary:
      "A full-stack platform that turns high-volume royalty data into validated statements, payment records, and dependable publisher ledgers.",
    liveHref: "https://royalty-ops.vercel.app/",
    repositoryHref: "https://github.com/jneberhard/royalty-ops",
    technologies: ["Next.js", "TypeScript", "Prisma", "PostgreSQL", "Vercel"],
    challenge:
      "Royalty administration combines large imports, rate rules, statements, payments, and historical balances. The system needed to keep those workflows understandable while isolating each organization's data and preserving a reliable financial trail.",
    approach:
      "I organized the application around a tenant-aware data model and a staged import workflow. Files are validated before royalty calculations change operational records, while statements, payments, and publisher balances remain connected through explicit database relationships.",
    highlights: [
      {
        title: "High-volume validation",
        description:
          "Processes imports of up to 50,000 rows and surfaces validation problems before downstream calculations and statements are produced.",
      },
      {
        title: "Tenant-aware architecture",
        description:
          "Scopes operational data by organization so publishers, statements, imports, and payments remain separated at the application and database layers.",
      },
      {
        title: "Connected financial workflow",
        description:
          "Carries approved data through rate calculations, statement generation, payment tracking, and publisher-ledger updates rather than treating each step as an isolated tool.",
      },
      {
        title: "Operational clarity",
        description:
          "Uses status-driven workflows and focused interfaces to make complex royalty operations easier to review, correct, and complete.",
      },
    ],
    outcomes: [
      "Consolidates importing, calculation, statement, payment, and ledger work into one application.",
      "Reduces the risk of invalid source data silently reaching financial outputs.",
      "Demonstrates scalable file processing, relational modeling, and multi-tenant application design.",
    ],
  },
  {
    slug: "kinledger",
    number: "02",
    title: "Family Loan Ledger",
    category: "Secure family-loan ledger",
    summary:
      "A role-based ledger that makes family advances, repayments, interest, and history transparent without sacrificing administrative control.",
    liveHref: "https://familyloanledger.com/",
    repositoryHref: "https://github.com/jneberhard/family-loan",
    technologies: ["Next.js", "TypeScript", "Prisma", "PostgreSQL", "CSV"],
    challenge:
      "Informal family loans become difficult to reconcile when balances, interest, and payments live in spreadsheets or message threads. The application needed exact calculations, a clear audit history, and different capabilities for administrators and family members.",
    approach:
      "I modeled advances, repayments, interest postings, and audit events as durable ledger records. Authorization is enforced on the server, and monthly interest operations are idempotent so a repeated request cannot post the same period twice.",
    highlights: [
      {
        title: "Exact interest calculations",
        description:
          "Uses day-count interest logic so balances reflect the timing of advances and repayments instead of relying on coarse monthly estimates.",
      },
      {
        title: "Idempotent monthly posting",
        description:
          "Protects recurring interest operations from duplicate execution and preserves a consistent ledger when requests are retried.",
      },
      {
        title: "Server-enforced roles",
        description:
          "Allows parent administrators to manage records while family-member accounts receive read-only access to the information intended for them.",
      },
      {
        title: "Portable records",
        description:
          "Provides audit history and CSV export so activity can be reviewed outside the interface and retained as a practical record.",
      },
    ],
    outcomes: [
      "Creates a single, understandable source of truth for balances and transaction history.",
      "Prevents duplicate monthly interest from changing balances during request retries.",
      "Demonstrates financial-domain modeling, authorization, auditability, and defensive backend design.",
    ],
  },
  {
    slug: "independent-sheets",
    number: "04",
    title: "Independent Sheets",
    category: "Digital sheet-music marketplace",
    summary:
      "A role-based marketplace where publishers can distribute rights-verified music files and purchases automatically produce royalty records.",
    liveHref: "https://independent-sheets.vercel.app/",
    repositoryHref: "https://github.com/jneberhard/independent_sheets",
    technologies: ["Next.js", "TypeScript", "Prisma", "Neon", "Vercel Blob"],
    challenge:
      "A sheet-music marketplace must serve buyers while respecting publisher ownership, file rights, media delivery, and royalty accounting. Those responsibilities needed to work as one coherent transaction rather than disconnected upload and storefront features.",
    approach:
      "I separated publisher and customer workflows through role-based access, stored structured catalog and purchase data in PostgreSQL, and used managed blob storage for PDFs, artwork, and audio previews. Purchase records connect directly to royalty and platform-share records.",
    highlights: [
      {
        title: "Rights-aware publishing",
        description:
          "Publisher workflows capture ownership confirmation before sheet-music files and previews become part of the catalog.",
      },
      {
        title: "Managed media delivery",
        description:
          "Uses Vercel Blob for durable PDF, image, and audio assets while keeping searchable catalog metadata in the relational database.",
      },
      {
        title: "Role-based experiences",
        description:
          "Separates publisher administration from customer discovery and purchasing so each user sees focused tools and appropriate permissions.",
      },
      {
        title: "Royalty-aware purchases",
        description:
          "Creates royalty and platform-share data as part of the purchase workflow, keeping commercial activity tied to accounting records.",
      },
    ],
    outcomes: [
      "Connects catalog management, media delivery, purchasing, and royalty records in one full-stack product.",
      "Gives independent publishers a structured way to present downloadable music and audio previews.",
      "Demonstrates authentication, authorization, relational commerce modeling, and cloud file storage.",
    ],
  },
  {
    slug: "weather-maps-api",
    number: "06",
    title: "Weather & Maps API Lab",
    category: "Secure external API integration",
    summary:
      "An interactive location-based forecast that combines Google Maps, Geocoding, and Weather APIs behind a validated Next.js server boundary.",
    liveHref: "/weather",
    repositoryHref: "https://github.com/jneberhard/portfolio",
    technologies: [
      "Next.js",
      "TypeScript",
      "Google Maps JavaScript API",
      "Google Weather API",
      "Google Geocoding API",
    ],
    challenge:
      "The experience needed to support permission-based current location, text searches, and map selection without exposing private server credentials or turning the portfolio into an unrestricted proxy for billable Google API requests. It also needed to remain useful when location permission, configuration, lookup, or an upstream service failed.",
    approach:
      "I separated browser mapping from server-side weather orchestration. A referrer-restricted browser key loads the interactive map, while a Next.js route validates location input and uses a private server key for geocoding and weather requests. The route then converts provider-specific responses into one typed result consumed by the interface.",
    highlights: [
      {
        title: "Separated credentials",
        description:
          "Uses a browser-restricted key only for rendering Google Maps and keeps the Weather and Geocoding key inside the server route and deployment environment.",
      },
      {
        title: "Flexible location workflows",
        description:
          "Supports device location with browser permission, city searches through forward geocoding, and map clicks with validated coordinates and reverse-geocoded labels.",
      },
      {
        title: "Defensive API boundary",
        description:
          "Checks request origin signals, coordinate ranges, query length, response fields, and trusted icon hosts before returning a normalized result to the browser.",
      },
      {
        title: "Cost-aware resilience",
        description:
          "Runs independent weather calls concurrently, caches upstream data for ten minutes, limits repeated requests, applies timeouts, and presents clear fallback states.",
      },
    ],
    outcomes: [
      "Demonstrates secure integration of browser and server APIs in one responsive product experience.",
      "Reduces duplicate billable requests through caching and lightweight rate limiting.",
      "Keeps the interface independent of Google's raw response schema through a shared TypeScript contract.",
    ],
  },
  {
    slug: "excel-combiner",
    number: "07",
    title: "Excel Combiner",
    category: "Privacy-first spreadsheet automation",
    summary:
      "A browser-based utility that turns many Excel exports into one deduplicated, source-aware workbook without uploading business files to a server.",
    liveHref: "https://excel-combiner-one.vercel.app/",
    repositoryHref: "https://github.com/jneberhard/excel-combiner",
    technologies: [
      "JavaScript",
      "SheetJS",
      "HTML",
      "CSS",
      "Browser File APIs",
      "Python / Pandas prototype",
    ],
    challenge:
      "I needed to consolidate many similarly structured Excel files and remove repeated records. Doing that manually was slow and error-prone, but the result still needed to preserve where each unique row came from. Because spreadsheets may contain private operational data, uploading them to an application server would also create unnecessary privacy and storage concerns.",
    approach:
      "I first expressed the workflow in a Python and Pandas desktop script, then translated it into a deployable browser application. The web version reads selected .xlsx files with SheetJS, builds a union of their column headers, adds a Source File field, normalizes cell values, and constructs a comparison key from every business-data column. A Set identifies repeated rows while deliberately excluding Source File from the duplicate comparison.",
    highlights: [
      {
        title: "Local-only processing",
        description:
          "Reads and writes workbooks inside the visitor's browser, so spreadsheet contents are never uploaded to Vercel or retained by an application backend.",
      },
      {
        title: "Reliable deduplication",
        description:
          "Normalizes dates, blanks, and cell values before comparing complete rows, while excluding the generated Source File field so provenance does not hide true duplicates.",
      },
      {
        title: "Source traceability",
        description:
          "Adds the originating filename to every retained record, allowing users to audit where combined data came from after the workbook is downloaded.",
      },
      {
        title: "Practical file workflow",
        description:
          "Supports drag-and-drop, multi-file and folder selection, custom output names, processing summaries, and filters for Excel temporary files and previous combined outputs.",
      },
    ],
    outcomes: [
      "Replaces a repetitive manual spreadsheet workflow with a reusable browser tool.",
      "Produces one clean workbook while preserving source-file context for each unique row.",
      "Demonstrates client-side file processing, data normalization, duplicate detection, and privacy-conscious product design.",
    ],
  },
  {
    slug: "worksync",
    number: "14",
    title: "WorkSync",
    category: "Tenant-isolated operations workspace",
    summary:
      "A Blazor operations platform that brings work orders, assignments, follow-ups, employees, dashboards, and reports into one role-aware workspace.",
    liveHref: "https://work-sync-plum.vercel.app/",
    repositoryHref: "https://github.com/jneberhard/WorkSync",
    technologies: ["Blazor", "C#", "ASP.NET Core", "EF Core", "PostgreSQL"],
    challenge:
      "Teams often track assignments, follow-ups, employees, and reporting across separate tools. WorkSync needed to centralize that work while isolating organizations, protecting confidential follow-ups, and giving each role an appropriate operational view.",
    approach:
      "I built the application around tenant-scoped entities and role-based workflows in ASP.NET Core. Blazor provides the interactive interface, EF Core manages relational persistence, and reporting views translate operational records into useful summaries and exports.",
    highlights: [
      {
        title: "Tenant isolation",
        description:
          "Associates operational records with an organization and applies that scope across queries and workflows to prevent cross-tenant access.",
      },
      {
        title: "Role-based workflows",
        description:
          "Adapts work-order, employee, assignment, and administrative capabilities to the responsibilities of each signed-in user.",
      },
      {
        title: "Confidential follow-ups",
        description:
          "Separates sensitive follow-up information from general work activity and limits visibility through server-side authorization.",
      },
      {
        title: "Operational reporting",
        description:
          "Combines dashboards with exportable reports so teams can monitor work and carry structured information into other processes.",
      },
    ],
    outcomes: [
      "Unifies recurring team operations in a consistent workspace.",
      "Demonstrates enterprise-oriented C# development beyond a single-user CRUD application.",
      "Applies multi-tenancy, authorization, reporting, and relational design to a realistic business domain.",
    ],
  },
  {
    slug: "loanlens-data-analysis",
    number: "12",
    title: "LoanLens Data Analysis",
    category: "Applied data analysis",
    summary:
      "An analysis of 4,269 loan applications paired with a transparent logistic-regression estimator that makes the model explorable in the browser.",
    liveHref: "https://data-analysis-nine-lilac.vercel.app/#estimator",
    repositoryHref: "https://github.com/jneberhard/Data_Analysis",
    technologies: ["Python", "Pandas", "NumPy", "Logistic Regression", "JavaScript"],
    challenge:
      "The project needed to move beyond charts and produce a reproducible answer to a practical lending question: how applicant characteristics relate to approval outcomes. The result also needed to be understandable to someone who did not write the analysis code.",
    approach:
      "I cleaned and explored 4,269 application records with Pandas and NumPy, compared approval patterns across applicant groups, and implemented logistic regression rather than relying on an opaque hosted prediction service. The fitted logic powers an interactive estimator on the deployed site.",
    highlights: [
      {
        title: "Reproducible preparation",
        description:
          "Uses a documented Python workflow to clean, transform, and inspect the application dataset before modeling.",
      },
      {
        title: "Evidence-based comparison",
        description:
          "Found nearly identical approval rates for self-employed and salaried applicants in the analyzed data, challenging a simple employment-status assumption.",
      },
      {
        title: "Custom regression model",
        description:
          "Implements the probability model with explicit inputs and coefficients, making the analytical path easier to inspect and explain.",
      },
      {
        title: "Interactive communication",
        description:
          "Turns a static analysis into a browser-based estimator so visitors can explore how inputs change the modeled probability.",
      },
    ],
    outcomes: [
      "Connects data preparation, statistical modeling, interpretation, and product presentation.",
      "Communicates a concrete finding from 4,269 records without overstating causation.",
      "Demonstrates how Python analysis can support an accessible interactive web experience.",
    ],
  },
];

/** Finds a case study by its URL-safe route segment. */
export function getCaseStudy(slug: string) {
  return caseStudies.find((caseStudy) => caseStudy.slug === slug);
}
