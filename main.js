let score = JSON.parse(localStorage.getItem('score')) || {
    win: 0,
    lose: 0,
    tie: 0
};

// Call function on load to display score from local storage
updateScore();

function updateScore() {
    document.querySelector('.js-win').innerHTML = score.win;
    document.querySelector('.js-lose').innerHTML = score.lose;
    document.querySelector('.js-tie').innerHTML = score.tie;
}

function pickComputerMove() {
    const randomNumber = Math.random();
    if (randomNumber <= 1 / 3) {
        return 'paper';
    } else if (randomNumber <= 2 / 3) {
        return 'scissors';
    } else {
        return 'stone';
    }
}

function playGame(playerMove) {
    let computerMove = pickComputerMove();
    let result = '';

    if (playerMove === 'scissors') {
        if (computerMove === 'stone') result = 'You lose';
        else if (computerMove === 'paper') result = 'You win!';
        else result = 'Tie';
    } else if (playerMove === 'stone') {
        if (computerMove === 'paper') result = 'You lose';
        else if (computerMove === 'scissors') result = 'You win!';
        else result = 'Tie';
    } else if (playerMove === 'paper') {
        if (computerMove === 'scissors') result = 'You lose';
        else if (computerMove === 'stone') result = 'You win!';
        else result = 'Tie';
    }

    if (result === 'You lose') {
        score.lose += 1;
    } else if (result === 'You win!') {
        score.win += 1;
    } else {
        score.tie += 1;
    }

    localStorage.setItem('score', JSON.stringify(score));

    updateScore();

    const resultElement = document.querySelector('.js-result');
    resultElement.innerHTML = result;

    // Resetting and adding color classes for the result
    resultElement.className = 'js-result';
    if (result === 'You win!') {
        resultElement.classList.add('win');
    } else if (result === 'You lose') {
        resultElement.classList.add('lose');
    } else {
        resultElement.classList.add('tie');
    }

    const movesContainer = document.querySelector('.js-moves');
    // Clear out to re-trigger pop in animations
    movesContainer.innerHTML = '';

    setTimeout(() => {
        movesContainer.innerHTML = `
            <div class="move-box">
                <span class="move-label">You</span>
                <img src="${playerMove}.png" class="move-image">
            </div>
            <div class="vs-text">VS</div>
            <div class="move-box">
                <span class="move-label">Computer</span>
                <img src="${computerMove}.png" class="move-image">
            </div>
        `;
    }, 10);
}

function resetScore() {
    score = { win: 0, lose: 0, tie: 0 };
    localStorage.removeItem('score'); // Using the correct localstorage KEY
    updateScore();

    const resultElement = document.querySelector('.js-result');
    resultElement.innerHTML = 'Choose your weapon!';
    resultElement.className = 'js-result';

    document.querySelector('.js-moves').innerHTML = '';
}