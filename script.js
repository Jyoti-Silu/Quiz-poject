// STORAGE
let users = JSON.parse(localStorage.getItem("users")) || [];
let currentUser = null;

// QUIZ DATA
const quizData = [
  {
    question: "What is JavaScript?",
    options: ["Programming Language", "Database", "Server", "OS"],
    correct: "Programming Language"
  },
  {
    question: "HTML stands for?",
    options: ["Hyper Text Markup Language", "HighText Machine", "CSS Tool", "None"],
    correct: "Hyper Text Markup Language"
  }
];

let currentIndex = 0;
let score = 0;

// AUTH FUNCTIONS
function register() {
  let username = document.getElementById("username").value;
  let email = document.getElementById("email").value;
  let password = document.getElementById("password").value;

  if (!username || !email || !password) {
    alert("Fill all fields");
    return;
  }

  let exists = users.find(u => u.email === email);
  if (exists) {
    alert("User already exists");
    return;
  }

  users.push({ username, email, password });
  localStorage.setItem("users", JSON.stringify(users));
  alert("Registered successfully");
}

function login() {
  let email = document.getElementById("email").value;
  let password = document.getElementById("password").value;

  let user = users.find(u => u.email === email && u.password === password);

  if (!user) {
    alert("Invalid credentials");
    return;
  }

  currentUser = user;
  localStorage.setItem("currentUser", JSON.stringify(user));

  document.getElementById("auth").classList.add("hidden");
  document.getElementById("dashboard").classList.remove("hidden");

  document.getElementById("welcome").innerText = "Welcome " + user.username;
}

// DASHBOARD
function logout() {
  localStorage.removeItem("currentUser");
  location.reload();
}

function startQuiz() {
  document.getElementById("dashboard").classList.add("hidden");
  document.getElementById("quiz").classList.remove("hidden");

  loadQuestion();
}

// QUIZ
function loadQuestion() {
  let q = quizData[currentIndex];
  document.getElementById("question").innerText = q.question;

  let optionsHTML = "";
  q.options.forEach(opt => {
    optionsHTML += `
      <button onclick="selectAnswer('${opt}')">${opt}</button>
    `;
  });

  document.getElementById("options").innerHTML = optionsHTML;
}

function selectAnswer(answer) {
  if (answer === quizData[currentIndex].correct) {
    score++;
  }
}

function nextQuestion() {
  currentIndex++;

  if (currentIndex < quizData.length) {
    loadQuestion();
  } else {
    showResult();
  }
}

// RESULT
function showResult() {
  document.getElementById("quiz").classList.add("hidden");
  document.getElementById("result").classList.remove("hidden");

  document.getElementById("score").innerText =
    `Score: ${score} / ${quizData.length}`;
}

function restart() {
  currentIndex = 0;
  score = 0;

  document.getElementById("result").classList.add("hidden");
  document.getElementById("dashboard").classList.remove("hidden");
}