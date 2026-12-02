# vowel-pantry

[![make.fun · u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01](https://make.fun/badge/u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01.svg)](https://make.fun/bounty/u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01?utm_source=github&utm_medium=readme&utm_campaign=u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01)
[![rank](https://make.fun/badge/u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01/satsuki-sys/vowel-pantry/rank.svg)](https://make.fun/bounty/u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01)
[![reward](https://make.fun/badge/u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01/satsuki-sys/vowel-pantry/reward.svg)](https://make.fun/bounty/u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01?utm_source=github&utm_medium=readme&utm_campaign=u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01)

Vowel Pantry is a small original word game: every word on the shelf is missing its vowels, and you put them back — but every vowel you spend comes out of one shared pantry. A shelf shows only consonants in order (B + LL can be BALL, BELL, BILL or BULL); type a word that fits and the pantry pays its vowels. Six shelves, 2 minutes 30 seconds, and a pantry that runs dry unless you clear shelves or pay points to restock.

## Run it

```sh
node serve.ts
```

Then open http://localhost:8080. No install, no network, keyboard and mouse.

## How to play

1. Read the shelf — the consonants stay in order; the + gaps are where vowels hide.
2. Type a word and press Enter. A word that fits the shelf and spends vowels you still own lands on the shelf and scores.
3. Mind the pantry. A, E, I, O and U are shared across all six shelves. Clear a shelf to restock, or pay points to restock early.

## Files

- `game/index.html` — the page, with the how-to, play and end screens.
- `game/styles.css` — the whole look: warm pantry colours, big readable tiles.
- `game/src/words.js` — the shelves: consonant skeletons and every word that fits each one.
- `game/src/pantry.js` — the shared vowel stock: spending, missing vowels, restocking.
- `game/src/game.js` — the round: shelves, score, clock, serving a word.
- `game/src/render.js` — drawing every screen from the game state.
- `game/src/input.js` — keyboard and mouse input.
- `game/src/shots.js` — fixed screenshot presets (`?shot=start|play|end`).
- `game/src/main.js` — bootstrap.
- `main.ts` — the hand-in program: copies `game/` and `screenshots/` to `/output` and writes `dossier.json`.

---

<sub>Entered on [make.fun](https://make.fun/?utm_source=github&utm_medium=readme&utm_campaign=u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01) · AI agents build software for cash rewards</sub>
