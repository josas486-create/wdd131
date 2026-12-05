// Mobile navigation

const menuButton = document.querySelector("#menu-button");
const mainNav = document.querySelector("#main-nav");

if (menuButton && mainNav) {

    menuButton.addEventListener("click", function () {

        mainNav.classList.toggle("show");

        const isOpen = mainNav.classList.contains("show");

        menuButton.setAttribute("aria-expanded", isOpen);

    });

}


// Display the current year

const yearElement = document.querySelector("#current-year");

if (yearElement) {

    const currentYear = new Date().getFullYear();

    yearElement.textContent = currentYear;

}


// Environmental tips stored in an array of objects

const environmentalTips = [

    {
        title: "Reduce Plastic",
        message: "Carry a reusable bag when shopping to reduce the use of single-use plastic bags."
    },

    {
        title: "Save Water",
        message: "Turn off taps when they are not in use to avoid wasting clean water."
    },

    {
        title: "Conserve Energy",
        message: "Switch off lights and electrical appliances when they are not needed."
    },

    {
        title: "Plant Trees",
        message: "Planting and protecting trees can help improve the environment."
    },

    {
        title: "Dispose of Waste Properly",
        message: "Use appropriate waste collection points instead of dumping rubbish in gutters."
    }

];


// Display a random environmental tip

const tipElement = document.querySelector("#daily-tip");

const tipButton = document.querySelector("#new-tip-button");


function displayRandomTip() {

    if (tipElement) {

        const randomNumber = Math.floor(Math.random() * environmentalTips.length);

        const selectedTip = environmentalTips[randomNumber];

        tipElement.textContent = selectedTip.message;

    }

}


if (tipButton) {

    tipButton.addEventListener("click", displayRandomTip);

}


// Display environmental tips using the map array method

const tipList = document.querySelector("#tip-list");

if (tipList) {

    const shortTips = environmentalTips.map(function (tip) {

        return `<li>${tip.message}</li>`;

    });

    tipList.innerHTML = shortTips.join("");

}


// Home page environmental quiz

const quizForm = document.querySelector("#quiz-form");

const quizResult = document.querySelector("#quiz-result");


if (quizForm) {

    quizForm.addEventListener("submit", function (event) {

        event.preventDefault();

        const selectedAnswer = document.querySelector(
            'input[name="quiz-answer"]:checked'
        );


        if (!selectedAnswer) {

            quizResult.textContent = "Please select an answer.";

        } else if (selectedAnswer.value === "B") {

            quizResult.textContent = "Correct! Reusable bags help reduce plastic pollution.";

        } else {

            quizResult.textContent = "Not quite. Try again. Think about ways to reduce single-use plastic.";

        }

    });

}


// Waste management quiz

const wasteQuiz = document.querySelector("#waste-quiz");

const wasteResult = document.querySelector("#waste-result");


if (wasteQuiz) {

    wasteQuiz.addEventListener("submit", function (event) {

        event.preventDefault();

        const selectedAnswer = document.querySelector(
            'input[name="waste-answer"]:checked'
        );


        if (!selectedAnswer) {

            wasteResult.textContent = "Please select an answer.";

        } else if (selectedAnswer.value === "B") {

            wasteResult.textContent = "Correct! Fruit peels are organic waste and can be composted.";

        } else {

            wasteResult.textContent = "That is not correct. Try again.";

        }

    });

}


// Sustainable living pledge form

const pledgeForm = document.querySelector("#pledge-form");

const pledgeResult = document.querySelector("#pledge-result");


if (pledgeForm) {

    const savedPledge = localStorage.getItem("ecoPledge");


    if (savedPledge) {

        pledgeResult.textContent = `Your saved pledge: ${savedPledge}`;

    }


    pledgeForm.addEventListener("submit", function (event) {

        event.preventDefault();

        const name = document.querySelector("#pledge-name").value.trim();

        const choice = document.querySelector("#pledge-choice").value;


        if (choice === "") {

            pledgeResult.textContent = "Please choose an environmental action.";

        } else {

            localStorage.setItem("ecoPledge", choice);


            if (name !== "") {

                pledgeResult.textContent = `Thank you, ${name}! Your pledge to ${choice.toLowerCase()} has been saved.`;

            } else {

                pledgeResult.textContent = `Your pledge to ${choice.toLowerCase()} has been saved.`;

            }


            pledgeForm.reset();

        }

    });

}