const members = [
  {
    name: "Martin",
    zh: "馬丁",
    photos: ["assets/members/Martin-HQ.jpg", "assets/members/Martin.png", "assets/members/Martin-2.jpg"]
  },
  {
    name: "James",
    zh: "趙雨凡",
    photos: ["assets/members/James-HQ.jpg", "assets/members/PNG影像 19.png", "assets/members/James-2.jpg"]
  },
  {
    name: "Juhoon",
    zh: "金主訓",
    photos: ["assets/members/Juhoon-HQ.jpg", "assets/members/PNG影像 18.png", "assets/members/Juhoon-2.jpg"]
  },
  {
    name: "Seonghyeon",
    zh: "嚴成玹",
    photos: ["assets/members/Seonghyeon-HQ.jpg", "assets/members/Seonghyeon.jpg", "assets/members/Seonghyeon-2.jpg",
      "assets/members/PNG影像 17.png", "assets/members/PNG影像 20.png", "assets/members/PNG影像 21.png",
      "assets/members/PNG影像 22.png", "assets/members/PNG影像 23.png", "assets/members/PNG影像 24.png",
      "assets/members/PNG影像 25.png"]
  },
  {
    name: "Keonho",
    zh: "安乾鎬",
    photos: ["assets/members/Keonho-HQ.jpg", "assets/members/Keonho-2.jpg", "assets/members/Keonho.jpg"]
  }
];

const letters = ["A", "B", "C", "D", "E"];
let questions = [];
let current = 0;
let score = 0;
let answered = false;
let autoNextTimer = null;
const recentlyUsedPhotos = {};

const photo = document.getElementById("memberPhoto");
const optionsEl = document.getElementById("options");
const nextButton = document.getElementById("nextButton");
const nextLabel = document.getElementById("nextLabel");
const scoreEl = document.getElementById("score");
const progressBar = document.getElementById("progressBar");
const quizCard = document.getElementById("quizCard");
const resultCard = document.getElementById("resultCard");

function shuffled(items) {
  return [...items].sort(() => Math.random() - 0.5);
}

function startGame() {
  if (autoNextTimer) clearTimeout(autoNextTimer);
  questions = shuffled(members);
  current = 0;
  score = 0;
  scoreEl.textContent = "000";
  quizCard.classList.remove("hidden");
  resultCard.classList.add("hidden");
  renderQuestion();
}

function renderQuestion() {
  if (autoNextTimer) clearTimeout(autoNextTimer);
  answered = false;
  const member = questions[current];
  const availablePhotos = member.photos.filter(path => path !== recentlyUsedPhotos[member.name]);
  const selectedPhoto = availablePhotos[Math.floor(Math.random() * availablePhotos.length)];
  recentlyUsedPhotos[member.name] = selectedPhoto;
  photo.classList.add("swap");

  setTimeout(() => {
    photo.src = selectedPhoto;
    photo.alt = `CORTIS 成員：${member.name} 的照片`;
    photo.classList.remove("swap");
  }, 180);

  document.getElementById("currentIndex").textContent = String(current + 1).padStart(2, "0");
  document.getElementById("photoIndex").textContent = String(current + 1).padStart(2, "0");
  progressBar.style.width = `${((current + 1) / questions.length) * 100}%`;
  nextButton.disabled = true;
  nextLabel.textContent = current === questions.length - 1 ? "VIEW RESULT" : "NEXT QUESTION";

  optionsEl.innerHTML = "";
  shuffled(members).forEach((option, index) => {
    const button = document.createElement("button");
    button.className = "option";
    button.innerHTML = `<span class="letter">${letters[index]}</span><span>${option.zh} <small>${option.name}</small></span>`;
    button.addEventListener("click", () => chooseAnswer(button, option.name, member.name));
    optionsEl.appendChild(button);
  });
}

function chooseAnswer(button, chosenName, correctName) {
  if (answered) return;
  answered = true;

  const buttons = [...document.querySelectorAll(".option")];
  buttons.forEach(item => item.disabled = true);

  if (chosenName === correctName) {
    button.classList.add("correct");
    score += 1;
  } else {
    button.classList.add("wrong");
    const correctButton = buttons.find(item => item.textContent.includes(correctName));
    if (correctButton) correctButton.classList.add("correct");
  }

  scoreEl.textContent = String(score * 100).padStart(3, "0");
  nextButton.disabled = false;
  nextLabel.textContent = "AUTOMATIC NEXT";
  autoNextTimer = setTimeout(advanceQuestion, 900);
}

function advanceQuestion() {
  if (nextButton.disabled) return;
  if (current < questions.length - 1) {
    current += 1;
    renderQuestion();
  } else {
    showResult();
  }
}

function showResult() {
  quizCard.classList.add("hidden");
  resultCard.classList.remove("hidden");
  document.getElementById("finalScore").textContent = score;

  let grade = "C";
  let message = "再看幾次成員照就會記得囉！";
  if (score === 5) { grade = "S"; message = "完美！你就是 CORTIS 人臉辨識高手！"; }
  else if (score >= 3) { grade = "A"; message = "你對 CORTIS 成員很熟悉！"; }

  document.getElementById("resultMark").textContent = grade;
  document.getElementById("resultMessage").textContent = message;
}

nextButton.addEventListener("click", () => {
  if (nextButton.disabled) return;
  if (autoNextTimer) clearTimeout(autoNextTimer);
  advanceQuestion();
});

document.getElementById("restartButton").addEventListener("click", startGame);
document.getElementById("homeButton").addEventListener("click", startGame);

startGame();
