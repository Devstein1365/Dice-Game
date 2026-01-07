'use strict';
//slecting the elements
const player0El = document.querySelector('.player--0');
const player1El = document.querySelector('.player--1');
const score0El = document.querySelector('#score--0');
const score1El = document.getElementById('score--1');
const current0EL = document.getElementById('current--0');
const current1EL = document.getElementById('current--1');

const diceEL = document.querySelector('.dice');
const btnNew = document.querySelector('.btn--new');
const btnRoll = document.querySelector('.btn--roll ');
const btnHold = document.querySelector('.btn--hold');

// starting condtions
// score0El.textContent = 0;
// score1El.textContent = 0;
// diceEL.classList.add('hidden');

// store the score
let scores, currentScore, activePlayer, playing;

// initialization
const init = function () {
  // store the score
  scores = [0, 0]; //array for storing the scores of both players
  currentScore = 0;
  activePlayer = 0;
  playing = true;

  score0El.textContent = 0;
  score1El.textContent = 0;
  current0EL.textContent = 0;
  current1EL.textContent = 0;

  diceEL.classList.add('hidden');
  player0El.classList.remove('player--winner');
  player1El.classList.remove('player--winner');
  player0El.classList.add('player--active');
  player1El.classList.remove('player--active');
};
init();

// switch player
const switchPlayer = function () {
  document.getElementById(`current--${activePlayer}`).textContent = 0;
  currentScore = 0;
  activePlayer = activePlayer === 0 ? 1 : 0;
  player0El.classList.toggle('player--active');
  player1El.classList.toggle('player--active');
};

// start playing game
// function startGame(){
// rolling dice functionality
btnRoll.addEventListener('click', () => {
  if (playing) {
    // generate a random dice Roll
    const dice = Math.floor(Math.random() * 6) + 1;

    //  display dice
    diceEL.classList.remove('hidden');
    diceEL.src = `dice-${dice}.png`;

    // check for rolled 1: if true, switch to next player
    if (dice !== 1) {
      currentScore += dice;
      document.getElementById(`current--${activePlayer}`).textContent =
        currentScore;
      // current0EL.textContent = currentScore;
    } else {
      // switch to next player
      switchPlayer();
    }
  }
});

// hold button functionality
btnHold.addEventListener('click', () => {
  if (playing) {
    // add current score to active player's score
    scores[activePlayer] += currentScore;
    // scores[1] = scores[1] + currentScore
    document.getElementById(`score--${activePlayer}`).textContent =
      scores[activePlayer];

    //check if the score is >= 100
    if (scores[activePlayer] >= 100) {
      // finish the game
      playing = false;
      diceEL.classList.add('hidden');
      document
        .querySelector(`.player--${activePlayer}`)
        .classList.add('player--winner');
      document
        .querySelector(`.player--${activePlayer}`)
        .classList.remove('player--active');
    } else {
      // switch to the next player
      switchPlayer();
    }
  }
});
// }

// startGame();

// reseting game functionality
btnNew.addEventListener('click', (init));