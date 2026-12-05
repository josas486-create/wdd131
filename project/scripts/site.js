// MOBILE NAVIGATION

const menuButton = document.querySelector(".menu-button");
const navigation = document.querySelector(".navigation");

if (menuButton && navigation) {
    menuButton.addEventListener("click", function () {
        navigation.classList.toggle("show");
    });
}


// CURRENT YEAR

const yearElement = document.querySelector("#current-year");

if (yearElement) {
    yearElement.textContent = new Date().getFullYear();
}


// DAILY ENVIRONMENTAL TIPS

const environmentalTips = [
    {
        title: "Reduce Plastic",
        message: "Carry reusable bags when shopping instead of collecting new plastic bags."
    },

    {
        title: "Save Water",
        message: "Turn off taps when they are not in use to avoid wasting clean water."
    },

    {
        title: "Plant Trees",
        message: "Planting and protecting trees can help improve air quality and support biodiversity."
    },

    {
        title: "Recycle",
        message: "Separate recyclable materials such as paper, glass and suitable plastics from general waste."
    },

    {
        title: "Keep Your Surroundings Clean",
        message: "Dispose of waste properly and avoid dumping rubbish into drainage systems."
    }
];

const tipElement = document.querySelector("#daily-tip");
const tipButton = document.querySelector("#tip-button");

function displayRandomTip() {

    if (tipElement) {

        const randomNumber = Math.floor(
            Math.random() * environmentalTips.length
        );

        const selectedTip = environmentalTips[randomNumber];

        tipElement.textContent =
            `${selectedTip.title}: ${selectedTip.message}`;

    }
}

if (tipButton) {

    tipButton.addEventListener("click", displayRandomTip);

}


// ENVIRONMENTAL KNOWLEDGE QUIZ

const quizForm = document.querySelector("#quiz-form");
const quizResult = document.querySelector("#quiz-result");

function calculateQuizScore() {

    const answers = [
        "question1",
        "question2",
        "question3"
    ];

    let score = 0;

    answers.forEach(function (answer) {

        const selectedAnswer = document.querySelector(
            `input[name="${answer}"]:checked`
        );

        if (selectedAnswer && selectedAnswer.value === "correct") {
            score++;
        }

    });

    return score;
}

function saveQuizScore(score) {

    localStorage.setItem("ecoQuizScore", score);

}

function displayQuizResult(score) {

    if (score === 3) {

        quizResult.textContent =
            `Excellent! You scored ${score}/3. You understand sustainable living very well.`;

    } else if (score === 2) {

        quizResult.textContent =
            `Good effort! You scored ${score}/3. Keep learning about environmental protection.`;

    } else {

        quizResult.textContent =
            `You scored ${score}/3. Review the information and try again.`;

    }

}

if (quizForm) {

    quizForm.addEventListener("submit", function (event) {

        event.preventDefault();

        const score = calculateQuizScore();

        saveQuizScore(score);

        displayQuizResult(score);

    });

}


// DISPLAY PREVIOUS QUIZ SCORE

if (quizResult && localStorage.getItem("ecoQuizScore") !== null) {

    const previousScore = localStorage.getItem("ecoQuizScore");

    quizResult.textContent =
        `Your previous quiz score was ${previousScore}/3. You can try again!`;

}