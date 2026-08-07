const cards = [
  {
    topic: "어휘",
    question:
      "다음 문장에서 밑줄 친 말의 뜻으로 알맞은 것은?\n'친구의 말에 귀를 기울였다.'",
    questionHtml:
      "다음 문장에서 밑줄 친 말의 뜻으로 알맞은 것은?<br>'친구의 말에 <span class=\"underline-word\">귀를 기울였다</span>.'",
    answer: "정답: 주의 깊게 듣다\n해설: '귀를 기울이다'는 상대의 말을 관심 있게 잘 듣는다는 뜻입니다.",
  },
  {
    topic: "문장 성분",
    question: "문장 '민지가 도서관에서 책을 읽었다.'에서 목적어는 무엇인가요?",
    answer: "정답: 책을\n해설: 목적어는 동작의 대상이 되는 말입니다. 읽은 대상은 '책'입니다.",
  },
  {
    topic: "맞춤법",
    question: "다음 중 맞춤법이 바른 것은?\n1. 안되요  2. 안 돼요  3. 안되요.",
    answer: "정답: 2. 안 돼요\n해설: '돼요'는 '되어요'의 준말이므로 '안 돼요'가 바릅니다.",
  },
  {
    topic: "글의 짜임",
    question: "설명하는 글에서 중심 내용을 뒷받침하기 위해 드는 구체적인 사실이나 이야기를 무엇이라고 하나요?",
    answer: "정답: 근거 또는 예\n해설: 중심 내용을 더 잘 이해하게 하려고 구체적인 근거나 예를 제시합니다.",
  },
  {
    topic: "속담",
    question: "속담 '가는 말이 고와야 오는 말이 곱다'가 뜻하는 바는 무엇인가요?",
    answer: "정답: 내가 먼저 좋게 말해야 상대도 좋게 말한다\n해설: 말과 행동은 서로 영향을 주므로 예의 바르게 표현해야 합니다.",
  },
  {
    topic: "높임 표현",
    question: "다음 문장을 높임 표현으로 바르게 고치세요.\n'할머니가 밥을 먹었다.'",
    answer: "정답: 할머니께서 진지를 드셨다\n해설: 주체를 높일 때 '께서', '진지', '드셨다'와 같은 높임 표현을 씁니다.",
  },
  {
    topic: "토론",
    question: "토론에서 자기 주장을 뒷받침하기 위해 꼭 필요한 것은 무엇인가요?",
    answer: "정답: 타당한 근거\n해설: 주장은 이유와 자료가 있어야 상대를 설득할 수 있습니다.",
  },
  {
    topic: "비유",
    question: "다음 표현에 쓰인 비유법은 무엇인가요?\n'동생의 웃음은 햇살 같다.'",
    answer: "정답: 직유법\n해설: '같다', '처럼', '듯이'를 사용해 직접 빗대어 표현하면 직유법입니다.",
  },
  {
    topic: "읽기",
    question: "글을 읽으며 제목, 그림, 첫 문단을 보고 내용을 미리 짐작하는 활동을 무엇이라고 하나요?",
    answer: "정답: 예측하기\n해설: 읽기 전 단서를 활용해 내용을 예상하면 글을 더 잘 이해할 수 있습니다.",
  },
  {
    topic: "쓰기",
    question: "주장하는 글을 쓸 때 가장 먼저 분명히 정해야 하는 것은 무엇인가요?",
    answer: "정답: 주장\n해설: 주장하는 글은 내가 말하고 싶은 의견이 중심이므로 주장을 먼저 정해야 합니다.",
  },
];

const flashcard = document.querySelector("#flashcard");
const question = document.querySelector("#question");
const answer = document.querySelector("#answer");
const count = document.querySelector("#card-count");
const topic = document.querySelector("#card-topic");
const prev = document.querySelector("#prev");
const next = document.querySelector("#next");
const flip = document.querySelector("#flip");
const questionList = document.querySelector("#question-list");

let currentIndex = 0;
let isFlipped = false;

function renderCard() {
  const card = cards[currentIndex];

  question.innerHTML = card.questionHtml ?? card.question;
  answer.textContent = card.answer;
  count.textContent = `${currentIndex + 1} / ${cards.length}`;
  topic.textContent = card.topic;
  flashcard.classList.toggle("is-flipped", isFlipped);
  flashcard.setAttribute("aria-pressed", String(isFlipped));
  flip.textContent = isFlipped ? "문제 보기" : "정답 보기";

  document.querySelectorAll(".question-list button").forEach((button, index) => {
    button.classList.toggle("is-active", index === currentIndex);
  });
}

function moveCard(direction) {
  currentIndex = (currentIndex + direction + cards.length) % cards.length;
  isFlipped = false;
  renderCard();
}

function toggleCard() {
  isFlipped = !isFlipped;
  renderCard();
}

cards.forEach((card, index) => {
  const button = document.createElement("button");
  button.type = "button";
  button.textContent = `${index + 1}. ${card.topic}`;
  button.addEventListener("click", () => {
    currentIndex = index;
    isFlipped = false;
    renderCard();
    flashcard.focus();
  });
  questionList.append(button);
});

flashcard.addEventListener("click", toggleCard);
flip.addEventListener("click", toggleCard);
prev.addEventListener("click", () => moveCard(-1));
next.addEventListener("click", () => moveCard(1));

document.addEventListener("keydown", (event) => {
  if (event.key === "ArrowLeft") {
    moveCard(-1);
  }

  if (event.key === "ArrowRight") {
    moveCard(1);
  }

  if (event.key === " " || event.key === "Enter") {
    if (document.activeElement === flashcard) {
      event.preventDefault();
      toggleCard();
    }
  }
});

renderCard();
