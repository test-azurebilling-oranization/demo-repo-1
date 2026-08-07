const rowInput = document.querySelector("#row-count");
const columnInput = document.querySelector("#column-count");
const namesInput = document.querySelector("#student-names");
const assignButton = document.querySelector("#assign-button");
const sampleButton = document.querySelector("#sample-button");
const clearButton = document.querySelector("#clear-button");
const printButton = document.querySelector("#print-button");
const message = document.querySelector("#message");
const seatMap = document.querySelector("#seat-map");

const sampleNames = [
  "김민준",
  "이서연",
  "박지호",
  "최하은",
  "정도윤",
  "강지아",
  "윤서준",
  "장하린",
  "임시우",
  "한예준",
  "오유나",
  "신주원",
  "문서아",
  "조현우",
  "백지유",
  "서민서",
  "권도현",
  "황아윤",
  "남지훈",
  "유가은",
  "송태양",
  "홍나윤",
  "안준서",
  "전하늘",
  "배수빈",
  "노은우",
  "고다인",
  "양시온",
  "차예린",
  "구지호",
];

function parseNames(value) {
  return value
    .split(/\n|,/)
    .map((name) => name.trim())
    .filter(Boolean);
}

function shuffle(items) {
  const shuffled = [...items];

  for (let index = shuffled.length - 1; index > 0; index -= 1) {
    const randomIndex = Math.floor(Math.random() * (index + 1));
    [shuffled[index], shuffled[randomIndex]] = [shuffled[randomIndex], shuffled[index]];
  }

  return shuffled;
}

function setMessage(text, type = "info") {
  message.textContent = text;
  message.classList.toggle("warning", type === "warning");
}

function renderSeats(rows, columns, students) {
  const seatCount = rows * columns;
  const assignedStudents = shuffle(students).slice(0, seatCount);

  seatMap.classList.remove("empty");
  seatMap.textContent = "";
  seatMap.style.gridTemplateColumns = `repeat(${columns}, minmax(6.5rem, 1fr))`;

  for (let index = 0; index < seatCount; index += 1) {
    const seat = document.createElement("div");
    seat.className = "seat";
    seat.textContent = assignedStudents[index] ?? "빈 자리";

    if (!assignedStudents[index]) {
      seat.classList.add("empty-seat");
    }

    seatMap.append(seat);
  }
}

function assignSeats() {
  const rows = Number(rowInput.value);
  const columns = Number(columnInput.value);
  const students = parseNames(namesInput.value);
  const seatCount = rows * columns;

  if (!Number.isInteger(rows) || !Number.isInteger(columns) || rows < 1 || columns < 1) {
    setMessage("줄 수와 칸 수는 1 이상으로 입력해주세요.", "warning");
    return;
  }

  if (students.length === 0) {
    setMessage("학생 이름을 먼저 입력해주세요.", "warning");
    return;
  }

  renderSeats(rows, columns, students);

  if (students.length > seatCount) {
    setMessage(
      `자리 ${seatCount}개에 학생 ${students.length}명입니다. ${students.length - seatCount}명은 배정되지 않았어요.`,
      "warning",
    );
    return;
  }

  const emptyCount = seatCount - students.length;
  setMessage(
    emptyCount > 0
      ? `학생 ${students.length}명을 배정했고 빈 자리 ${emptyCount}개가 남았어요.`
      : `학생 ${students.length}명을 모두 배정했어요.`,
  );
}

sampleButton.addEventListener("click", () => {
  namesInput.value = sampleNames.join("\n");
  setMessage("예시 이름을 넣었어요. 필요하면 수정한 뒤 자리 배정을 눌러주세요.");
});

clearButton.addEventListener("click", () => {
  namesInput.value = "";
  rowInput.value = "5";
  columnInput.value = "6";
  seatMap.className = "seat-map empty";
  seatMap.removeAttribute("style");
  seatMap.textContent = "학생 이름과 줄/칸 수를 입력한 뒤 자리 배정을 눌러주세요.";
  setMessage("");
});

assignButton.addEventListener("click", assignSeats);
printButton.addEventListener("click", () => window.print());
