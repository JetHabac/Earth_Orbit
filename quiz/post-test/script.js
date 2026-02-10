document.addEventListener("DOMContentLoaded", () => {
    // DOM Elements
    const startBtn = document.getElementById("start-btn");
    const skipBtn = document.getElementById("skip-btn");
    const preTestBox = document.getElementById("pre-test-box");
    const instructionsBox = document.getElementById("instructions-box");
    const instructionsTimer = document.getElementById("instructions-timer");
    const quizContainer = document.getElementById("quiz-container");
    const scoreContainer = document.getElementById("score-container");
    const finalScore = document.getElementById("final-score");
    const goHomeBtn = document.getElementById("go-home-btn");
    const overlay = document.getElementById("overlay");
    const closeBtn = document.getElementById("close-btn");
    const timerCircle = document.getElementById("timer-circle");
    const scoreIndicators = document.getElementById("score-indicators");
    const timeText = document.getElementById("time-text");
    const scoreRating = document.getElementById("score-rating");

    // Variables
    let instructionsTimeLeft = 30;
    let instructionsCountdown;
    let timeLeft = 60;
    let timer;

    // Handle Close Button Click
    closeBtn.addEventListener("click", () => {
        overlay.style.display = "none";
        resetQuiz();
        });

    // Event Listeners
    startBtn.addEventListener("click", startQuizFlow);
    skipBtn.addEventListener("click", skipInstructions);
    closeBtn.addEventListener("click", closeQuiz);
    goHomeBtn.addEventListener("click", goHome);

const questions = [
    {
        question: "1. What is the imaginary line that divides the Earth into the Northern and Southern Hemispheres?",
        answers: [
            { text: "A. The Prime Meridian", correct: false },
            { text: "B. The Equator", correct: true },
            { text: "C. The Tropic of Cancer", correct: false },
            { text: "D. The International Date Line", correct: false }
        ]
    },
    {
        question: "2. What is the term for the movement of Earth around the Sun?",
        answers: [
            { text: "A. Rotation", correct: false },
            { text: "B. Revolution", correct: true },
            { text: "C. Orbitation", correct: false },
            { text: "D. Tilting", correct: false }
        ]
    },
    {
        question: "3. Which term describes the point in Earth’s orbit when it is closest to the Sun?",
        answers: [
            { text: "A. Aphelion", correct: false },
            { text: "B. Perihelion", correct: true },
            { text: "C. Solstice", correct: false },
            { text: "D. Equinox", correct: false }
        ]
    },
    {
        question: "4. Which term describes the point in Earth’s orbit when it is most distant to the Sun?",
        answers: [
            { text: "A. Aphelion", correct: true },
            { text: "B. Perihelion", correct: false },
            { text: "C. Solstice", correct: false },
            { text: "D. Equinox", correct: false }
        ]
    },
    {
        question: "5. What is the longest day of the year in the Northern Hemisphere?",
        answers: [
            { text: "A. Vernal Equinox", correct: false },
            { text: "B. Winter Solstice", correct: false },
            { text: "C. Autumnal Equinox", correct: false },
            { text: "D. Summer Solstice", correct: true }
        ]
    },
    {
        question: "6. What is the shortest day of the year in the Northern Hemisphere?",
        answers: [
            { text: "A. Vernal Equinox", correct: false },
            { text: "B. Winter Solstice", correct: true },
            { text: "C. Autumnal Equinox", correct: false },
            { text: "D. Summer Solstice", correct: false }
        ]
    },
    {
        question: "7. During which event is the Sun directly over the Tropic of Capricorn?",
        answers: [
            { text: "A. Summer Solstice", correct: false },
            { text: "B. Winter Solstice", correct: true },
            { text: "C. Vernal Equinox", correct: false },
            { text: "D. Autumnal Equinox", correct: false }
        ]
    },
    {
        question: "8. What happens during an equinox?",
        answers: [
            { text: "A. The Earth is farthest from the Sun.", correct: false },
            { text: "B. The Sun does not rise for 24 hours.", correct: false },
            { text: "C. Day and night are nearly equal everywhere on Earth.", correct: true },
            { text: "D. The Earth stops rotating for a brief moment.", correct: false }
        ]
    },
    {
        question: "9. What causes day and night on Earth?",
        answers: [
            { text: "A. Earth’s revolution around the Sun", correct: false },
            { text: "B. Earth’s axial tilt", correct: false },
            { text: "C. Earth’s rotation on its axis", correct: true },
            { text: "D. The position of the Moon", correct: false }
        ]
    },
    {
        question: "10. Why does the Sun appear higher in the sky during summer?",
        answers: [
            { text: "A. The Earth moves closer to the Sun", correct: false },
            { text: "B. The Earth’s tilt causes more direct sunlight", correct: true },
            { text: "C. The Sun gets bigger in summer", correct: false },
            { text: "D. The Moon blocks the Sun in winter", correct: false }
        ]
    },
    {
        question: "11. What is the main reason for the changing seasons on Earth?",
        answers: [
            { text: "A. The Earth’s distance from the Sun", correct: false },
            { text: "B. The Earth’s axial tilt", correct: true },
            { text: "C. The speed of Earth’s rotation", correct: false },
            { text: "D. The phases of the Moon", correct: false }
        ]
    },
    {
        question: "12. Which of the following statement is TRUE?",
        answers: [
            { text: "A. The Earth is closest to the Sun during summer.", correct: false },
            { text: "B. The Sun appears to rise in the West and set in the East.", correct: false },
            { text: "C. The equinoxes mark the times of the year when day and night are equal.", correct: true },
            { text: "D. The Northern Hemisphere has summer in December.", correct: false }
        ]
    },
    {
        question: "13. Which season occurs in the Southern Hemisphere when it is summer in the Northern Hemisphere?",
        answers: [
            { text: "A. Spring", correct: false },
            { text: "B. Autumn", correct: false },
            { text: "C. Winter", correct: true },
            { text: "D. Summer", correct: false }
        ]
    },
    {
        question: "14. Which factor does NOT influence the changing height of the Sun in the sky?",
        answers: [
            { text: "A. Earth’s axial tilt", correct: false },
            { text: "B. Earth’s rotation", correct: false },
            { text: "C. Earth’s revolution around the Sun", correct: false },
            { text: "D. Earth’s distance from the Sun", correct: true }
        ]
    },
    {
        question: "15. If Earth’s axis were not tilted, what would happen?",
        answers: [
            { text: "A. There would be no seasons.", correct: true },
            { text: "B. The Sun would never rise.", correct: false },
            { text: "C. We would have longer summers and shorter winters.", correct: false },
            { text: "D. The Earth would stop orbiting the Sun.", correct: false }
        ]
    }
];

    // Quiz Variables
    const questionElement = document.getElementById("question");
    const answerButtons = document.getElementById("answer-buttons");
    const timerDisplay = document.getElementById("timer");
    let currentQuestionIndex = 0;
    let score = 0;
    let userAnswers = [];

    // Functions
    function startQuizFlow() {
        preTestBox.classList.add("hidden");
        instructionsBox.classList.remove("hidden");
        overlay.style.display = "flex";

        clearInterval(instructionsCountdown);
        instructionsCountdown = setInterval(() => {
            instructionsTimeLeft;
            instructionsTimer.textContent = `${instructionsTimeLeft}`;

            if (instructionsTimeLeft === 0) {
                clearInterval(instructionsCountdown);
                startQuiz();
            }
        }, 1000);
    }

    function skipInstructions() {
        clearInterval(instructionsCountdown);
        startQuiz();
    }

    function startQuiz() {
        instructionsBox.classList.add("hidden");
        quizContainer.classList.remove("hidden");
        scoreContainer.classList.add("hidden");
        currentQuestionIndex = 0;
        score = 0;
        userAnswers = [];
        timeLeft = 60;
        startTimer();
        showQuestion();
    }

    function startTimer() {
        clearInterval(timer);
        timerDisplay.textContent = `${timeLeft}s`;
        timer = setInterval(() => {
            timeLeft;
            timerDisplay.textContent = `${timeLeft}s`;
            const progress = (timeLeft / 60) * 360;
            timerCircle.style.background = `conic-gradient(#8BD914 ${progress}deg, lightgray ${progress}deg)`;

            if (timeLeft <= 0) {
                clearInterval(timer);
                endQuiz("Time's up!");
            }
        }, 1000);
    }

    function showQuestion() {
        resetState();
        const currentQuestion = questions[currentQuestionIndex];
        questionElement.innerHTML = currentQuestion.question;

        currentQuestion.answers.forEach((answer, index) => {
            const button = document.createElement("button");
            button.classList.add("btn");
            button.dataset.index = index;
            button.innerHTML = answer.text;
            answerButtons.appendChild(button);
            button.addEventListener("click", selectAnswer);
        });

        document.querySelector(".quiz").classList.add("active");
    }

    function resetState() {
        while (answerButtons.firstChild) {
            answerButtons.removeChild(answerButtons.firstChild);
        }
        quizContainer.classList.remove("glow-green", "glow-red");
    }

    function selectAnswer(e) {
        const selectedBtn = e.target;
        const isCorrect = questions[currentQuestionIndex].answers[selectedBtn.dataset.index].correct;
        selectedBtn.classList.add(isCorrect ? "correct" : "incorrect");

        // Disable all buttons
        document.querySelectorAll(".btn").forEach(btn => {
            btn.disabled = true;
        });

        // Show correct answer if wrong
        if (!isCorrect) {
            const correctAnswerBtn = Array.from(answerButtons.children).find(btn =>
                questions[currentQuestionIndex].answers[btn.dataset.index].correct
            );
            correctAnswerBtn.classList.add("correct");
        }

        userAnswers.push({
            questionIndex: currentQuestionIndex,
            isCorrect: isCorrect,
            selectedAnswer: selectedBtn.textContent,
            correctAnswer: questions[currentQuestionIndex].answers.find(a => a.correct).text
        });

        quizContainer.classList.add(isCorrect ? "glow-green" : "glow-red");

        if (isCorrect) {
            score++;
        }

        setTimeout(() => nextQuestion(), 1000);
    }

    function nextQuestion() {
        document.querySelector(".quiz").classList.remove("active");
        
        setTimeout(() => {
            currentQuestionIndex++;
            if (currentQuestionIndex < questions.length) {
                showQuestion();
            } else {
                endQuiz("Quiz completed!");
            }
        }, 300);
    }

    function endQuiz(message) {
        clearInterval(timer);
        quizContainer.classList.add("hidden");
        scoreContainer.classList.remove("hidden");
        finalScore.innerHTML = `${message}<br>Your score: ${score} / ${questions.length}`;

        // Show score indicators
        scoreIndicators.innerHTML = '';
        questions.forEach((_, index) => {
            const indicator = document.createElement("div");
            indicator.classList.add("score-indicator", 
                userAnswers.find(answer => answer.questionIndex === index)?.isCorrect ? "correct" : "wrong");
            indicator.textContent = index + 1;
            scoreIndicators.appendChild(indicator);
        });

        // Show time left
        timeText.textContent = timeLeft;

        // Show rating
        if (score === questions.length) {
            scoreRating.textContent = "Excellent!";
        } else if (score >= questions.length * 0.7) {
            scoreRating.textContent = "Great job!";
        } else if (score >= questions.length * 0.5) {
            scoreRating.textContent = "Good!";
        } else {
            scoreRating.textContent = "Keep practicing!";
        }

        // Apply border color based on score
        scoreContainer.classList.toggle("low-score", score <= 7);
    }

    function closeQuiz() {
        overlay.style.display = "none";
        resetQuiz();
    }

    function goHome() {
        scoreContainer.classList.add("hidden");
        preTestBox.classList.remove("hidden");
        resetQuiz();
    
    }

    function resetQuiz() {
        preTestBox.classList.remove("hidden");
        instructionsBox.classList.add("hidden");
        quizContainer.classList.add("hidden");
        scoreContainer.classList.add("hidden");
        instructionsTimeLeft = 30;
        clearInterval(instructionsCountdown);
        clearInterval(timer);
        currentQuestionIndex = 0;
        score = 0;
        timeLeft = 60;
        timerDisplay.textContent = `${timeLeft}s`;
        resetState();
    }
});

document.getElementById("close-btn").addEventListener("click", function() {
    window.location.href = "../../index.html";
});