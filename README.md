# MedAtlas: Tropics Edition

A medical-geography arcade game: vintage tropical-medicine field journal meets 1990s arcade cabinet.
Play it in the browser, no install: **https://adambish67.github.io/medatlas/**

## Game modes

### Journey (Farflung-style)
Five questions. Each has **at least 8 correct countries**. Pin **one** country per question on the world map.
Every correct answer scores, but rarer answers carry your expedition farther:

| Tier | Distance |
|---|---|
| 🟩 Familiar | +500 km |
| 🟦 Uncommon | +1,500 km |
| 🟪 Rare | +3,000 km |
| 🟨 Legendary | +5,000 km |
| ⬛ Miss | +0 km |

Your total earns a rank, from *Med Student* to *Legend of the Tropics*.

### Mystery Case (Worldle-style)
One mystery country, six guesses. You start with one clue; each miss unlocks the next, from obscure to obvious.
Every wrong guess shows distance, direction and a proximity score, and the map glows from cold to hot.

Both modes have a **daily puzzle** (the same for everyone, resets at local midnight) and unlimited **practice**.
Results can be shared as emoji grids. Stats and streaks are saved in the browser (localStorage).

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
- **at least 8** correct countries;
- each country placed in one tier: `familiar`, `uncommon`, `rare`, `legendary` (space-separated ISO 3166-1 alpha-2 codes).

Tiers are editorial estimates for now. The plan is to replace them with real pick rates once enough people have played.

**Mystery Cases** need an answer code (`a`), a source link (`s`) and exactly six clues (`c`), ordered from obscure to obvious. The last clue should make it nearly impossible to miss.

The browser console warns on load if a code does not exist on the map or a question has fewer than 8 answers.

## Ideas on the roadmap
- Tiers computed from player pick rates
- Med-school leaderboards
- More editions (e.g. History of Medicine, Pharmacology)

## Credits
- Country shapes: [Natural Earth](https://www.naturalearthdata.com/) via [world-atlas](https://github.com/topojson/world-atlas) (public domain)
- [d3](https://d3js.org/) (ISC) and [topojson-client](https://github.com/topojson/topojson-client) (ISC)
- Fonts: Press Start 2P, Pixelify Sans, VT323 (SIL Open Font License)
- Inspired by [Farflung](https://farflung.game/) and [Worldle](https://worldle.teuteuf.fr/)
