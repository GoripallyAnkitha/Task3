    
   /* ---------------- QUIZ SCRIPT ---------------- */
const questions = [
  {
    question: "What does HTML stand for?",
    options: ["Hyper Text Markup Language", "Home Tool Markup Language", "Hyperlinks and Text Markup Language"],
    answer: 0
  },
  {
    question: "Which language is used for styling web pages?",
    options: ["HTML", "JQuery", "CSS"],
    answer: 2
  },
  {
    question: "Which is not a JavaScript Framework?",
    options: ["Python Script", "JQuery", "NodeJS"],
    answer: 0
  }
];

const quizContainer = document.getElementById("quiz");

questions.forEach((q, index) => {
  const div = document.createElement("div");
  div.className = "question";
  div.innerHTML = `<p>${index + 1}. ${q.question}</p>`;
  q.options.forEach((opt, i) => {
    div.innerHTML += `
      <label>
        <input type="radio" name="q${index}" value="${i}">
        ${opt}
      </label><br>`;
  });
  quizContainer.appendChild(div);
});

function submitQuiz() {
  let score = 0;
  questions.forEach((q, index) => {
    const selected = document.querySelector(`input[name="q${index}"]:checked`);
    if (selected && parseInt(selected.value) === q.answer) {
      score++;
    }
  });
  document.getElementById("result").textContent =
    `You scored ${score} out of ${questions.length}`;
}

/* ---------------- CAROUSEL SCRIPT ---------------- */
const images = [
  "https://picsum.photos/id/1015/500/300",
  "https://picsum.photos/id/1025/500/300",
  "https://picsum.photos/id/1035/500/300"
];
let currentIndex = 0;
const carouselImg = document.getElementById("carousel-img");

function showImage(index) {
  currentIndex = (index + images.length) % images.length;
  carouselImg.src = images[currentIndex];
}
function nextImage() { showImage(currentIndex + 1); }
function prevImage() { showImage(currentIndex - 1); }

/* ---------------- API SCRIPT ---------------- */
async function fetchJoke() {
  const res = await fetch("https://official-joke-api.appspot.com/random_joke");
  const data = await res.json();
  document.getElementById("joke").textContent =
    `${data.setup} - ${data.punchline}`;
}
fetchJoke(); // fetch one on page load
