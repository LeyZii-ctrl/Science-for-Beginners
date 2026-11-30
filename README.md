# Science Quest for Kids

An educational website (HTML5, CSS3, vanilla JavaScript) that helps beginners learn science through three topics: **Animals** (fully implemented), **Plants** and **Recycling** (each with 40+ items or entries, detail pages and a quiz).

## How to run
1. Open the `science-for-beginners` folder in VS Code.
2. Install the **Live Server** extension, right-click `index.html` → **Open with Live Server**.
3. Google Fonts (Poppins, Nunito Sans) need an internet connection; system fonts are used as a fallback.

## Project overview
Interactive learning site with a searchable/filterable collection of 35 animals, detail pages, a 10-question quiz, and introductory Plants and Recycling pages, all sharing one design system.

## Objectives (draft – edit to match your documentation)
**General:** Help beginners, especially elementary students, learn about animals, plants and recycling in an engaging way.
**Specific:** (1) Present 35 animals with photos and facts; (2) provide instant search and category filters; (3) give each animal a detail page; (4) assess learning with an animal quiz; (5) introduce plants and recycling concepts.

## Scope and limitations
- In scope: Home, Animals (cards, search, filters, detail pages, quiz, Animal of the Day), Plants intro, Recycling intro, About.
- Not yet implemented: plant entries, plant quiz, recycling sorting game (pages show "coming soon" messages; no fake content).
- Static site: no database, no accounts, quiz scores are not saved.
- Animal photos are supplied manually; **`elephant.jpg` is still missing** and shows a placeholder.

## Target users
Beginners and elementary students, plus parents and teachers guiding them.

## Functional requirements
- Navigation across 5 main pages (sticky bar, mobile hamburger menu).
- Instant animal search; category filters (All, Mammals, Birds, Aquatic, Insects).
- Animal detail page via `animal-details.html?id=<id>` with previous/next and related animals.
- Animal of the Day (by date, plus a "Show another animal" button).
- 10-question quiz with progress bar, feedback, explanations, final score and retry.
- Rotating "Did You Know?" facts with Previous/Next.
- Image fallback chain: `.jpg` → `.jpeg` → `.png` → `.webp` → placeholder.

## Non-functional requirements
Responsive (375 px → 1440 px+), no horizontal overflow, keyboard accessible (skip link, focus styles, ARIA labels), `prefers-reduced-motion` respected, no external libraries, runs from Live Server.

## Content and features
See the functional requirements. Data lives in `assets/data/` so content can be edited without touching the page code.

## Sitemap
```
Home (index.html)
├── Animals (animals.html)
│   ├── Animal Details (animal-details.html?id=…)
│   └── Animal Quiz (animal-quiz.html)
├── Plants (plants.html)
├── Recycling (recycling.html)
└── About (about.html) – includes Why Learn Science? and Image Credits
```

## User navigation flow
Home → choose topic → Animals → search/filter → Learn More → Detail (previous/next/related) → Back to Animals → Animal Quiz → Retry or return.

## Design choices
Green-and-cream nature theme; palette `#166534 #22A06B #DCFCE7 #FAFAF5 #DDF4FF #FEF3C7 #172B24`; Poppins headings, Nunito Sans body; rounded cards, soft shadows, subtle leaf decorations; real photographs instead of cartoons/emojis; accent colors per topic (orange/green, green, sky/teal).

## Technologies used
HTML5, CSS3 (custom properties, grid, flexbox), vanilla JavaScript (ES6), Google Fonts, VS Code Live Server.

## Folder structure
```
science-for-beginners/
├── index.html  animals.html  animal-details.html  animal-quiz.html
├── plants.html  plant-details.html  plant-quiz.html
├── recycling.html  recycling-details.html  recycling-quiz.html
├── quizzes.html  mini-games.html  fun-facts.html  about.html
├── README.md
└── assets/
    ├── css/    style.css (design system), responsive.css
    ├── js/     main.js (nav, footer, helpers, facts), animals.js, animal-details.js, quiz.js,
    │       recycling-details.js, recycling-quiz.js (plus plants, games and fun-facts scripts)
    ├── data/   animals.js, plants.js, recycling.js
    └── images/ animals/  plants/  recycling/  backgrounds/
```

## Recycling module
- **24 items (Glass 3, Metal 6, Paper 9, Plastic 6)** (Glass, Metal, Paper, Plastic) in `assets/data/recycling.js`. Each item has a short description, how to recycle it, what it becomes, a fun fact and **2 or 3 reuse ideas** (marked as needing a grown-up helper or not).
- `recycling.html`: 3 R's, searchable/filterable item explorer, journey of a bottle, plastic numbers table, waste segregation bins, recycling facts, quiz and sorting-game links, daily Eco Challenge checklist (saved in the browser with localStorage) and tips.
- `recycling-details.html?id=<item id>`: photo, recycling tips, fun fact, 2 or 3 reuse ideas, related items, previous/next.
- `recycling-quiz.html`: 16-question bank, 10 random questions each try, instant feedback and score. Add questions at the top of `assets/js/recycling-quiz.js`.
- Photos: see `IMAGES-NEEDED-recycling.md` for the exact file name and folder of each of the 24 photos Craft photos (66, for the Craft Corner and the TRY IT cards) are listed in `IMAGES-NEEDED-crafts.md` and go in `assets/images/crafts/`.
- `craft-corner.html` (Fun Zone): The Craft Lab has 66 step-by-step crafts, one for every "Give It a Second Life" idea plus 5 original projects. Each craft has a materials checklist and step-by-step cards. Steps for crafts with a reference photo are written to match that photo (52 photos are in `assets/images/crafts/`). Data lives in `assets/data/crafts.js`; the TRY IT buttons on the item pages link to `craft-corner.html#<craft id>`.

## Adding content
- **Missing animal photo:** save it as `assets/images/animals/elephant.jpg` (png/webp/jpeg also work).
- **Plants:** add photos to `assets/images/plants/`, then add entries to `PLANTS` in `assets/data/plants.js` (schema in the file). Cards render automatically and the "coming soon" message disappears.
- **Image credits:** fill `credit.source / photographer / license` for each animal in `assets/data/animals.js`; they appear in the table on `about.html#credits`.
- IUCN conservation statuses in `animals.js` should be verified against iucnredlist.org before final submission.

## Testing procedures (checklist – record your own results)
1. Open every page; confirm nav links and the active indicator work.
2. Animals: search "pen" (Penguin etc.), search nonsense (empty message), click each filter, confirm 20 cards under "All Animals".
3. Click Learn More on several animals; test Previous/Next, Back, related cards, and an invalid id.
4. Quiz: answers are hidden until chosen; feedback + explanation; Next; final score; Retry.
5. Resize to 1440, 1024, 768, 375 px; check no horizontal scrolling and that the hamburger menu works.
6. Keyboard-only navigation; enable "reduce motion" in the OS and confirm animations are minimal.
7. Remove an image file temporarily to confirm the placeholder appears.

## References and credits
Add photo sources/licenses via the About page credits table. Animal facts are written for beginners; verify against sources such as IUCN Red List, National Geographic Kids, Smithsonian's National Zoo and WWF, and cite what you use. Fonts: Google Fonts (Open Font License).
