const cards = [
  {
    image: '',
    name: 'Add plant name',
    note: 'Put photos in assets/plants and add them to the cards array in app.js.'
  }
];

const state = {
  order: cards.map((_, index) => index),
  position: 0,
  flipped: false
};

const elements = {
  card: document.querySelector('#card'),
  count: document.querySelector('#card-count'),
  image: document.querySelector('#plant-image'),
  plantName: document.querySelector('#plant-name'),
  frontNote: document.querySelector('#front-note'),
  backNote: document.querySelector('#back-note'),
  previous: document.querySelector('#previous-button'),
  next: document.querySelector('#next-button'),
  flip: document.querySelector('#flip-button'),
  shuffle: document.querySelector('#shuffle-button'),
  reset: document.querySelector('#reset-button')
};

function currentCard() {
  return cards[state.order[state.position]];
}

function move(offset) {
  state.position = (state.position + offset + cards.length) % cards.length;
  state.flipped = false;
  render();
}

function shuffle() {
  for (let index = state.order.length - 1; index > 0; index -= 1) {
    const swapIndex = Math.floor(Math.random() * (index + 1));
    [state.order[index], state.order[swapIndex]] = [state.order[swapIndex], state.order[index]];
  }

  state.position = 0;
  state.flipped = false;
  render();
}

function reset() {
  state.order = cards.map((_, index) => index);
  state.position = 0;
  state.flipped = false;
  render();
}

function toggleFlip() {
  state.flipped = !state.flipped;
  render();
}

function render() {
  const card = currentCard();
  const hasImage = Boolean(card.image);

  elements.count.textContent = `${state.position + 1} / ${cards.length}`;
  elements.image.src = hasImage ? card.image : '';
  elements.image.alt = hasImage ? `${card.name} plant photo` : '';
  elements.image.classList.toggle('is-empty', !hasImage);
  elements.plantName.textContent = card.name;
  elements.frontNote.textContent = hasImage ? 'Tap to reveal the plant name.' : card.note;
  elements.backNote.textContent = card.note ?? "Marco's flower garden";
  elements.card.classList.toggle('is-flipped', state.flipped);
  elements.card.setAttribute(
    'aria-label',
    state.flipped ? `${card.name}. Tap to show photo.` : 'Plant photo. Tap to show name.'
  );
}

function boot() {
  elements.card.addEventListener('click', toggleFlip);
  elements.flip.addEventListener('click', toggleFlip);
  elements.previous.addEventListener('click', () => move(-1));
  elements.next.addEventListener('click', () => move(1));
  elements.shuffle.addEventListener('click', shuffle);
  elements.reset.addEventListener('click', reset);

  window.addEventListener('keydown', (event) => {
    if (event.key === 'ArrowLeft') move(-1);
    if (event.key === 'ArrowRight') move(1);
    if (event.key === ' ' || event.key === 'Enter') {
      event.preventDefault();
      toggleFlip();
    }
  });

  if ('serviceWorker' in navigator) {
    navigator.serviceWorker.register('./sw.js');
  }

  render();
}

boot();
