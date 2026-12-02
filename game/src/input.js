// Vowel Pantry — input: keyboard and mouse. Typing letters into the guess
// box, Enter to serve, Backspace to undo; every button is clickable too.

export class Input {
  constructor(game, renderer) {
    this.game = game;
    this.renderer = renderer;
    this.input = document.getElementById('guess-input');
  }

  bind() {
    this.input.addEventListener('keydown', (event) => {
      if (event.key === 'Enter') {
        event.preventDefault();
        this.serve();
      }
    });
    this.input.addEventListener('input', () => {
      this.input.value = this.input.value.toUpperCase().replace(/[^A-Z]/g, '');
    });

    document.getElementById('serve-button').addEventListener('click', () => this.serve());
    document.getElementById('restock-button').addEventListener('click', () => {
      this.game.restock();
      this.renderer.renderAll();
      this.input.focus();
    });
    document.getElementById('next-shelf-button').addEventListener('click', () => {
      this.game.nextShelf();
      this.clearGuess();
      this.renderer.renderAll();
      this.input.focus();
    });
    document.getElementById('howto-button').addEventListener('click', () => {
      this.game.showHowto();
      this.renderer.renderAll();
    });
    document.getElementById('finish-button').addEventListener('click', () => {
      this.game.finish();
      this.renderer.renderAll();
    });
    document.getElementById('start-button').addEventListener('click', () => {
      if (!this.game.started) this.game.start();
      else this.game.resume();
      this.renderer.renderAll();
      this.input.focus();
    });
    document.getElementById('again-button').addEventListener('click', () => {
      this.game.reset();
      this.clearGuess();
      this.renderer.renderAll();
      this.input.focus();
    });
  }

  serve() {
    const word = this.input.value;
    this.game.serve(word);
    if (this.game.lastFeedback.kind === 'good') this.clearGuess();
    this.renderer.renderAll();
    this.input.focus();
  }

  clearGuess() {
    this.input.value = '';
  }

  focus() {
    this.input.focus();
  }
}
