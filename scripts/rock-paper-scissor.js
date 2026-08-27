/* =================================
   SCORE
================================= */

let score = JSON.parse(localStorage.getItem('score')) || {
    wins: 0,
    losses: 0,
    ties: 0
};




function playGame(userMove) {

    // Computer's random choice
    const moves = ['rock', 'paper', 'scissor'];

    const computerMove =
        moves[Math.floor(Math.random() * moves.length)];


    // Determine result
    let result;

    if (userMove === computerMove) {
        result = 'tie';
    } 
    else if (
        (userMove === 'rock' && computerMove === 'scissor') ||
        (userMove === 'paper' && computerMove === 'rock') ||
        (userMove === 'scissor' && computerMove === 'paper')
    ) {
        result = 'win';
    } 
    else {
        result = 'lose';
    }


  

    if (result === 'win') {
        score.wins++;
    } 
    else if (result === 'lose') {
        score.losses++;
    } 
    else {
        score.ties++;
    }

    // Save score
    localStorage.setItem('score', JSON.stringify(score));


  

    document.querySelector('.picks').innerHTML = `
        You picked
        <img
            class="moves"
            src="./images/${userMove}-emoji.png"
            alt="${userMove}"
        >

        <span>VS</span>

        <img
            class="moves"
            src="./images/${computerMove}-emoji.png"
            alt="${computerMove}"
        >

        Computer picked
    `;



    const resultElement = document.querySelector('.result');

    // Remove previous result classes
    resultElement.classList.remove('win', 'lose', 'draw');

    // Add current result class
    resultElement.classList.add(
        result === 'tie' ? 'draw' : result
    );


    if (result === 'win') {
        resultElement.innerHTML = '🎉 YOU WIN!';
    } 
    else if (result === 'lose') {
        resultElement.innerHTML = '😢 YOU LOSE!';
    } 
    else {
        resultElement.innerHTML = '🤝 IT\'S A DRAW!';
    }

    updateScore();
}


/* =================================
   UPDATE SCORE
================================= */

function updateScore() {

    document.querySelector('.score').innerHTML = `
        <span class="score-text">
            🏆 Wins: ${score.wins}
        </span>

        <span class="score-text">
           | 🤝 Ties: ${score.ties}
        </span>

        <span class="score-text">
           | ❌ Losses: ${score.losses}
        </span>
    `;
}




document
    .querySelector('.reset-score')
    .addEventListener('click', () => {

        score.wins = 0;
        score.losses = 0;
        score.ties = 0;

        // Update localStorage
        localStorage.setItem('score', JSON.stringify(score));

        // Update screen
        updateScore();

        // Reset result
        const resultElement = document.querySelector('.result');

        resultElement.classList.remove(
            'win',
            'lose',
            'draw'
        );

        resultElement.innerHTML = 'MAKE YOUR MOVE!';

        // Reset picks
        document.querySelector('.picks').innerHTML =
            'Choose Rock, Paper or Scissor';
    });




updateScore();