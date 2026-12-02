// Vowel Pantry — the round: six shelves, one shared pantry, a clock, a
// score. Pure state, no DOM here: render.js draws whatever this holds.

import { SHELVES, fitsShelf, shuffled, vowelsOf } from './words.js';
import {
  Pantry,
  PANTRY_START,
  RESTOCK_AMOUNT,
  RESTOCK_COST,
  SHELF_CLEAR_RESTOCK,
} from './pantry.js';

export const ROUND_SECONDS = 150;
export const SHELVES_PER_ROUND = 6;
export const SHELF_CLEAR_BONUS = 25;

/** Points for serving a word: a flat serve fee plus two a letter. */
export function wordPoints(word) {
  return 10 + 2 * word.length;
}

export function mulberry32(seed) {
  let state = seed >>> 0;
  return () => {
    state = (state + 0x6d2b79f5) >>> 0;
    let t = state;
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

export class Game {
  constructor(seed = (Math.random() * 0xffffffff) >>> 0) {
    this.seed = seed;
    this.random = mulberry32(seed);
    this.shelves = shuffled(SHELVES, this.random).slice(0, SHELVES_PER_ROUND);
    this.shelfIndex = 0;
    this.found = this.shelves.map(() => new Set());
    this.pantry = new Pantry(PANTRY_START);
    this.score = 0;
    this.secondsLeft = ROUND_SECONDS;
    this.screen = 'howto';
    this.started = false;
    this.timerId = null;
    this.lastFeedback = { kind: 'info', text: 'Type a word that fits the shelf, then press Enter.' };
    this.bestWord = null;
    this.onTick = null;
    this.onEnd = null;
  }

  get shelf() {
    return this.shelves[this.shelfIndex];
  }

  get foundHere() {
    return this.found[this.shelfIndex];
  }

  get shelfCleared() {
    return this.foundHere.size === this.shelf.answers.length;
  }

  wordsFoundTotal() {
    return this.found.reduce((sum, set) => sum + set.size, 0);
  }

  wordsTotal() {
    return this.shelves.reduce((sum, shelf) => sum + shelf.answers.length, 0);
  }

  start() {
    this.started = true;
    this.screen = 'play';
    this.startClock();
  }

  showHowto() {
    this.stopClock();
    this.screen = 'howto';
  }

  resume() {
    this.screen = 'play';
    this.startClock();
  }

  startClock() {
    this.stopClock();
    this.timerId = setInterval(() => {
      this.secondsLeft -= 1;
      if (this.onTick) this.onTick(this.secondsLeft);
      if (this.secondsLeft <= 0) this.finish();
    }, 1000);
  }

  stopClock() {
    if (this.timerId !== null) {
      clearInterval(this.timerId);
      this.timerId = null;
    }
  }

  goToShelf(index) {
    if (index < 0 || index >= this.shelves.length) return;
    this.shelfIndex = index;
    this.lastFeedback = { kind: 'info', text: `Shelf ${index + 1}: ${this.shelf.answers.length} words hiding in ${this.shelf.skeleton}.` };
  }

  nextShelf() {
    this.goToShelf((this.shelfIndex + 1) % this.shelves.length);
  }

  /** Serve a typed word: returns the feedback to show the player. */
  serve(rawWord) {
    const word = rawWord.trim().toUpperCase();
    if (word.length === 0) {
      return this.say('info', 'Type a word first — the shelf is waiting.');
    }
    if (!/^[A-Z]+$/.test(word)) {
      return this.say('bad', `"${word}" has characters that are not letters.`);
    }
    if (!fitsShelf(word, this.shelf.skeleton)) {
      return this.say('bad', `"${word}" does not fit — the consonants ${this.shelf.skeleton} must stay in order.`);
    }
    if (this.foundHere.has(word)) {
      return this.say('bad', `"${word}" is already on this shelf.`);
    }
    if (!this.shelf.answers.includes(word)) {
      return this.say('bad', `"${word}" fits the shelf, but it is not one of this shelf's words. Try another.`);
    }
    const missing = this.pantry.missing(vowelsOf(word));
    if (missing.length > 0) {
      return this.say('bad', `Out of ${missing.join(' and ')} — restock the pantry or clear a shelf to earn more.`);
    }
    this.pantry.spend(vowelsOf(word));
    this.foundHere.add(word);
    const points = wordPoints(word);
    this.score += points;
    if (!this.bestWord || word.length > this.bestWord.length) this.bestWord = word;
    const cleared = this.shelfCleared;
    if (cleared) {
      this.score += SHELF_CLEAR_BONUS;
      this.pantry.restock(SHELF_CLEAR_RESTOCK);
      return this.say('good', `"${word}" found! +${points} — shelf cleared! +${SHELF_CLEAR_BONUS} bonus and +1 of every vowel.`);
    }
    return this.say('good', `"${word}" found! +${points} points.`);
  }

  /** Pay points to refill the pantry by two of each vowel. */
  restock() {
    if (this.score < RESTOCK_COST) {
      return this.say('bad', `Restocking costs ${RESTOCK_COST} points — you have ${this.score}. Find a word first.`);
    }
    this.score -= RESTOCK_COST;
    this.pantry.restock(RESTOCK_AMOUNT);
    return this.say('info', `Restocked +${RESTOCK_AMOUNT} of every vowel for ${RESTOCK_COST} points.`);
  }

  say(kind, text) {
    this.lastFeedback = { kind, text };
    return this.lastFeedback;
  }

  finish() {
    this.stopClock();
    this.screen = 'end';
    if (this.onEnd) this.onEnd();
  }

  /** Fresh round with new shelves (the Play again button). */
  reset(seed = (Math.random() * 0xffffffff) >>> 0) {
    const { onTick, onEnd } = this;
    const fresh = new Game(seed);
    Object.assign(this, fresh);
    this.onTick = onTick;
    this.onEnd = onEnd;
    this.started = true;
    this.screen = 'play';
    this.startClock();
  }
}
