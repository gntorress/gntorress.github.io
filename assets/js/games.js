
/* ==========================================================
   CATCH THE BUTTON
========================================================== */

function initializeClickGame() {

    const button = document.getElementById("click-me");

    const container = document.querySelector(".game-container");

    const scoreDisplay = document.getElementById("score");

    const progressBar = document.getElementById("click-progress");

    const status = document.getElementById("click-status");

    const resetButton = document.getElementById("reset-click-game");

    const stopPartyButton = document.getElementById("stop-party");

    const motionOption = document.getElementById("party-motion");

    const reducedMotion = window.matchMedia(
        "(prefers-reduced-motion: reduce)"
    );

    if (!button || !container) return;


    /* ==================== GAME STATE ==================== */

    const targetScore = 60;

    let score = 0;

    let partyActive = false;

    let bounceInterval = null;


    /* ==================== MOVE BUTTON ==================== */

    function moveButtonRandomly() {

        const padding = 12;

        const maxX = Math.max(
            0,
            container.clientWidth - button.offsetWidth - padding * 2
        );

        const maxY = Math.max(
            0,
            container.clientHeight - button.offsetHeight - padding * 2
        );

        const randomX = padding + Math.random() * maxX;

        const randomY = padding + Math.random() * maxY;

        button.style.left = `${randomX}px`;

        button.style.top = `${randomY}px`;

    }


    /* ==================== UPDATE SCORE ==================== */

    function updateScore() {

        scoreDisplay.textContent = score;

        progressBar.value = score;

        status.textContent = `${score} / ${targetScore} clicks`;

    }


    /* ==================== BUTTON MILESTONES ==================== */

    function updateButtonText() {

        if (score >= 60) {

            button.textContent = "🎉 Party time! 🎉";

        } else if (score >= 50) {

            button.textContent = "Here it comes!";

        } else if (score >= 40) {

            button.textContent = "Keep clicking for a surprise!";

        } else if (score >= 30) {

            button.textContent = "Still going?";

        } else if (score >= 20) {

            button.textContent = "So close!";

        } else if (score >= 10) {

            button.textContent = "Keep going!";

        } else {

            button.textContent = "Click me!";

        }

    }


    /* ==================== PARTY MOVEMENT ==================== */

    function stopMovement() {

        clearInterval(bounceInterval);

        bounceInterval = null;

    }


    function updatePartyMovement() {

        stopMovement();

        if (
            partyActive &&
            motionOption.checked &&
            !reducedMotion.matches
        ) {

            bounceInterval = setInterval(
                moveButtonRandomly,
                400
            );

        }

    }


    /* ==================== START PARTY ==================== */

    function startRainbowParty() {

        if (partyActive) return;

        partyActive = true;

        button.classList.add("rainbow");

        container.classList.add("party-mode");

        button.disabled = true;

        stopPartyButton.hidden = false;

        status.textContent = "You reached 60 clicks!";

        status.classList.add("game-complete");

        moveButtonRandomly();

        updatePartyMovement();

        resetButton.focus({ preventScroll: true });

    }


    /* ==================== STOP PARTY ==================== */

    function stopRainbowParty() {

        partyActive = false;

        stopMovement();

        button.classList.remove("rainbow");

        container.classList.remove("party-mode");

        stopPartyButton.hidden = true;

    }


    /* ==================== RESET GAME ==================== */

    function resetGame() {

        stopRainbowParty();

        score = 0;

        button.disabled = false;

        status.classList.remove("game-complete");

        updateScore();

        updateButtonText();

        moveButtonRandomly();

    }


    /* ==================== CLICK EVENT ==================== */

    button.addEventListener("click", () => {

        if (score >= targetScore) return;

        score++;

        updateScore();

        updateButtonText();

        if (score === targetScore) {

            startRainbowParty();

        } else {

            moveButtonRandomly();

        }

    });


    /* ==================== CONTROL EVENTS ==================== */

    resetButton.addEventListener("click", resetGame);

    stopPartyButton.addEventListener("click", () => {

        stopRainbowParty();

        resetButton.focus({ preventScroll: true });

    });

    motionOption.addEventListener(
        "change",
        updatePartyMovement
    );

    reducedMotion.addEventListener(
        "change",
        updatePartyMovement
    );


    /* Keep the button inside the container on resize. */

    window.addEventListener(
        "resize",
        moveButtonRandomly
    );


    /* ==================== INITIALIZE ==================== */

    resetGame();

}


/* ==========================================================
   MEMORY MATCH
========================================================== */

function initializeMemoryGame() {

    const gameBoard = document.querySelector(".memory-game");

    const status = document.getElementById("match-status");

    const movesDisplay = document.getElementById("memory-moves");

    const scoreDisplay = document.getElementById("memory-score");

    const resetButton = document.getElementById("reset-memory-game");

    if (!gameBoard) return;


    /* ==================== CARD IMAGES ==================== */

    const images = [

        "image-1.jpg",
        "image-2.jpg",
        "image-3.jpg",
        "image-4.jpg",
        "image-5.jpg",
        "image-6.jpg",
        "image-7.jpg",
        "image-8.jpg"

    ];

    const totalPairs = images.length;


    /* ==================== GAME STATE ==================== */

    let flippedCards = [];

    let matchedPairs = 0;

    let moves = 0;

    let boardLocked = false;

    let flipTimeout = null;


    /* ==================== SHUFFLE ==================== */

    function shuffleCards(cards) {

        const shuffled = [...cards];

        for (let i = shuffled.length - 1; i > 0; i--) {

            const randomIndex = Math.floor(
                Math.random() * (i + 1)
            );

            [shuffled[i], shuffled[randomIndex]] =
                [shuffled[randomIndex], shuffled[i]];

        }

        return shuffled;

    }


    /* ==================== UPDATE SCORE ==================== */

    function updateScore() {

        movesDisplay.textContent = moves;

        scoreDisplay.textContent =
            `${matchedPairs} / ${totalPairs}`;

    }


    /* ==================== CREATE CARD ==================== */

    function createCard(imageSource, index) {

        const card = document.createElement("button");

        card.type = "button";

        card.className = "memory-card";

        card.dataset.image = imageSource;

        card.dataset.index = index;

        card.setAttribute(
            "aria-label",
            `Card ${index + 1}, face down`
        );


        // Card back

        const cardBack = document.createElement("span");

        cardBack.className = "card-back";

        cardBack.textContent = "?";

        cardBack.setAttribute("aria-hidden", "true");


        // Card front

        const cardFront = document.createElement("span");

        cardFront.className = "card-front";

        cardFront.setAttribute("aria-hidden", "true");


        // Fallback if the image cannot be loaded

        const fallback = document.createElement("span");

        fallback.className = "card-fallback";

        fallback.textContent =
            String(images.indexOf(imageSource) + 1);


        // Original card image

        const image = document.createElement("img");

        image.className = "card-image";

        image.alt = "";

        image.draggable = false;

        image.addEventListener("error", () => {

            image.remove();

        }, { once: true });

        image.src = `assets/${imageSource}`;


        cardFront.append(fallback, image);

        card.append(cardBack, cardFront);

        return card;

    }


    /* ==================== FLIP CARD ==================== */

    function flipCard(card) {

        card.classList.add("flipped");

        const pictureNumber =
            images.indexOf(card.dataset.image) + 1;

        card.setAttribute(
            "aria-label",
            `Card ${Number(card.dataset.index) + 1}, picture ${pictureNumber}`
        );

        flippedCards.push(card);

    }


    /* ==================== UNFLIP CARD ==================== */

    function unflipCard(card) {

        card.classList.remove("flipped");

        card.setAttribute(
            "aria-label",
            `Card ${Number(card.dataset.index) + 1}, face down`
        );

    }


    /* ==================== CHECK MATCH ==================== */

    function checkMatch() {

        const [first, second] = flippedCards;

        moves++;

        updateScore();

        boardLocked = true;


        const isMatch =
            first.dataset.image === second.dataset.image;


        if (isMatch) {

            first.classList.add("matched");

            second.classList.add("matched");

            first.disabled = true;

            second.disabled = true;

            matchedPairs++;

            updateScore();

            flippedCards = [];

            boardLocked = false;


            if (matchedPairs === totalPairs) {

                status.textContent =
                    `You matched everything in ${moves} moves!`;

                status.classList.add("game-complete");

                resetButton.focus({ preventScroll: true });

            } else {

                status.textContent =
                    "Nice! You found a matching pair.";

                const nextCard =
                    gameBoard.querySelector(
                        ".memory-card:not(:disabled)"
                    );

                if (nextCard) {

                    nextCard.focus({ preventScroll: true });

                }

            }

        } else {

            status.textContent =
                "Not quite. Try again!";

            flipTimeout = setTimeout(() => {

                unflipCard(first);

                unflipCard(second);

                flippedCards = [];

                boardLocked = false;

                flipTimeout = null;

            }, 1000);

        }

    }


    /* ==================== CARD CLICK EVENT ==================== */

    function handleCardClick(event) {

        const card = event.target.closest(".memory-card");

        if (
            !card ||
            boardLocked ||
            card.classList.contains("flipped") ||
            card.classList.contains("matched")
        ) {

            return;

        }

        flipCard(card);

        if (flippedCards.length === 2) {

            checkMatch();

        }

    }


    /* ==================== RESET MEMORY GAME ==================== */

    function setupMemoryGame() {

        // Cancel any pending flip from the previous game.

        clearTimeout(flipTimeout);

        flipTimeout = null;

        flippedCards = [];

        matchedPairs = 0;

        moves = 0;

        boardLocked = false;

        status.classList.remove("game-complete");

        status.textContent = "Find the matching pairs.";

        updateScore();


        // Duplicate each image to create eight pairs.

        const deck = shuffleCards([
            ...images,
            ...images
        ]);


        // Generate a new board.

        const cards = deck.map(
            (imageSource, index) =>
                createCard(imageSource, index)
        );

        gameBoard.replaceChildren(...cards);

    }


    /* ==================== EVENT LISTENERS ==================== */

    // Register the board listener only once.

    gameBoard.addEventListener(
        "click",
        handleCardClick
    );

    resetButton.addEventListener(
        "click",
        setupMemoryGame
    );


    /* ==================== INITIALIZE ==================== */

    setupMemoryGame();

}


/* ==========================================================
   INITIALIZE BOTH GAMES
========================================================== */

initializeClickGame();

initializeMemoryGame();
