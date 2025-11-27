// Questions Array
const questions = [
    {
        question: "Which language runs in the browser?",
        options: ["Python", "Java", "JavaScript", "C++"],
        correct: 2
    },
    {
        question: "What does HTML stand for?",
        options: [
            "Hyperlinks Text Markup",
            "Hyper Text Markup Language",
            "Home Tool Markup",
            "None"
        ],
        correct: 1
    },
    {
        question: "What does CSS control?",
        options: ["Structure", "Database", "Styling", "Networking"],
        correct: 2
    },
    {
        question: "Inside which HTML element do we put JavaScript?",
        options: ["<script>", "<js>", "<javascript>", "<code>"],
        correct: 0
    },
    {
        question: "Which method adds an item to the end of an array?",
        options: ["push()", "pop()", "shift()", "unshift()"],
        correct: 0
    }
];

let current = 0;
let answers = new Array(questions.length).fill(null);

let timer = 60;
let interval;

// elements
const home = document.getElementById("home");
const quiz = document.getElementById("quiz");
const result = document.getElementById("result");

const questionText = document.getElementById("questionText");
const choicesDiv = document.getElementById("choices");

const startBtn = document.getElementById("startBtn");
const nextBtn = document.getElementById("nextBtn");
const prevBtn = document.getElementById("prevBtn");
const restartBtn = document.getElementById("restartBtn");

// Start Quiz
startBtn.onclick = () => {
    home.classList.add("hidden");
    quiz.classList.remove("hidden");
    startTimer();
    loadQuestion();
};

// TIMER FUNCTION
function startTimer() {
    interval = setInterval(() => {
        document.getElementById("timer").textContent = timer;
        timer--;

        if (timer < 0) {
            clearInterval(interval);
            showResult(true);
        }
    }, 1000);
}

// Load Question
function loadQuestion() {
    const q = questions[current];

    questionText.textContent = q.question;
    choicesDiv.innerHTML = "";

    q.options.forEach((opt, index) => {
        const div = document.createElement("div");
        div.textContent = opt;

        // highlight selected
        if (answers[current] === index) {
            div.classList.add("selected");
        }

        div.onclick = () => {
            answers[current] = index;
            loadQuestion();   // refresh highlight
        };

        choicesDiv.appendChild(div);
    });

    prevBtn.disabled = current === 0;
    nextBtn.textContent = current === questions.length - 1 ? "Submit" : "Next";
}

// Next Button
nextBtn.onclick = () => {
    if (answers[current] === null) {
        alert("Please select an option!");
        return;
    }

    if (current === questions.length - 1) {
        showResult();
        return;
    }

    current++;
    loadQuestion();
};

// Previous Button
prevBtn.onclick = () => {
    if (current > 0) {
        current--;
        loadQuestion();
    }
};

// Show Result
function showResult(auto = false) {
    quiz.classList.add("hidden");
    result.classList.remove("hidden");

    clearInterval(interval);

    let score = 0;

    answers.forEach((ans, index) => {
        if (ans === questions[index].correct) score++;
    });

    document.getElementById("score").textContent = `${score} / ${questions.length}`;

    if (auto) {
        document.getElementById("message").textContent =
            "Time's up! Try again!";
    } else {
        let msg = "Good Try!";
        if (score === questions.length) msg = "Perfect Score 🎉";
        else if (score >= questions.length - 2) msg = "Great Job 👍";

        document.getElementById("message").textContent = msg;
    }
}

// Restart Quiz
restartBtn.onclick = () => {
    current = 0;
    answers = new Array(questions.length).fill(null);
    timer = 60;
    result.classList.add("hidden");
    home.classList.remove("hidden");
};
