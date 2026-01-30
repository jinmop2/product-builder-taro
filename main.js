import './components/AppHeader.js';
import tarotData from './tarot-data.js';

const drawCardsBtn = document.getElementById('draw-cards-btn');
const cardContainer = document.getElementById('card-container');
const spreadTitle = document.getElementById('spread-title');

function shuffle(array) {
  for (let i = array.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [array[i], array[j]] = [array[j], array[i]];
  }
  return array;
}

function drawCards(deck, count) {
  const shuffledDeck = shuffle([...deck]);
  return shuffledDeck.slice(0, count);
}

function displayCards(cards) {
  cardContainer.innerHTML = '';
  cards.forEach(card => {
    const cardElement = document.createElement('tarot-card');
    cardElement.card = card;
    cardContainer.appendChild(cardElement);
  });
}

drawCardsBtn.addEventListener('click', () => {
  spreadTitle.innerHTML = '<h2>Your 3-Card Reading</h2>';
  const drawnCards = drawCards(tarotData.cards, 3);
  displayCards(drawnCards);
});