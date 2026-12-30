
const questions = [
    {
        question: "Which element is known as the rarest naturally occurring element?",
        options: ["Cerium", "Astatine", "Neodymium", "Europium"],
        correctAnswer: "Astatine"
    },
    {
        question: "Which group contains the lanthanide elements?",
        options: ["Group 1", "Group 2", "f-block", "p-block"],
        correctAnswer: "f-block"
    },
    {
        question: "What is the chemical symbol of Uranium?",
        options: ["Ur", "U", "Un", "Um"],
        correctAnswer: "U"
    },
    {
        question: "Which element is commonly used in permanent magnets?",
        options: ["Neodymium", "Helium", "Oxygen", "Carbon"],
        correctAnswer: "Neodymium"
    },
    {
        question: "Which of these elements is radioactive?",
        options: ["Lanthanum", "Cerium", "Thorium", "Praseodymium"],
        correctAnswer: "Thorium"
    }
];

// HTML ELEMENTS
const startButton = document.getElementById("startButton");
const nextButton = document.getElementById("nextButton");

const welcomeScreen = document.getElementById("welcomeScreen");
const introScreen = document.getElementById("introScreen");
const quizScreen = document.getElementById("quizScreen");
const resultScreen = document.getElementById("resultScreen");

const questionNumber = document.getElementById("questionNumber");
const questionText = document.getElementById("questionText");
const optionsContainer = document.getElementById("options");
const feedback = document.getElementById("feedback");
const scoreText = document.getElementById("scoreText");

// QUIZ VARIABLES
let currentQuestion = 0;
let score = 0;


// START QUIZ
startButton.addEventListener("click", function() {

    welcomeScreen.classList.add("hidden");
    introScreen.classList.remove("hidden");

    setTimeout(function() {

        introScreen.classList.add("hidden");
        quizScreen.classList.remove("hidden");

        showQuestion();

    }, 3000);

});


// SHOW QUESTION
function showQuestion() {

    const current = questions[currentQuestion];

    questionNumber.textContent =
        `QUESTION ${currentQuestion + 1} / ${questions.length}`;

    questionText.textContent = current.question;

    optionsContainer.innerHTML = "";

    feedback.textContent = "";

    nextButton.classList.add("hidden");

    current.options.forEach(function(option) {

        const button = document.createElement("button");

        button.textContent = option;

        button.classList.add("answer-button");

        button.addEventListener("click", function() {
            checkAnswer(option);
        });

        optionsContainer.appendChild(button);

    });

}


// CHECK ANSWER
function checkAnswer(selectedAnswer) {

    const correctAnswer = questions[currentQuestion].correctAnswer;

    const buttons = optionsContainer.querySelectorAll("button");

    buttons.forEach(function(button) {

        button.disabled = true;

    });

    if (selectedAnswer === correctAnswer) {

        score++;

        feedback.textContent = "Correct answer! Well done.";

        feedback.style.color = "#65DDAA";

    } else {

        feedback.textContent = "Incorrect! Correct answer: " + correctAnswer;

        feedback.style.color = "#FF8585";

    }

    nextButton.classList.remove("hidden");

}


// NEXT QUESTION
nextButton.addEventListener("click", function() {

    currentQuestion++;

    if (currentQuestion < questions.length) {

        showQuestion();

    } else {

        showResult();

    }

});


// SHOW FINAL RESULT
function showResult() {

    quizScreen.classList.add("hidden");

    resultScreen.classList.remove("hidden");

    scoreText.textContent =
        "Your score: " + score + " / " + questions.length;

}
