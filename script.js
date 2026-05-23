// Prize Amounts for each level (₦)
const PRIZE_LADDER = [
  100000,
  200000,
  300000,
  500000,
  800000,
  1500000,
  3000000,
  6000000,
  12000000,
  25000000,
  50000000,
  100000000,
  250000000,
  500000000,
  1000000000,
  1500000000,
  2000000000,
  3000000000,
  5000000000,
  10000000000, // 10 Billion - Final Prize
];

const SAFE_LEVELS = [5, 10, 15, 20]; // Milestone questions (can't lose below these)

// DOM Elements
const startScreen = document.getElementById("start-screen");
const quizScreen = document.getElementById("quiz-screen");
const resultScreen = document.getElementById("result-screen");
const startButton = document.getElementById("start-btn");
const questionText = document.getElementById("question-text");
const answersContainer = document.getElementById("answers-container");
const currentQuestionSpan = document.getElementById("current-question");
const totalQuestionsSpan = document.getElementById("total-questions");
const resultMessage = document.getElementById("result-message");
const restartButton = document.getElementById("restart-btn");
const goback = document.getElementById("goback");
const prizeList = document.getElementById("prize-list");
const currentPrizeSpan = document.getElementById("current-prize");
const finalPrizeSpan = document.getElementById("final-prize");
const safeLevel = document.getElementById("safe-level");

// Lifeline buttons
const fiftyFiftyBtn = document.getElementById("fifty-fifty");
const askAudienceBtn = document.getElementById("ask-audience");
const phoneFriendBtn = document.getElementById("phone-friend");

const quizQuestions = [
  {
    question: "What is the capital of France?",
    answers: [
      { text: "London", correct: false },
      { text: "Berlin", correct: false },
      { text: "Paris", correct: true },
      { text: "Madrid", correct: false },
    ],
    difficulty: "easy",
    hint: "It's known as the City of Light.",
  },
  {
    question: "Which planet is known as the Red Planet?",
    answers: [
      { text: "Venus", correct: false },
      { text: "Mars", correct: true },
      { text: "Jupiter", correct: false },
      { text: "Saturn", correct: false },
    ],
    difficulty: "easy",
    hint: "Named after the Roman god of war.",
  },
  {
    question: "What is the largest ocean on Earth?",
    answers: [
      { text: "Atlantic Ocean", correct: false },
      { text: "Indian Ocean", correct: false },
      { text: "Arctic Ocean", correct: false },
      { text: "Pacific Ocean", correct: true },
    ],
    difficulty: "easy",
    hint: "It covers more area than all land combined.",
  },
  {
    question: "Which of these is NOT a programming language?",
    answers: [
      { text: "Java", correct: false },
      { text: "Python", correct: false },
      { text: "Banana", correct: true },
      { text: "JavaScript", correct: false },
    ],
    difficulty: "medium",
    hint: "One of these is a fruit, not code!",
  },
  {
    question: "What is the chemical symbol for gold?",
    answers: [
      { text: "Go", correct: false },
      { text: "Gd", correct: false },
      { text: "Au", correct: true },
      { text: "Ag", correct: false },
    ],
    difficulty: "medium",
    hint: "From the Latin name 'Aurum'.",
  },
  {
    question: "What is the smallest prime number?",
    answers: [
      { text: "0", correct: false },
      { text: "1", correct: false },
      { text: "2", correct: true },
      { text: "3", correct: false },
    ],
    difficulty: "medium",
    hint: "It's the only even prime number.",
  },
  {
    question: "How many continents are there?",
    answers: [
      { text: "5", correct: false },
      { text: "6", correct: false },
      { text: "7", correct: true },
      { text: "8", correct: false },
    ],
    difficulty: "easy",
    hint: "Including Australia, Antarctica, Asia, etc.",
  },
  {
    question: "What year did the Titanic sink?",
    answers: [
      { text: "1912", correct: true },
      { text: "1915", correct: false },
      { text: "1905", correct: false },
      { text: "1920", correct: false },
    ],
    difficulty: "medium",
    hint: "Early 20th century maritime disaster.",
  },
  {
    question: "Which element has the atomic number 1?",
    answers: [
      { text: "Helium", correct: false },
      { text: "Hydrogen", correct: true },
      { text: "Lithium", correct: false },
      { text: "Carbon", correct: false },
    ],
    difficulty: "medium",
    hint: "The lightest and most abundant element.",
  },
  {
    question: "What is the speed of light?",
    answers: [
      { text: "300,000 km/s", correct: true },
      { text: "150,000 km/s", correct: false },
      { text: "450,000 km/s", correct: false },
      { text: "200,000 km/s", correct: false },
    ],
    difficulty: "hard",
    hint: "Approximately 3 × 10⁸ meters per second.",
  },
  {
    question: "Which country is home to the Great Wall?",
    answers: [
      { text: "India", correct: false },
      { text: "Japan", correct: false },
      { text: "China", correct: true },
      { text: "Korea", correct: false },
    ],
    difficulty: "easy",
    hint: "One of the Seven Wonders of the World.",
  },
  {
    question: "What is the largest mammal in the world?",
    answers: [
      { text: "African Elephant", correct: false },
      { text: "Blue Whale", correct: true },
      { text: "Giraffe", correct: false },
      { text: "Hippopotamus", correct: false },
    ],
    difficulty: "easy",
    hint: "Lives in the ocean.",
  },
  {
    question: "How many strings does a violin have?",
    answers: [
      { text: "4", correct: true },
      { text: "6", correct: false },
      { text: "8", correct: false },
      { text: "5", correct: false },
    ],
    difficulty: "medium",
    hint: "A standard orchestra instrument.",
  },
  {
    question: "What is the boiling point of water in Celsius?",
    answers: [
      { text: "90°C", correct: false },
      { text: "100°C", correct: true },
      { text: "110°C", correct: false },
      { text: "95°C", correct: false },
    ],
    difficulty: "easy",
    hint: "A fundamental constant in physics.",
  },
  {
    question: "Who painted the Mona Lisa?",
    answers: [
      { text: "Michelangelo", correct: false },
      { text: "Vincent van Gogh", correct: false },
      { text: "Leonardo da Vinci", correct: true },
      { text: "Raphael", correct: false },
    ],
    difficulty: "medium",
    hint: "Renaissance master also known for The Last Supper.",
  },
  {
    question: "What is the capital of Japan?",
    answers: [
      { text: "Kyoto", correct: false },
      { text: "Tokyo", correct: true },
      { text: "Osaka", correct: false },
      { text: "Yokohama", correct: false },
    ],
    difficulty: "easy",
    hint: "Known as Edo in ancient times.",
  },
  {
    question: "How many sides does a hexagon have?",
    answers: [
      { text: "5", correct: false },
      { text: "6", correct: true },
      { text: "7", correct: false },
      { text: "8", correct: false },
    ],
    difficulty: "easy",
    hint: "Honeycomb cells are shaped like this.",
  },
  {
    question: "What is the most spoken language in the world?",
    answers: [
      { text: "Spanish", correct: false },
      { text: "English", correct: false },
      { text: "Mandarin Chinese", correct: true },
      { text: "Hindi", correct: false },
    ],
    difficulty: "medium",
    hint: "Spoken in China by over a billion people.",
  },
  {
    question: "Which planet is closest to the Sun?",
    answers: [
      { text: "Venus", correct: false },
      { text: "Mercury", correct: true },
      { text: "Earth", correct: false },
      { text: "Mars", correct: false },
    ],
    difficulty: "easy",
    hint: "Named after the Roman messenger god.",
  },
 ];

// QUIZ STATE VARS
let currentQuestionIndex = 0;
let currentWinnings = 0;
let answersDisabled = false;
let shuffledQuestions = [];
let usedLifelines = {
  fiftyFifty: false,
  askAudience: false,
  phoneAFriend: false,
};
let hiddenAnswers = [];

// Function to shuffle array using Fisher-Yates algorithm
function shuffleArray(array) {
  const shuffled = [...array];
  for (let i = shuffled.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [shuffled[i], shuffled[j]] = [shuffled[j], shuffled[i]];
  }
  return shuffled;
}

// Initialize total questions
totalQuestionsSpan.textContent = quizQuestions.length;

// Event listeners
startButton.addEventListener("click", startQuiz);
goback.addEventListener("click", goBackToStart);
restartButton.addEventListener("click", restartQuiz);
fiftyFiftyBtn.addEventListener("click", useFiftyFifty);
askAudienceBtn.addEventListener("click", useAskAudience);
phoneFriendBtn.addEventListener("click", usePhoneAFriend);

function startQuiz() {
  // Reset variables
  currentQuestionIndex = 0;
  currentWinnings = 0;
  answersDisabled = false;
  usedLifelines = {
    fiftyFifty: false,
    askAudience: false,
    phoneAFriend: false,
  };
  shuffledQuestions = shuffleArray(quizQuestions);

  // Reset lifeline buttons
  updateLifelineButtons();

  // Display prize ladder
  displayPrizeLadder();

  startScreen.classList.remove("active");
  quizScreen.classList.add("active");

  showQuestion();
}

function displayPrizeLadder() {
  prizeList.innerHTML = "";
  PRIZE_LADDER.forEach((prize, index) => {
    const prizeItem = document.createElement("div");
    prizeItem.className = "prize-item";
    prizeItem.textContent = `Q${index + 1}: ₦${(prize / 1000000000).toFixed(1)}B`;
    prizeList.appendChild(prizeItem);
  });
}

function updatePrizeLadder() {
  const prizeItems = document.querySelectorAll(".prize-item");
  prizeItems.forEach((item, index) => {
    item.classList.remove("active", "won");
    if (index === currentQuestionIndex) {
      item.classList.add("active");
    } else if (index < currentQuestionIndex) {
      item.classList.add("won");
    }
  });
}

function updateCurrentPrizeDisplay() {
  const prize = PRIZE_LADDER[currentQuestionIndex];
  currentPrizeSpan.textContent = `₦${(prize / 1000000000).toFixed(1)}B`;
  updateSafeLevelDisplay();
}

function updateSafeLevelDisplay() {
  let nextSafeLevel = null;
  for (let level of SAFE_LEVELS) {
    if (currentQuestionIndex < level) {
      nextSafeLevel = level;
      break;
    }
  }

  if (nextSafeLevel) {
    safeLevel.textContent = `Safe Zone at Q${nextSafeLevel}: ₦${(PRIZE_LADDER[nextSafeLevel - 1] / 1000000000).toFixed(1)}B`;
  } else {
    safeLevel.textContent = "You're at the final question!";
  }
}

function showQuestion() {
  // Reset state
  answersDisabled = false;
  hiddenAnswers = [];

  const currentQuestion = shuffledQuestions[currentQuestionIndex];

  currentQuestionSpan.textContent = currentQuestionIndex + 1;
  questionText.textContent = currentQuestion.question;
  updateCurrentPrizeDisplay();
  updatePrizeLadder();

  answersContainer.innerHTML = "";

  currentQuestion.answers.forEach((answer, index) => {
    const button = document.createElement("button");
    button.className = "answer-btn";
    button.textContent = answer.text;
    button.dataset.correct = answer.correct;
    button.dataset.index = index;

    button.addEventListener("click", selectAnswer);
    answersContainer.appendChild(button);
  });
}

function selectAnswer(event) {
  if (answersDisabled) return;

  answersDisabled = true;
  const selectedButton = event.target;
  const isCorrect = selectedButton.dataset.correct === "true";

  // Disable all answer buttons
  Array.from(answersContainer.children).forEach((button) => {
    if (button.classList.contains("audience-poll")) return;
    button.disabled = true;
  });

  // Show correct/incorrect answers
  Array.from(answersContainer.children).forEach((button) => {
    if (button.classList.contains("audience-poll")) return;
    if (button.dataset.correct === "true") {
      button.classList.add("correct");
    } else if (button === selectedButton) {
      button.classList.add("incorrect");
    }
  });

  setTimeout(() => {
    if (isCorrect) {
      currentQuestionIndex++;
      currentWinnings = PRIZE_LADDER[currentQuestionIndex - 1];

      if (currentQuestionIndex >= quizQuestions.length) {
        showResults();
      } else {
        showQuestion();
      }
    } else {
      // Player got it wrong - determine how much they keep
      let finalPrize = 0;
      for (let i = SAFE_LEVELS.length - 1; i >= 0; i--) {
        if (currentQuestionIndex >= SAFE_LEVELS[i]) {
          finalPrize = PRIZE_LADDER[SAFE_LEVELS[i] - 1];
          break;
        }
      }
      currentWinnings = finalPrize;
      showResults();
    }
  }, 2000);
}

function useFiftyFifty() {
  if (usedLifelines.fiftyFifty) {
    alert("You've already used 50/50!");
    return;
  }

  if (answersDisabled) return;

  usedLifelines.fiftyFifty = true;
  fiftyFiftyBtn.disabled = true;

  const buttons = Array.from(answersContainer.children).filter((btn) => !btn.classList.contains("audience-poll"));
  const correctButton = buttons.find((btn) => btn.dataset.correct === "true");
  const incorrectButtons = buttons.filter((btn) => btn.dataset.correct === "false");

  // Hide 2 incorrect answers
  const toHide = incorrectButtons.slice(0, 2);
  toHide.forEach((btn) => {
    btn.classList.add("disabled");
    btn.disabled = true;
  });
}

function useAskAudience() {
  if (usedLifelines.askAudience) {
    alert("You've already used Ask the Audience!");
    return;
  }

  if (answersDisabled) return;

  usedLifelines.askAudience = true;
  askAudienceBtn.disabled = true;

  const buttons = Array.from(answersContainer.children).filter((btn) => !btn.classList.contains("audience-poll"));
  const correctButton = buttons.find((btn) => btn.dataset.correct === "true");

  // Generate weighted random votes (correct gets most votes)
  const votes = [];
  buttons.forEach((btn) => {
    if (btn.dataset.correct === "true") {
      votes.push(Math.floor(Math.random() * 30) + 50); // 50-80%
    } else {
      votes.push(Math.floor(Math.random() * 15) + 5); // 5-20%
    }
  });

  const totalVotes = votes.reduce((a, b) => a + b, 0);
  const percentages = votes.map((v) => ((v / totalVotes) * 100).toFixed(0));

  // Show audience poll
  const poll = document.createElement("div");
  poll.className = "audience-poll active";

  buttons.forEach((btn, index) => {
    const pollItem = document.createElement("div");
    pollItem.className = "poll-item";

    const label = document.createElement("span");
    label.textContent = btn.textContent.charAt(0);
    label.style.minWidth = "30px";
    label.style.textAlign = "center";

    const bar = document.createElement("div");
    bar.className = "poll-bar";
    const fill = document.createElement("div");
    fill.className = "poll-fill";
    fill.style.width = percentages[index] + "%";
    bar.appendChild(fill);

    const percent = document.createElement("span");
    percent.className = "poll-percent";
    percent.textContent = percentages[index] + "%";

    pollItem.appendChild(label);
    pollItem.appendChild(bar);
    pollItem.appendChild(percent);
    poll.appendChild(pollItem);
  });

  answersContainer.appendChild(poll);

  setTimeout(() => {
    poll.style.opacity = "0.5";
  }, 3000);
}

function usePhoneAFriend() {
  if (usedLifelines.phoneAFriend) {
    alert("You've already used Phone a Friend!");
    return;
  }

  if (answersDisabled) return;

  usedLifelines.phoneAFriend = true;
  phoneFriendBtn.disabled = true;

  const currentQuestion = shuffledQuestions[currentQuestionIndex];
  const hint = currentQuestion.hint;

  alert(`📞 Your friend says:\n\n"${hint}"`);
}

function updateLifelineButtons() {
  fiftyFiftyBtn.disabled = usedLifelines.fiftyFifty;
  askAudienceBtn.disabled = usedLifelines.askAudience;
  phoneFriendBtn.disabled = usedLifelines.phoneAFriend;
}

function showResults() {
  quizScreen.classList.remove("active");
  resultScreen.classList.add("active");

  finalPrizeSpan.textContent = currentWinnings.toLocaleString();

  const questionsAnsweredCorrectly = currentQuestionIndex;

  if (questionsAnsweredCorrectly === quizQuestions.length) {
    resultMessage.textContent = "🎉 CONGRATULATIONS! You're a MILLIONAIRE! 🎉";
  } else if (questionsAnsweredCorrectly >= 15) {
    resultMessage.textContent = "Excellent! You made it far!";
  } else if (questionsAnsweredCorrectly >= 10) {
    resultMessage.textContent = "Great effort! You did well!";
  } else if (questionsAnsweredCorrectly >= 5) {
    resultMessage.textContent = "Good start! Practice more!";
  } else {
    resultMessage.textContent = "Better luck next time!";
  }
}

function restartQuiz() {
  resultScreen.classList.remove("active");

  startQuiz();
}

function goBackToStart() {
  quizScreen.classList.remove("active");
  startScreen.classList.add("active");
}