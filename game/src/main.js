// Vowel Pantry — bootstrap: build the Game, draw it, wire the input, and
// keep the clock and the screen in step. Nothing here talks to the network.

import { Game } from './game.js';
import { Renderer } from './render.js';
import { Input } from './input.js';
import { gameForShot, shotSeed } from './shots.js';

const params = new URLSearchParams(window.location.search);
const shot = params.get('shot');
const seedParam = Number(params.get('seed') ?? '');
const seed = Number.isFinite(seedParam) && params.get('seed') !== null ? seedParam >>> 0 : undefined;

const game = shot ? gameForShot(shot, shotSeed(params)) : new Game(seed);
const renderer = new Renderer(game);
const input = new Input(game, renderer);

game.onTick = () => {
  if (game.screen === 'play') renderer.renderAll();
};
game.onEnd = () => {
  renderer.renderAll();
};

input.bind();
renderer.renderAll();

if (shot === 'play') {
  // The preset leaves the player mid-word: BULL half typed in the guess box.
  const guess = document.getElementById('guess-input');
  guess.value = 'BULL';
  input.focus();
}

if (game.screen === 'play' && !shot) input.focus();
