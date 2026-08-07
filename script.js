const cards = [
  {
    category: "전기와 자기",
    question: "전류의 방향은 어떻게 정할까?",
    answer: "전류의 방향은 전지의 (+)극에서 나와 (-)극으로 들어가는 방향으로 정한다.",
  },
  {
    category: "전기와 자기",
    question: "전압이 하는 일을 한 문장으로 설명하면?",
    answer: "전압은 전류가 흐르도록 전하를 밀어 주는 능력이다.",
  },
  {
    category: "전기와 자기",
    question: "저항이 커지면 같은 전압에서 전류는 어떻게 변할까?",
    answer: "저항이 커지면 전류의 세기는 작아진다.",
  },
  {
    category: "전기와 자기",
    question: "전자석의 세기를 크게 하는 방법은?",
    answer: "코일 감은 수를 늘리거나 전류의 세기를 크게 하면 된다.",
  },
  {
    category: "물질의 특성",
    question: "밀도는 어떤 값일까?",
    answer: "밀도는 물질의 질량을 부피로 나눈 값이며, 물질을 구별하는 특성이다.",
  },
  {
    category: "물질의 특성",
    question: "순물질의 끓는점과 어는점은 어떤 특징이 있을까?",
    answer: "순물질은 일정한 압력에서 끓는점과 어는점이 일정하다.",
  },
  {
    category: "물질의 특성",
    question: "용해도란 무엇일까?",
    answer: "일정한 온도에서 용매 100 g에 최대로 녹을 수 있는 용질의 질량이다.",
  },
  {
    category: "물질의 특성",
    question: "혼합물을 분리할 때 거름을 쓰는 경우는?",
    answer: "액체에 녹지 않는 고체를 분리할 때 거름을 사용한다.",
  },
  {
    category: "동물과 에너지",
    question: "소화의 목적은 무엇일까?",
    answer: "큰 영양소를 세포가 흡수할 수 있는 작은 물질로 분해하는 것이다.",
  },
  {
    category: "동물과 에너지",
    question: "소장에서 주로 일어나는 일은?",
    answer: "소화가 마무리되고 대부분의 영양소가 흡수된다.",
  },
  {
    category: "동물과 에너지",
    question: "폐포가 기체 교환에 유리한 까닭은?",
    answer: "표면적이 넓고 모세 혈관이 둘러싸고 있어 산소와 이산화 탄소가 잘 이동한다.",
  },
  {
    category: "동물과 에너지",
    question: "혈액 속 적혈구의 주요 역할은?",
    answer: "헤모글로빈을 이용해 산소를 운반한다.",
  },
  {
    category: "지구와 별",
    question: "지구 자전 때문에 나타나는 현상은?",
    answer: "낮과 밤이 생기고 별이 하루 동안 동쪽에서 서쪽으로 움직이는 것처럼 보인다.",
  },
  {
    category: "지구와 별",
    question: "계절이 생기는 주된 이유는?",
    answer: "지구의 자전축이 기울어진 채 태양 주위를 공전하기 때문이다.",
  },
  {
    category: "지구와 별",
    question: "별의 밝기를 나타내는 등급에서 숫자가 작을수록?",
    answer: "별은 더 밝게 보인다.",
  },
  {
    category: "지구와 별",
    question: "달의 위상이 변하는 까닭은?",
    answer: "달이 지구 주위를 공전하면서 태양빛을 받는 부분이 달라 보이기 때문이다.",
  },
];

const storageKey = "science-flashcards-mastered";
const elements = {
  categoryFilter: document.querySelector("#categoryFilter"),
  modeSelect: document.querySelector("#modeSelect"),
  shuffleButton: document.querySelector("#shuffleButton"),
  resetButton: document.querySelector("#resetButton"),
  cardMode: document.querySelector("#cardMode"),
  quizMode: document.querySelector("#quizMode"),
  masteredCount: document.querySelector("#masteredCount"),
  cardCategory: document.querySelector("#cardCategory"),
  cardPosition: document.querySelector("#cardPosition"),
  cardLabel: document.querySelector("#cardLabel"),
  cardText: document.querySelector("#cardText"),
  flashcard: document.querySelector("#flashcard"),
  prevButton: document.querySelector("#prevButton"),
  nextButton: document.querySelector("#nextButton"),
  knownButton: document.querySelector("#knownButton"),
  quizCategory: document.querySelector("#quizCategory"),
  quizPosition: document.querySelector("#quizPosition"),
  quizQuestion: document.querySelector("#quizQuestion"),
  quizOptions: document.querySelector("#quizOptions"),
  quizFeedback: document.querySelector("#quizFeedback"),
  nextQuizButton: document.querySelector("#nextQuizButton"),
  progressList: document.querySelector("#progressList"),
};

let activeCards = [...cards];
let cardIndex = 0;
let quizIndex = 0;
let isAnswerVisible = false;
let mastered = new Set(JSON.parse(localStorage.getItem(storageKey) || "[]"));

function cardId(card) {
  return `${card.category}:${card.question}`;
}

function saveProgress() {
  localStorage.setItem(storageKey, JSON.stringify([...mastered]));
}

function populateCategories() {
  const categories = ["전체", ...new Set(cards.map((card) => card.category))];
  elements.categoryFilter.innerHTML = categories
    .map((category) => `<option value="${category}">${category}</option>`)
    .join("");
}

function applyFilter() {
  const selected = elements.categoryFilter.value;
  activeCards = selected === "전체" ? [...cards] : cards.filter((card) => card.category === selected);
  cardIndex = 0;
  quizIndex = 0;
  isAnswerVisible = false;
  render();
}

function render() {
  renderMode();
  renderCard();
  renderQuiz();
  renderProgress();
}

function renderMode() {
  const isQuiz = elements.modeSelect.value === "quiz";
  elements.cardMode.classList.toggle("hidden", isQuiz);
  elements.quizMode.classList.toggle("hidden", !isQuiz);
}

function renderCard() {
  const card = activeCards[cardIndex];
  elements.cardCategory.textContent = card.category;
  elements.cardPosition.textContent = `${cardIndex + 1} / ${activeCards.length}`;
  elements.cardLabel.textContent = isAnswerVisible ? "정답" : "질문";
  elements.cardText.textContent = isAnswerVisible ? card.answer : card.question;
  elements.knownButton.textContent = mastered.has(cardId(card)) ? "외움 취소" : "외웠어요";
}

function buildQuizOptions(card) {
  const wrongAnswers = cards
    .filter((candidate) => candidate.answer !== card.answer)
    .sort(() => Math.random() - 0.5)
    .slice(0, 3)
    .map((candidate) => candidate.answer);

  return [...wrongAnswers, card.answer].sort(() => Math.random() - 0.5);
}

function renderQuiz() {
  const card = activeCards[quizIndex];
  const options = buildQuizOptions(card);
  elements.quizCategory.textContent = card.category;
  elements.quizPosition.textContent = `${quizIndex + 1} / ${activeCards.length}`;
  elements.quizQuestion.textContent = card.question;
  elements.quizFeedback.textContent = "";
  elements.quizOptions.innerHTML = "";

  options.forEach((option) => {
    const button = document.createElement("button");
    button.type = "button";
    button.textContent = option;
    button.addEventListener("click", () => checkAnswer(button, option, card.answer));
    elements.quizOptions.append(button);
  });
}

function checkAnswer(selectedButton, selectedAnswer, correctAnswer) {
  const buttons = [...elements.quizOptions.querySelectorAll("button")];
  buttons.forEach((button) => {
    button.disabled = true;
    if (button.textContent === correctAnswer) {
      button.classList.add("correct");
    }
  });

  if (selectedAnswer === correctAnswer) {
    elements.quizFeedback.textContent = "정답입니다! 핵심 개념을 잘 기억했어요.";
  } else {
    selectedButton.classList.add("incorrect");
    elements.quizFeedback.textContent = "아쉬워요. 초록색 정답을 다시 읽어 보세요.";
  }
}

function renderProgress() {
  elements.masteredCount.textContent = mastered.size;
  elements.progressList.innerHTML = "";

  [...new Set(cards.map((card) => card.category))].forEach((category) => {
    const categoryCards = cards.filter((card) => card.category === category);
    const knownCount = categoryCards.filter((card) => mastered.has(cardId(card))).length;
    const percent = Math.round((knownCount / categoryCards.length) * 100);

    const item = document.createElement("div");
    item.className = "progress-item";
    item.innerHTML = `
      <div class="progress-title">
        <span>${category}</span>
        <span>${knownCount}/${categoryCards.length}</span>
      </div>
      <div class="progress-track" aria-label="${category} 진도 ${percent}%">
        <div class="progress-bar" style="width: ${percent}%"></div>
      </div>
    `;
    elements.progressList.append(item);
  });
}

function moveCard(step) {
  cardIndex = (cardIndex + step + activeCards.length) % activeCards.length;
  isAnswerVisible = false;
  renderCard();
}

function shuffleActiveCards() {
  activeCards = [...activeCards].sort(() => Math.random() - 0.5);
  cardIndex = 0;
  quizIndex = 0;
  isAnswerVisible = false;
  render();
}

elements.categoryFilter.addEventListener("change", applyFilter);
elements.modeSelect.addEventListener("change", render);
elements.shuffleButton.addEventListener("click", shuffleActiveCards);
elements.resetButton.addEventListener("click", () => {
  mastered = new Set();
  saveProgress();
  render();
});
elements.flashcard.addEventListener("click", () => {
  isAnswerVisible = !isAnswerVisible;
  renderCard();
});
elements.prevButton.addEventListener("click", () => moveCard(-1));
elements.nextButton.addEventListener("click", () => moveCard(1));
elements.knownButton.addEventListener("click", () => {
  const id = cardId(activeCards[cardIndex]);
  if (mastered.has(id)) {
    mastered.delete(id);
  } else {
    mastered.add(id);
  }
  saveProgress();
  render();
});
elements.nextQuizButton.addEventListener("click", () => {
  quizIndex = (quizIndex + 1) % activeCards.length;
  renderQuiz();
});

populateCategories();
applyFilter();
