const quizData = [
  {
    question: "What does HTML stand for?",
    options: ["Hyper Trainer Marking Language", "HyperText Markup Language", "Hyper Text Marketing Language", "None of these"],
    answer: 1
  },
  {
    question: "Which CSS property controls text size?",
    options: ["text-style", "font-size", "text-size", "font-style"],
    answer: 1
  },
  {
    question: "Which is NOT a JavaScript data type?",
    options: ["Undefined", "Number", "Float", "Boolean"],
    answer: 2
  },
  {
    question: "Inside which HTML tag do we put JavaScript?",
    options: ["<js>", "<javascript>", "<script>", "<scripting>"],
    answer: 2
  },
  {
    question: "Which CSS layout is best for 2D grids?",
    options: ["Flexbox", "CSS Grid", "Float", "Position"],
    answer: 1
  }
];

let currentQuestion = 0;
let score = 0;
let selectedOption = null;

const questionText = document.getElementById('questionText');
const optionsContainer = document.getElementById('optionsContainer');
const questionNumber = document.getElementById('questionNumber');
const totalQuestions = document.getElementById('totalQuestions');
const nextBtn = document.getElementById('nextBtn');
const quizBox = document.getElementById('quizBox');
const resultBox = document.getElementById('resultBox');
const scoreText = document.getElementById('scoreText');
const restartBtn = document.getElementById('restartBtn');

totalQuestions.textContent = quizData.length;

function loadQuestion() {
  selectedOption = null;
  const q = quizData[currentQuestion];
  questionNumber.textContent = currentQuestion + 1;
  questionText.textContent = q.question;
  optionsContainer.innerHTML = '';

  q.options.forEach((option, index) => {
    const btn = document.createElement('button');
    btn.textContent = option;
    btn.className = 'option-btn';
    btn.addEventListener('click', () => selectOption(btn, index));
    optionsContainer.appendChild(btn);
  });
}

function selectOption(btn, index) {
  document.querySelectorAll('.option-btn').forEach(b => b.classList.remove('selected'));
  btn.classList.add('selected');
  selectedOption = index;
}

nextBtn.addEventListener('click', () => {
  if (selectedOption === null) {
    alert('Please select an answer!');
    return;
  }

  // Show correct/wrong colors
  const buttons = document.querySelectorAll('.option-btn');
  const correctIndex = quizData[currentQuestion].answer;

  buttons.forEach((btn, index) => {
    btn.disabled = true;
    if (index === correctIndex) {
      btn.classList.add('correct');
    } else if (index === selectedOption) {
      btn.classList.add('wrong');
    }
  });

  if (selectedOption === correctIndex) {
    score++;
  }

  setTimeout(() => {
    currentQuestion++;
    if (currentQuestion < quizData.length) {
      loadQuestion();
    } else {
      showResult();
    }
  }, 800);
});

function showResult() {
  quizBox.classList.add('hidden');
  resultBox.classList.remove('hidden');
  scoreText.textContent = `You scored ${score} out of ${quizData.length}`;
}

restartBtn.addEventListener('click', () => {
  currentQuestion = 0;
  score = 0;
  resultBox.classList.add('hidden');
  quizBox.classList.remove('hidden');
  loadQuestion();
});

loadQuestion();