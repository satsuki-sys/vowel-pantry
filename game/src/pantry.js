// Vowel Pantry — the vowel pantry: one shared stock of vowel tiles for the
// whole round. Every word a player serves spends its vowels here, so a
// careless word can starve a later shelf.

import { VOWELS } from './words.js';

export const PANTRY_START = { A: 4, E: 4, I: 4, O: 4, U: 3 };
export const RESTOCK_AMOUNT = 2;
export const RESTOCK_COST = 10;
export const SHELF_CLEAR_RESTOCK = 1;

export class Pantry {
  constructor(stock = PANTRY_START) {
    this.stock = { ...stock };
  }

  count(vowel) {
    return this.stock[vowel] ?? 0;
  }

  /** The vowels a word needs that the pantry cannot pay for (each once). */
  missing(vowels) {
    const need = {};
    for (const vowel of vowels) need[vowel] = (need[vowel] ?? 0) + 1;
    return VOWELS.filter((vowel) => (need[vowel] ?? 0) > this.count(vowel));
  }

  /** Spend the vowels of a word the pantry can afford. */
  spend(vowels) {
    for (const vowel of vowels) this.stock[vowel] -= 1;
  }

  /** Add one of each vowel — the reward for clearing a shelf. */
  restock(amount) {
    for (const vowel of VOWELS) this.stock[vowel] += amount;
  }

  total() {
    return VOWELS.reduce((sum, vowel) => sum + this.count(vowel), 0);
  }
}
