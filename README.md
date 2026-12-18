# MedAtlas

A medical-geography arcade game: vintage expedition field journal meets 1990s arcade cabinet.
Every answer comes with the story behind it, so you learn something each round.
Play it in the browser, no install: **https://adambish67.github.io/medatlas/**

## Game modes

### Journey (Farflung-style)
Five questions. Each has **at least 12 correct countries**, with at least one in every rarity tier. Pin **one** country per question on the world map.
Every correct answer scores, but rarer answers carry your expedition farther:

| Tier | Distance |
|---|---|
| 🟩 Familiar | +500 km |
| 🟦 Uncommon | +1,500 km |
| 🟪 Rare | +3,000 km |
| 🟨 Legendary | +5,000 km |
| ⬛ Miss | +0 km |

Your total earns a rank, from *Med Student* to *Legend of the Atlas*.

After you lock in, the game tells you **why** your country counts, shows a "deepest cut" (a legendary answer and its story) and lets you tap any answer to read its fact. The end screen recaps one fact per round.

### Mystery Case (Worldle-style)
One mystery country, six guesses. You start with one clue; each miss unlocks the next, from obscure to obvious.
Every wrong guess shows distance, direction and a proximity score, and the map glows from cold to hot.
When the case closes, the **case file** opens: the story of the country first, then all six clues (including the ones you didn't need), with your score alongside.

Both modes have a **daily puzzle** (the same for everyone, resets at local midnight) and unlimited **practice**.
Results can be shared as emoji grids. Stats and streaks are saved in the browser (localStorage).

### Question Bank
Every question, answer, fact and source is browsable at [`#/bank`](https://adambish67.github.io/medatlas/#/bank), with search and category filters. Today's daily puzzles stay locked until you play them.

## Categories
Outbreaks · Elimination · Tropical medicine · Epidemiology · Infectious disease · Global health · Nobel laureates · Drug discovery · Microbiology · Medical firsts · Eponyms · Vaccines · Public health · Medical history

New categories appear automatically when a question uses a new `cat` value.

## Running locally
It is a static site with no build step. ES modules need a web server, so from this folder:

```bash
python3 -m http.server 8000
```

then open http://localhost:8000.

## Adding questions
All content lives in [`js/data.js`](js/data.js).

**Journey questions** need:
- a list of correct countries that is **objectively defensible** from one named source (a WHO list, a Nobel record, a fact sheet), linked in `source`;
- **at least 12** correct countries, with **at least one in every tier**: `familiar`, `uncommon`, `rare`, `legendary` (space-separated ISO 3166-1 alpha-2 codes);
- a `why` map of one-line facts per country (shown after a pick and in the bank), and a `note` with the bigger picture.

Tiers are editorial estimates for now. The plan is to replace them with real pick rates once enough people have played.

**Mystery Cases** need an answer code (`a`), a source link (`s`), a short story (`sum`, shown first when the case closes) and exactly six clues (`c`), ordered from obscure to obvious. The last clue should make it nearly impossible to miss.

The browser console reports on load if a question has fewer than 12 answers, is missing a tier, or a case lacks its six clues or story.

## Ideas on the roadmap
- Tiers computed from player pick rates
- Med-school leaderboards
- More categories (e.g. Pharmacology, Anatomy history, Surgery)

## Credits
- Country shapes: [Natural Earth](https://www.naturalearthdata.com/) via [world-atlas](https://github.com/topojson/world-atlas) (public domain)
- [d3](https://d3js.org/) (ISC) and [topojson-client](https://github.com/topojson/topojson-client) (ISC)
- Fonts: Press Start 2P, Space Mono, VT323 (SIL Open Font License)
- Inspired by [Farflung](https://farflung.game/) and [Worldle](https://worldle.teuteuf.fr/)
