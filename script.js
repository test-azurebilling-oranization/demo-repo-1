const timeDisplay = document.querySelector("#time-display");
const statusDisplay = document.querySelector("#status-display");
const startPauseButton = document.querySelector("#start-pause-button");
const resetButton = document.querySelector("#reset-button");
const presetButtons = [...document.querySelectorAll(".preset")];
const customTimeForm = document.querySelector("#custom-time-form");
const customMinutesInput = document.querySelector("#custom-minutes");
const progressValue = document.querySelector(".progress-ring__value");
const celebration = document.querySelector("#celebration");

const ringRadius = 104;
const ringCircumference = 2 * Math.PI * ringRadius;

let totalSeconds = 5 * 60;
let remainingSeconds = totalSeconds;
let timerId = null;
let expectedEndTime = null;
let audioContext = null;

progressValue.style.strokeDasharray = `${ringCircumference}`;

function formatTime(seconds) {
  const minutes = Math.floor(seconds / 60);
  const restSeconds = seconds % 60;
  return `${String(minutes).padStart(2, "0")}:${String(restSeconds).padStart(2, "0")}`;
}

function updateDisplay() {
  timeDisplay.textContent = formatTime(remainingSeconds);

  const progress = totalSeconds === 0 ? 0 : remainingSeconds / totalSeconds;
  progressValue.style.strokeDashoffset = `${ringCircumference * (1 - progress)}`;
}

function setStatus(message) {
  statusDisplay.textContent = message;
}

function setPresetSelection(minutes) {
  presetButtons.forEach((button) => {
    button.classList.toggle("is-selected", Number(button.dataset.minutes) === minutes);
  });
}

function stopTimer() {
  window.clearInterval(timerId);
  timerId = null;
  expectedEndTime = null;
  startPauseButton.textContent = "시작";
}

function setTime(minutes) {
  stopTimer();
  totalSeconds = minutes * 60;
  remainingSeconds = totalSeconds;
  customMinutesInput.value = minutes;
  setPresetSelection(minutes);
  setStatus("준비됐어요!");
  document.body.classList.remove("is-finished");
  celebration.classList.remove("is-visible");
  updateDisplay();
}

function playFinishSound() {
  const AudioContext = window.AudioContext || window.webkitAudioContext;

  if (!AudioContext) {
    return;
  }

  audioContext ??= new AudioContext();
  const notes = [523.25, 659.25, 783.99];

  notes.forEach((frequency, index) => {
    const oscillator = audioContext.createOscillator();
    const gain = audioContext.createGain();
    const startAt = audioContext.currentTime + index * 0.16;

    oscillator.type = "sine";
    oscillator.frequency.value = frequency;
    gain.gain.setValueAtTime(0.0001, startAt);
    gain.gain.exponentialRampToValueAtTime(0.28, startAt + 0.03);
    gain.gain.exponentialRampToValueAtTime(0.0001, startAt + 0.24);

    oscillator.connect(gain);
    gain.connect(audioContext.destination);
    oscillator.start(startAt);
    oscillator.stop(startAt + 0.26);
  });
}

function finishTimer() {
  stopTimer();
  remainingSeconds = 0;
  updateDisplay();
  setStatus("참 잘했어요!");
  document.body.classList.add("is-finished");
  celebration.classList.add("is-visible");
  playFinishSound();
}

function tick() {
  const secondsLeft = Math.max(0, Math.ceil((expectedEndTime - Date.now()) / 1000));
  remainingSeconds = secondsLeft;
  updateDisplay();

  if (remainingSeconds <= 0) {
    finishTimer();
  }
}

function startTimer() {
  if (remainingSeconds <= 0) {
    remainingSeconds = totalSeconds;
  }

  const AudioContext = window.AudioContext || window.webkitAudioContext;

  if (!audioContext && AudioContext) {
    audioContext = new AudioContext();
  }

  audioContext?.resume();
  expectedEndTime = Date.now() + remainingSeconds * 1000;
  timerId = window.setInterval(tick, 250);
  startPauseButton.textContent = "잠깐 멈춤";
  setStatus("집중해서 해볼까요?");
  document.body.classList.remove("is-finished");
  celebration.classList.remove("is-visible");
  tick();
}

startPauseButton.addEventListener("click", () => {
  if (timerId) {
    stopTimer();
    setStatus("잠깐 쉬어가요.");
    return;
  }

  startTimer();
});

resetButton.addEventListener("click", () => {
  remainingSeconds = totalSeconds;
  stopTimer();
  setStatus("준비됐어요!");
  document.body.classList.remove("is-finished");
  celebration.classList.remove("is-visible");
  updateDisplay();
});

presetButtons.forEach((button) => {
  button.addEventListener("click", () => {
    setTime(Number(button.dataset.minutes));
  });
});

customTimeForm.addEventListener("submit", (event) => {
  event.preventDefault();

  const minutes = Math.min(120, Math.max(1, Number(customMinutesInput.value) || 5));
  setTime(minutes);
});

celebration.addEventListener("click", () => {
  celebration.classList.remove("is-visible");
});

document.addEventListener("keydown", (event) => {
  if (event.key === "Escape") {
    celebration.classList.remove("is-visible");
  }
});

setTime(5);
