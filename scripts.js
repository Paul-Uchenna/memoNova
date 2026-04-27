const cards = document.querySelectorAll(".memory-card");
const scoreDisplay = document.getElementById("score");
const restartButton = document.getElementById("restart-button");

let hasFlippedCard = false;
let lockBoard = false;
let firstCard, secondCard;
let score = 0;

// Incrémenter le score
function updateScore(points) {
  score += points;
  scoreDisplay.textContent = score;
}

// Fonction de redémarrage
function restartGame() {
  score = 0;
  updateScore(0);
  cards.forEach((card) => card.classList.remove("flip"));
  cards.forEach((card) => card.addEventListener("click", flipCard));
  shuffle();
}

// Fonction pour retourner les cartes
function flipCard() {
  if (lockBoard || this === firstCard) return;

  this.classList.add("flip");
  if (!hasFlippedCard) {
    hasFlippedCard = true;
    firstCard = this;
    return;
  }

  secondCard = this;
  checkForMatch();
}

// Vérifier si les cartes correspondent
function checkForMatch() {
  const isMatch = firstCard.dataset.framework === secondCard.dataset.framework;
  isMatch ? handleMatch() : unflipCards();
}

// Gérer une correspondance
function handleMatch() {
  updateScore(10);
  disableCards();
}

// Désactiver les cartes correspondantes
function disableCards() {
  firstCard.removeEventListener("click", flipCard);
  secondCard.removeEventListener("click", flipCard);
  resetBoard();
}

// Retourner les cartes non correspondantes
function unflipCards() {
  lockBoard = true;
  setTimeout(() => {
    firstCard.classList.remove("flip");
    secondCard.classList.remove("flip");
    resetBoard();
  }, 1500);
}

// Réinitialiser l'état du jeu
function resetBoard() {
  [hasFlippedCard, lockBoard] = [false, false];
  [firstCard, secondCard] = [null, null];
}

//! Mélanger les cartes
function shuffle() {
  cards.forEach((card) => {
    let randomPos = Math.floor(Math.random() * 12);
    card.style.order = randomPos;
  });
}

//! Initialisation
(function init() {
  shuffle();
  cards.forEach((card) => card.addEventListener("click", flipCard));
  restartButton.addEventListener("click", restartGame);
})();
