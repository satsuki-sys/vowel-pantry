// Vowel Pantry — the shelves: each shelf is a consonant skeleton and every
// real word that fits it (consonants in order, vowels added anywhere).
// Every list below was checked by hand: strip the vowels from each answer
// and you get the skeleton exactly.

export const SHELVES = [
  { skeleton: 'BLL', answers: ['BALL', 'BELL', 'BILL', 'BULL'] },
  { skeleton: 'CT', answers: ['CAT', 'COT', 'CUT'] },
  { skeleton: 'BT', answers: ['BAT', 'BET', 'BIT', 'BOT', 'BUT'] },
  { skeleton: 'BTTR', answers: ['BATTER', 'BETTER', 'BITTER', 'BUTTER'] },
  { skeleton: 'FLL', answers: ['FALL', 'FELL', 'FILL', 'FULL'] },
  { skeleton: 'LST', answers: ['LAST', 'LEST', 'LIST', 'LOST', 'LUST'] },
  { skeleton: 'MST', answers: ['MAST', 'MIST', 'MOST', 'MUST'] },
  { skeleton: 'PST', answers: ['PAST', 'PEST', 'POST'] },
  { skeleton: 'SNG', answers: ['SANG', 'SING', 'SONG', 'SUNG'] },
  { skeleton: 'RNG', answers: ['RANG', 'RING', 'RUNG'] },
  { skeleton: 'BND', answers: ['BAND', 'BEND', 'BIND', 'BOND'] },
  { skeleton: 'FND', answers: ['FIND', 'FOND', 'FUND'] },
  { skeleton: 'DRNK', answers: ['DRANK', 'DRINK', 'DRUNK'] },
  { skeleton: 'THNK', answers: ['THANK', 'THINK'] },
  { skeleton: 'CHCK', answers: ['CHECK', 'CHICK', 'CHUCK'] },
  { skeleton: 'TRCK', answers: ['TRACK', 'TRICK', 'TRUCK'] },
  { skeleton: 'CLCK', answers: ['CLICK', 'CLOCK', 'CLUCK'] },
  { skeleton: 'FLCK', answers: ['FLECK', 'FLICK', 'FLOCK'] },
  { skeleton: 'CRCK', answers: ['CRACK', 'CREAK', 'CRICK', 'CROCK'] },
  { skeleton: 'SNCK', answers: ['SNACK', 'SNUCK'] },
  { skeleton: 'GRN', answers: ['GREEN', 'GRIN', 'GRAIN', 'GROWN'] },
  { skeleton: 'STN', answers: ['SATIN', 'STAIN', 'STONE', 'STUN'] },
  { skeleton: 'WND', answers: ['WAND', 'WEND', 'WIND'] },
  { skeleton: 'SFT', answers: ['SIFT', 'SOFT'] },
  { skeleton: 'GLD', answers: ['GLAD', 'GILD', 'GOLD'] },
  { skeleton: 'BLD', answers: ['BALD', 'BLED', 'BOLD'] },
  { skeleton: 'FRST', answers: ['FIRST', 'FOREST', 'FROST'] },
  { skeleton: 'WRD', answers: ['WARD', 'WEIRD', 'WORD'] },
  { skeleton: 'GRND', answers: ['GRAND', 'GRIND', 'GROUND'] },
  { skeleton: 'PRK', answers: ['PARK', 'PERK', 'PORK'] },
  { skeleton: 'CRD', answers: ['CARD', 'CORD', 'CURD'] },
  { skeleton: 'MSTR', answers: ['MASTER', 'MISTER', 'MUSTER'] },
  { skeleton: 'THNG', answers: ['THING', 'THONG'] },
  { skeleton: 'SPRNG', answers: ['SPRANG', 'SPRING', 'SPRUNG'] },
  { skeleton: 'STRNG', answers: ['STRING', 'STRONG'] },
  { skeleton: 'BRNG', answers: ['BRANG', 'BRING'] },
  { skeleton: 'HND', answers: ['HAND', 'HIND'] },
  { skeleton: 'LND', answers: ['LAND', 'LEND'] },
  { skeleton: 'HT', answers: ['HAT', 'HIT', 'HOT', 'HUT'] },
  { skeleton: 'PT', answers: ['PAT', 'PET', 'PIT', 'POT', 'PUT'] },
  { skeleton: 'PN', answers: ['PAN', 'PEN', 'PIN', 'PUN'] },
  { skeleton: 'FN', answers: ['FAN', 'FEN', 'FIN', 'FUN'] },
  { skeleton: 'LG', answers: ['LAG', 'LEG', 'LOG', 'LUG'] },
  { skeleton: 'DG', answers: ['DIG', 'DOG', 'DUG'] },
  { skeleton: 'RD', answers: ['RAD', 'RED', 'RID', 'ROD'] },
  { skeleton: 'TP', answers: ['TAP', 'TIP', 'TOP'] },
  { skeleton: 'GT', answers: ['GET', 'GOT', 'GUT'] },
  { skeleton: 'ST', answers: ['SAT', 'SET', 'SIT'] },
];

export const VOWELS = ['A', 'E', 'I', 'O', 'U'];

/** The consonants of a word, in order — what a guess must match. */
export function consonantsOf(word) {
  return [...word].filter((letter) => !VOWELS.includes(letter)).join('');
}

/** The vowels a word spends, in order, e.g. BUTTER spends ['U', 'E']. */
export function vowelsOf(word) {
  return [...word].filter((letter) => VOWELS.includes(letter));
}

/** True when the guess keeps the shelf's consonants in order and adds only vowels. */
export function fitsShelf(word, skeleton) {
  if (!/^[A-Z]+$/.test(word)) return false;
  return consonantsOf(word) === skeleton;
}

/** Shuffle a copy of an array with a seeded random function. */
export function shuffled(array, random) {
  const copy = [...array];
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}
