// DOM Elements

const startScreen = document.getElementById("start-screen");
const quizScreen = document.getElementById("quiz-screen");
const resultScreen = document.getElementById("result-screen");
const startButton = document.getElementById("start-btn");
const questionText = document.getElementById("question-text");
const answersContainer = document.getElementById("answers-container");
const currentQuestionSpan = document.getElementById("current-question");
const totalQuestionsSpan = document.getElementById("total-questions");
const scoreSpan = document.getElementById("score");
const finalScoreSpan = document.getElementById("final-score");
const maxScoreSpan = document.getElementById("max-score");
const resultMessage = document.getElementById("result-message");
const restartButton = document.getElementById("restart-btn");
const progressBar = document.getElementById("progress");




// Quiz questions
const quizQuestions = [
  {
    question: "What is the capital of France?",
    answers: [
      { text: "London", correct: false },
      { text: "Berlin", correct: false },
      { text: "Paris", correct: true },
      { text: "Madrid", correct: false },
    ],
  },
  {
    question: "Which planet is known as the Red Planet?",
    answers: [
      { text: "Venus", correct: false },
      { text: "Mars", correct: true },
      { text: "Jupiter", correct: false },
      { text: "Saturn", correct: false },
    ],
  },
  {
    question: "What is the largest ocean on Earth?",
    answers: [
      { text: "Atlantic Ocean", correct: false },
      { text: "Indian Ocean", correct: false },
      { text: "Arctic Ocean", correct: false },
      { text: "Pacific Ocean", correct: true },
    ],
  },
  {
    question: "Which of these is NOT a programming language?",
    answers: [
      { text: "Java", correct: false },
      { text: "Python", correct: false },
      { text: "Banana", correct: true },
      { text: "JavaScript", correct: false },
    ],
  },
  {
    question: "What is the chemical symbol for gold?",
    answers: [
      { text: "Go", correct: false },
      { text: "Gd", correct: false },
      { text: "Au", correct: true },
      { text: "Ag", correct: false },
    ],
  },

  {
    question: "What is the boiling point of water?",
    answers: [
      { text: "90°C", correct: false },
      { text: "100°C", correct: true },
      { text: "80°C", correct: false },
      { text: "120°C", correct: false },
    ],
  },

  {
    question: "What is the freezing point of water?",
    answers: [
      { text:  "32°F", correct: true },
      { text: "38°F", correct: false },
      { text: "100°C", correct: false },
      { text: "212°F", correct: false },
    ],
  },

  {
    question: "What is the pH level of pure water?",
    answers: [
      { text: "6", correct: false },
      { text: "7", correct: true },
      { text: "8", correct: false },
      { text: "9", correct: false },
    ],
  },

  {
    question: "What is the chemical formula for water?",
    answers: [
      { text: "H2O", correct: true },
      { text: "CO2", correct: false },
      { text: "O2", correct: false },
      { text: "NaCl", correct: false },
    ],
  },

  {
    question: "What is the chemical formula for salt?",
    answers: [
      { text: "H2O", correct: false },
      { text: "CO2", correct: false },
      { text: "O2", correct: false },
      { text: "NaCl", correct: true },
    ],
  },

  {
    question: "What is the chemical formula for methane?",
    answers: [
      { text: "CH4", correct: true },
      { text: "C2H6", correct: false },
      { text: "CO2", correct: false },
      { text: "H2O", correct: false },
    ],
  },

  {
    question: "How many continents are there on earth?",
    answers: [
      { text: "5", correct: false },
      { text: "6", correct: false },
      { text: "7", correct: true },
      { text: "8", correct: false },
    ],

  },

];

//QUIZ STATE VARS
let currentQuestionIndex = 0;
let score = 0;
let answerDisabled = false;
 //let maxScore = quizQuestions.length;

totalQuestionsSpan.textContent = quizQuestions.length;  
maxScoreSpan.textContent = quizQuestions.length;

//Add event listeners
startButton.addEventListener("click", startQuiz);
restartButton.addEventListener("click", restartQuiz);

function startQuiz() {
  //reset vars
  currentQuestionIndex = 0;
  scoreSpan.textContent = 0;

  startScreen.classList.remove("active");
  quizScreen.classList.add("active");
  showQuestion();
}

function showQuestion() {
  // reset state
  answerDisabled = false;

  const currentQuestion = quizQuestions[currentQuestionIndex];
  currentQuestionSpan.textContent = currentQuestionIndex + 1;

  const progressPercent = ((currentQuestionIndex + 1) / quizQuestions.length) * 100;
  progressBar.style.width = progressPercent + "%";

  questionText.textContent = currentQuestion.question;
  //todo: explain in a second

  answersContainer.innerHTML = "";

  currentQuestion.answers.forEach(answer => {
    const button = document.createElement("button");
    button.textContent = answer.text;
    button.classList.add("answer-btn");
    //set dataset for correct answer
    if (answer.correct) {
      button.dataset.correct = answer.correct;
    }

    //what is a dataset?its a property of the button element that holds custom data
    button.addEventListener("click", () => selectAnswer(answer));
    answersContainer.appendChild(button);
  });
}

function selectAnswer(answer) {
  //optimization check
  if (answerDisabled) return;

  answerDisabled = true;

 const selectedButton = event.target;
 const isCorrect = selectedButton.dataset.correct === "true";

 if(isCorrect) {
   score++;
   scoreSpan.textContent = score;

 }
//highlight correct and incorrect answers
Array.from(answersContainer.children).forEach(button => {
    if (button.dataset.correct === "true") {
      button.classList.add("correct");
    } else if (button === selectedButton) {
      button.classList.add("incorrect");
    }
});
  

  setTimeout(() => {
    currentQuestionIndex++;
    //check if there are more questions
    if (currentQuestionIndex < quizQuestions.length) {
      showQuestion();
    } else {
      showResults();
    }
  }, 1000);
}

function showResults() {
  quizScreen.classList.remove("active");
  resultScreen.classList.add("active");
  finalScoreSpan.textContent = score;


const percentage = (score / quizQuestions.length) * 100;

if (percentage === 100) {
  // User scored 100%
  resultMessage.textContent = "Perfect! You aced the quiz!";
} else if (percentage >= 80) {
  resultMessage.textContent = "Great job! Keep it up.";
} else if (percentage >= 60) {
  resultMessage.textContent = "Good effort! Keep trying.";
} else if (percentage >= 40) {
  resultMessage.textContent = "Not bad! Try Again to improve.";
} else {
  resultMessage.textContent = "Don't give up! You will improve.";
}
}

function restartQuiz() {
  resultScreen.classList.remove("active");

  startQuiz();
}