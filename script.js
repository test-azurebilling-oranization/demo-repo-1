const questions = [
  {
    id: "Q01",
    question: "물의 세 가지 상태가 아닌 것은 무엇입니까?",
    choices: ["얼음", "물", "수증기", "연기"],
    answer: 4,
    explanation:
      "물의 세 가지 상태는 고체인 얼음, 액체인 물, 기체인 수증기입니다.",
  },
  {
    id: "Q02",
    question:
      "액체인 물이 표면에서 기체인 수증기로 변하는 현상을 무엇이라고 합니까?",
    choices: ["응결", "증발", "끓음", "어는 것"],
    answer: 2,
    explanation:
      "증발은 액체인 물이 표면에서 기체인 수증기로 변하는 현상입니다.",
  },
  {
    id: "Q03",
    question: "다음 중 증발의 예는 무엇입니까?",
    choices: ["얼음이 녹는다.", "물이 끓는다.", "빨래가 마른다.", "이슬이 맺힌다."],
    answer: 3,
    explanation:
      "빨래가 마르는 것은 물이 수증기로 변하여 공기 중으로 퍼지는 증발 현상입니다.",
  },
  {
    id: "Q04",
    question: "다음 중 응결 현상에 해당하는 것은 무엇입니까?",
    choices: [
      "얼음이 녹음",
      "물이 얼음이 됨",
      "물병 겉면에 물방울이 생김",
      "물이 끓어 수증기가 됨",
    ],
    answer: 3,
    explanation:
      "공기 중 수증기가 차가운 물병 표면에 닿아 액체인 물방울로 변하는 현상은 응결입니다.",
  },
  {
    id: "Q05",
    question: "기체인 수증기가 액체인 물로 변하는 현상은 무엇입니까?",
    choices: ["증발", "끓음", "응결", "어는 것"],
    answer: 3,
    explanation: "응결은 기체인 수증기가 액체인 물로 변하는 상태 변화입니다.",
  },
  {
    id: "Q06",
    question: "증발과 끓음의 공통점은 무엇입니까?",
    choices: [
      "고체가 액체로 변한다.",
      "액체가 기체로 변한다.",
      "기체가 액체로 변한다.",
      "액체가 고체로 변한다.",
    ],
    answer: 2,
    explanation:
      "증발과 끓음은 모두 액체인 물이 기체인 수증기로 변하는 현상입니다.",
  },
  {
    id: "Q07",
    question: "증발과 끓음의 차이로 알맞은 것은 무엇입니까?",
    choices: [
      "증발은 물속에서만 일어난다.",
      "끓음은 물 표면에서만 일어난다.",
      "증발은 물 표면에서만 일어난다.",
      "두 현상은 완전히 같다.",
    ],
    answer: 3,
    explanation:
      "증발은 물 표면에서만 일어나고, 끓음은 물 표면과 물속 모두에서 일어납니다.",
  },
  {
    id: "Q08",
    question: "다음 중 물이 끓을 때 나타나는 특징은 무엇입니까?",
    choices: ["물방울이 맺힌다.", "얼음이 생긴다.", "기포가 생긴다.", "색깔이 변한다."],
    answer: 3,
    explanation: "물이 끓을 때에는 물속에서도 수증기로 변하면서 기포가 생깁니다.",
  },
  {
    id: "Q09",
    question: "물의 상태 변화가 바르게 연결된 것은 무엇입니까?",
    choices: [
      "얼음 → 물: 응결",
      "물 → 수증기: 증발",
      "수증기 → 물: 증발",
      "물 → 얼음: 끓음",
    ],
    answer: 2,
    explanation: "물이 수증기로 변하는 상태 변화는 증발입니다.",
  },
  {
    id: "Q10",
    question: "다음 중 공기 중 수증기가 응결하여 생기는 것은 무엇입니까?",
    choices: ["물웅덩이", "바닷물", "아침 이슬", "얼음 조각"],
    answer: 3,
    explanation:
      "아침 이슬은 공기 중의 수증기가 차가운 풀잎 등에 닿아 액체인 물방울로 변한 것입니다.",
  },
];

const questionCount = document.querySelector("#question-count");
const questionId = document.querySelector("#question-id");
const progressBar = document.querySelector("#progress-bar");
const questionText = document.querySelector("#question");
const choices = document.querySelector("#choices");
const feedback = document.querySelector("#feedback");
const prev = document.querySelector("#prev");
const next = document.querySelector("#next");
const showAnswer = document.querySelector("#show-answer");
const score = document.querySelector("#score");
const reset = document.querySelector("#reset");
const questionList = document.querySelector("#question-list");

let currentIndex = 0;
const selectedAnswers = Array(questions.length).fill(null);
const revealedAnswers = Array(questions.length).fill(false);

function renderQuestion() {
  const item = questions[currentIndex];
  const selectedAnswer = selectedAnswers[currentIndex];
  const isRevealed = revealedAnswers[currentIndex];

  questionCount.textContent = `${currentIndex + 1} / ${questions.length}`;
  questionId.textContent = item.id;
  progressBar.style.width = `${((currentIndex + 1) / questions.length) * 100}%`;
  questionText.textContent = item.question;
  choices.replaceChildren();

  item.choices.forEach((choice, index) => {
    const choiceNumber = index + 1;
    const button = document.createElement("button");
    const number = document.createElement("span");
    const text = document.createElement("span");

    button.type = "button";
    button.className = "choice";
    number.className = "choice-number";
    number.textContent = choiceNumber;
    text.textContent = choice;

    if (selectedAnswer === choiceNumber) {
      button.classList.add("is-selected");
    }

    if (isRevealed && choiceNumber === item.answer) {
      button.classList.add("is-correct");
    }

    if (isRevealed && selectedAnswer === choiceNumber && choiceNumber !== item.answer) {
      button.classList.add("is-wrong");
    }

    button.append(number, text);
    button.addEventListener("click", () => selectAnswer(choiceNumber));
    choices.append(button);
  });

  renderFeedback(item, selectedAnswer, isRevealed);
  renderQuestionList();
  updateScore();
}

function renderFeedback(item, selectedAnswer, isRevealed) {
  feedback.className = "feedback";
  feedback.replaceChildren();

  if (!isRevealed) {
    return;
  }

  const result = document.createElement("strong");
  const explanation = document.createElement("span");
  const isCorrect = selectedAnswer === item.answer;

  feedback.classList.add("is-visible", isCorrect ? "is-correct" : "is-wrong");
  result.textContent = isCorrect
    ? "정답입니다!"
    : `정답은 ${item.answer}번입니다.`;
  explanation.textContent = item.explanation;
  feedback.append(result, explanation);
}

function renderQuestionList() {
  questionList.querySelectorAll("button").forEach((button, index) => {
    const selectedAnswer = selectedAnswers[index];
    const item = questions[index];

    button.className = "";
    button.classList.toggle("is-active", index === currentIndex);

    if (revealedAnswers[index] && selectedAnswer === item.answer) {
      button.classList.add("is-correct");
    }

    if (revealedAnswers[index] && selectedAnswer !== item.answer) {
      button.classList.add("is-wrong");
    }
  });
}

function updateScore() {
  const correctCount = questions.filter(
    (item, index) => revealedAnswers[index] && selectedAnswers[index] === item.answer,
  ).length;

  score.textContent = correctCount;
}

function selectAnswer(choiceNumber) {
  selectedAnswers[currentIndex] = choiceNumber;
  revealedAnswers[currentIndex] = true;
  renderQuestion();
}

function moveQuestion(direction) {
  currentIndex = (currentIndex + direction + questions.length) % questions.length;
  renderQuestion();
}

function revealAnswer() {
  revealedAnswers[currentIndex] = true;
  renderQuestion();
}

function resetQuiz() {
  selectedAnswers.fill(null);
  revealedAnswers.fill(false);
  currentIndex = 0;
  renderQuestion();
}

questions.forEach((item, index) => {
  const button = document.createElement("button");
  button.type = "button";
  button.textContent = index + 1;
  button.setAttribute("aria-label", `${item.id} 문항으로 이동`);
  button.addEventListener("click", () => {
    currentIndex = index;
    renderQuestion();
    questionText.scrollIntoView({ behavior: "smooth", block: "center" });
  });
  questionList.append(button);
});

prev.addEventListener("click", () => moveQuestion(-1));
next.addEventListener("click", () => moveQuestion(1));
showAnswer.addEventListener("click", revealAnswer);
reset.addEventListener("click", resetQuiz);

document.addEventListener("keydown", (event) => {
  if (event.key === "ArrowLeft") {
    moveQuestion(-1);
  }

  if (event.key === "ArrowRight") {
    moveQuestion(1);
  }
});

renderQuestion();
