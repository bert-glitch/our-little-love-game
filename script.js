
// ===================================
// STRAWBERRY LOVE QUEST
// Main JavaScript
// ===================================


// 1. PAGE NAVIGATION

function showPage(pageId) {

    const pages = document.querySelectorAll(".page");

    pages.forEach(function(page) {
        page.classList.remove("active");
    });

    document.getElementById(pageId).classList.add("active");

    window.scrollTo({
        top: 0,
        behavior: "smooth"
    });
}


// 2. START THE GAME

function startGame() {

    showPage("quiz");

    currentQuestion = 0;

    displayQuestion();
}


// 3. LOVE QUIZ

const questions = [

    {
        question: "Who is the luckiest person in this relationship? 😘",
        answers: [
            "Me, obviously! ❤️",
            "My boyfriend! 😎",
            "Both of us! 💗"
        ],
        response: [
            "Correct! You are lucky to have me. HAHAHA! 😂",
            "A little confidence, please! 😭",
            "Aww! That's actually sweet. 🥰"
        ]
    },

    {
        question: "What should we do when we miss each other? 🥺",
        answers: [
            "Give each other a hug!",
            "Send 100 messages!",
            "Both! ❤️"
        ],
        response: [
            "Cuddle request approved! 🧸",
            "Our keyboards are going to suffer. 😂",
            "That's the correct relationship strategy! 💗"
        ]
    },

    {
        question: "Who should say sorry after an argument?",
        answers: [
            "The one who is wrong.",
            "Both of us should communicate.",
            "Whoever wants a cuddle first!"
        ],
        response: [
            "Good answer! Accountability matters. ❤️",
            "Very mature! I'm proud of you. 🥰",
            "HAHAHA! Cuddle diplomacy! 😂"
        ]
    },

    {
        question: "How long should our relationship last?",
        answers: [
            "One day.",
            "One year.",
            "Forever and ever! 💗"
        ],
        response: [
            "EXCUSE ME?! SYSTEM ERROR! 😭",
            "That's not long enough! 😤",
            "Correct! You passed the love examination! 🍓"
        ]
    }

];

let currentQuestion = 0;


function displayQuestion() {

    const questionData = questions[currentQuestion];

    document.getElementById("question").textContent =
        questionData.question;

    document.getElementById("questionNumber").textContent =
        "Question " + (currentQuestion + 1) +
        " of " + questions.length;

    document.getElementById("quizProgress").style.width =
        ((currentQuestion / questions.length) * 100) + "%";

    document.getElementById("quizMessage").textContent = "";

    const answerArea = document.getElementById("answerButtons");

    answerArea.innerHTML = "";

    questionData.answers.forEach(function(answer, index) {

        const button = document.createElement("button");

        button.className = "secondary-btn";

        button.textContent = answer;

        button.onclick = function() {
            selectAnswer(index);
        };

        answerArea.appendChild(button);

    });

}


function selectAnswer(index) {

    const questionData = questions[currentQuestion];

    const message = document.getElementById("quizMessage");

    message.textContent = questionData.response[index];

    const answerArea = document.getElementById("answerButtons");

    answerArea.innerHTML = "";

    const nextButton = document.createElement("button");

    nextButton.className = "primary-btn";

    nextButton.textContent =
        currentQuestion === questions.length - 1
        ? "CONTINUE TO NEXT LEVEL 💗"
        : "NEXT QUESTION ➜";

    nextButton.onclick = function() {

        currentQuestion++;

        if (currentQuestion < questions.length) {

            displayQuestion();

        } else {

            showPage("cuddle");

        }

    };

    answerArea.appendChild(nextButton);

}


// 4. CUDDLE CHALLENGE

const noButton = document.getElementById("noButton");

noButton.addEventListener("click", function() {

    const message = document.getElementById("cuddleMessage");

    message.textContent =
        "HAHAHA! You thought you could escape? Try again! 😈";

    moveNoButton();

});


function moveNoButton() {

    const area = document.querySelector(".button-area");

    const areaRect = area.getBoundingClientRect();

    const buttonRect = noButton.getBoundingClientRect();

    const maxX = Math.max(0, areaRect.width - buttonRect.width);

    const maxY = Math.max(0, areaRect.height - buttonRect.height);

    const randomX = Math.random() * maxX;

    const randomY = Math.random() * maxY;

    noButton.style.position = "absolute";

    noButton.style.left = randomX + "px";

    noButton.style.top = randomY + "px";

}


function approveCuddle() {

    document.getElementById("cuddleMessage").textContent =
        "CUDDLE REQUEST APPROVED! 🥰 Your boyfriend is extremely happy!";

    setTimeout(function() {

        showPage("appreciation");

    }, 2000);

}



// 5. BOYFRIEND APPRECIATION

const noAppreciationButton =
    document.getElementById("noAppreciationButton");

noAppreciationButton.addEventListener("click", function() {

    const message = document.getElementById("appreciationMessage");

    message.textContent =
        "LAGOT LAGOT LAGOT! 😈 HAHAHA! Try again, love!";

    moveAppreciationNoButton();

});


function moveAppreciationNoButton() {

    const area = document.querySelector(
        "#appreciation .answer-container"
    );

    const areaRect = area.getBoundingClientRect();

    const buttonRect = noAppreciationButton.getBoundingClientRect();

    const maxX = Math.max(0, areaRect.width - buttonRect.width);

    const maxY = Math.max(0, areaRect.height - buttonRect.height);

    const randomX = Math.random() * maxX;

    const randomY = Math.random() * maxY;

    noAppreciationButton.style.position = "absolute";

    noAppreciationButton.style.left = randomX + "px";

    noAppreciationButton.style.top = randomY + "px";

}


function appreciationAnswer(answer) {

    const message = document.getElementById("appreciationMessage");

    if (answer === true) {

        message.textContent =
            "CORRECT! Excellent taste in boyfriends! 😎❤️";

    }

    setTimeout(function() {

        showPage("loveMeter");

    }, 2000);

}



// 6. LOVE METER

const loveSlider = document.getElementById("loveSlider");

const loveValue = document.getElementById("loveValue");

const loveMessage = document.getElementById("loveMessage");


loveSlider.addEventListener("input", function() {

    const value = Number(loveSlider.value);

    loveValue.textContent = value + "%";

    if (value <= 20) {

        loveMessage.textContent =
            "EXCUSE ME?! Are we even dating? 😭";

    } else if (value <= 50) {

        loveMessage.textContent =
            "Hmm... I think you can do better. 🤨";

    } else if (value <= 80) {

        loveMessage.textContent =
            "Getting warmer! Give me more love! 🥰";

    } else {

        loveMessage.textContent =
            "INFINITE LOVE DETECTED! ❤️🍓";

    }

});


function submitLove() {

    loveMessage.textContent =
        "LOVE RECEIVED! Your boyfriend is now 1000% happier! 💗";

    setTimeout(function() {

        showPage("finalBoss");

    }, 2000);

}


// 7. FINAL BOSS

function finalNo() {

    document.getElementById("finalMessage").textContent =
        "PLEASE DON'T BREAK THE BOYFRIEND'S HEART! 😭 Try again!";

}


function finishGame() {

    showPage("gallery");

    createHearts();

}


// 8. FLOATING HEART ANIMATION

function createHearts() {

    const heartContainer = document.getElementById("hearts");

    const symbols = ["❤️", "💕", "💗", "🍓", "💖"];

    for (let i = 0; i < 35; i++) {

        const heart = document.createElement("span");

        heart.className = "heart";

        heart.textContent =
            symbols[Math.floor(Math.random() * symbols.length)];

        heart.style.left = Math.random() * 100 + "%";

        heart.style.fontSize =
            (Math.random() * 20 + 15) + "px";

        heart.style.animationDuration =
            (Math.random() * 5 + 4) + "s";

        heart.style.animationDelay =
            Math.random() * 3 + "s";

        heartContainer.appendChild(heart);

        heart.addEventListener("animationend", function() {
            heart.remove();
        });

    }

}


// 9. RESTART THE GAME

function restartGame() {

    currentQuestion = 0;

    loveSlider.value = 50;

    loveValue.textContent = "50%";

    loveMessage.textContent = "Hmm... suspicious. 🤨";

    document.getElementById("cuddleMessage").textContent = "";

    document.getElementById("appreciationMessage").textContent = "";

    document.getElementById("finalMessage").textContent = "";

    noButton.style.position = "";

    noButton.style.left = "";

    noButton.style.top = "";

    document.getElementById("hearts").innerHTML = "";

    showPage("welcome");

}
