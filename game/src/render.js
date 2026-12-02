// Vowel Pantry — drawing the game: every screen is plain DOM, re-rendered
// from the Game state whenever the state changes.

import { VOWELS } from './words.js';
import { RESTOCK_AMOUNT, RESTOCK_COST } from './pantry.js';

const $ = (id) => document.getElementById(id);

function showScreen(name) {
  for (const screen of ['howto', 'play', 'end']) {
    $(`screen-${screen}`).hidden = screen !== name;
  }
}

function formatTime(seconds) {
  const minutes = Math.floor(seconds / 60);
  const rest = seconds % 60;
  return `${minutes}:${String(rest).padStart(2, '0')}`;
}

export class Renderer {
  constructor(game) {
    this.game = game;
  }

  renderAll() {
    showScreen(this.game.screen);
    if (this.game.screen === 'play') this.renderPlay();
    if (this.game.screen === 'end') this.renderEnd();
  }

  renderPlay() {
    const game = this.game;
    $('timer').textContent = formatTime(Math.max(0, game.secondsLeft));
    $('timer').classList.toggle('low', game.secondsLeft <= 30);
    $('score').textContent = String(game.score);
    $('shelf-number').textContent = `${game.shelfIndex + 1} / ${game.shelves.length}`;

    const dots = $('shelf-dots');
    dots.replaceChildren(...game.shelves.map((shelf, index) => {
      const dot = document.createElement('button');
      dot.type = 'button';
      dot.className = 'shelf-dot';
      if (index === game.shelfIndex) dot.classList.add('current');
      if (game.found[index].size === shelf.answers.length) dot.classList.add('done');
      dot.textContent = `${index + 1} · ${game.found[index].size}/${shelf.answers.length}`;
      dot.addEventListener('click', () => {
        game.goToShelf(index);
        this.renderAll();
      });
      return dot;
    }));

    const tiles = $('shelf-tiles');
    tiles.replaceChildren();
    const letters = [...game.shelf.skeleton];
    letters.forEach((letter, i) => {
      if (i > 0) {
        const gap = document.createElement('span');
        gap.className = 'gap';
        gap.textContent = '+';
        tiles.appendChild(gap);
      }
      const tile = document.createElement('span');
      tile.className = 'tile consonant';
      tile.textContent = letter;
      tiles.appendChild(tile);
    });
    const endGap = document.createElement('span');
    endGap.className = 'gap';
    endGap.textContent = '+';
    tiles.appendChild(endGap);

    $('found-count').textContent = String(game.foundHere.size);
    $('shelf-total').textContent = String(game.shelf.answers.length);
    const foundBox = $('found-words');
    foundBox.replaceChildren();
    if (game.foundHere.size === 0) {
      const empty = document.createElement('span');
      empty.className = 'empty';
      empty.textContent = 'No words on this shelf yet.';
      foundBox.appendChild(empty);
    } else {
      for (const word of game.shelf.answers) {
        if (!game.foundHere.has(word)) continue;
        const chip = document.createElement('span');
        chip.className = 'found-word';
        chip.textContent = word;
        foundBox.appendChild(chip);
      }
    }

    const pantryBox = $('pantry-tiles');
    pantryBox.replaceChildren(...VOWELS.map((vowel) => {
      const tile = document.createElement('button');
      tile.type = 'button';
      tile.className = 'pantry-tile';
      tile.disabled = game.pantry.count(vowel) === 0;
      tile.setAttribute('aria-label', `Add ${vowel}, ${game.pantry.count(vowel)} left`);
      const letter = document.createElement('span');
      letter.className = 'pantry-letter';
      letter.textContent = vowel;
      const count = document.createElement('span');
      count.className = 'pantry-count';
      count.textContent = `× ${game.pantry.count(vowel)}`;
      tile.append(letter, count);
      tile.addEventListener('click', () => {
        const input = $('guess-input');
        if (input.value.length < 12) input.value += vowel;
        input.focus();
      });
      return tile;
    }));

    const restock = $('restock-button');
    restock.textContent = `Restock +${RESTOCK_AMOUNT} of each (−${RESTOCK_COST} pts)`;
    restock.disabled = game.score < RESTOCK_COST;

    const feedback = $('feedback');
    feedback.textContent = game.lastFeedback.text;
    feedback.className = `feedback ${game.lastFeedback.kind}`;
  }

  renderEnd() {
    const game = this.game;
    $('final-score').textContent = String(game.score);
    $('final-found').textContent = String(game.wordsFoundTotal());
    $('final-total').textContent = String(game.wordsTotal());
    $('final-best').textContent = game.bestWord
      ? `longest word: ${game.bestWord}`
      : 'no words served';

    const recap = $('recap');
    recap.replaceChildren(...game.shelves.map((shelf, index) => {
      const row = document.createElement('div');
      row.className = 'recap-row';
      const name = document.createElement('span');
      name.className = 'recap-shelf';
      name.textContent = shelf.skeleton;
      const found = document.createElement('span');
      found.className = 'recap-found';
      const foundWords = shelf.answers.filter((word) => game.found[index].has(word));
      found.textContent = foundWords.length > 0 ? `Found: ${foundWords.join(', ')}` : 'Found: none';
      const missed = document.createElement('span');
      missed.className = 'recap-missed';
      const missedWords = shelf.answers.filter((word) => !game.found[index].has(word));
      missed.textContent = missedWords.length > 0 ? `Missed: ${missedWords.join(', ')}` : 'Nothing missed — shelf cleared!';
      row.append(name, found, missed);
      return row;
    }));
  }
}
