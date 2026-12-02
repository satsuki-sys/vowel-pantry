// Vowel Pantry — screenshot presets: ?shot=start|play|end&seed=N puts the game
// into a fixed, readable state for the entry's screenshots. A real player
// never sees these query strings; they only freeze a moment of real play.

import { Game } from './game.js';
import { SHELVES } from './words.js';

export function shotSeed(params) {
  const seed = Number(params.get('seed') ?? '1');
  return Number.isFinite(seed) ? seed >>> 0 : 1;
}

/** Build a Game already sitting in the state a screenshot wants. */
export function gameForShot(shot, seed) {
  const game = new Game(seed);

  if (shot === 'start') {
    game.screen = 'howto';
    return game;
  }

  if (shot === 'play') {
    // A mid-round moment: shelf BLL with BALL and BELL already served, the
    // player halfway through typing BULL, the pantry visibly spent.
    const bll = SHELVES.findIndex((shelf) => shelf.skeleton === 'BLL');
    game.shelves[0] = SHELVES[bll];
    game.shelfIndex = 0;
    game.screen = 'play';
    game.secondsLeft = 107;
    game.serve('BALL');
    game.serve('BELL');
    game.lastFeedback = { kind: 'good', text: '"BELL" found! +18 points.' };
    return game;
  }

  if (shot === 'end') {
    // A finished round: three shelves played, some words found, some missed.
    // The shelves are fixed so the recap reads the same every time.
    const bySkeleton = (skeleton) => SHELVES.find((shelf) => shelf.skeleton === skeleton);
    game.shelves[0] = bySkeleton('BTTR');
    game.shelves[1] = bySkeleton('CT');
    game.shelves[2] = bySkeleton('SNG');
    game.screen = 'end';
    game.secondsLeft = 0;
    game.shelfIndex = 0;
    game.serve('BATTER');
    game.serve('BETTER');
    game.serve('BUTTER');
    game.goToShelf(1);
    game.serve('CAT');
    game.serve('CUT');
    game.goToShelf(2);
    game.serve('SANG');
    game.serve('SONG');
    game.shelfIndex = 0;
    return game;
  }

  return game;
}
