const questions = [
    {
      question: "Is LeBron James the GOAT?",
      answers: [
        { text: "A. YES", correct: true },
        { text: "B. A", correct: true },
        { text: "C. B", correct: true },
        { text: "D. C", correct: true }
      ]
    },
    {
      question: "Which NBA team drafted LeBron James?",
      answers: [
        { text: "Miami Heat", correct: false },
        { text: "Los Angeles Lakers", correct: false },
        { text: "Cleveland Cavaliers", correct: true },
        { text: "Chicago Bulls", correct: false }
      ]
    },
    {
      question: "How many NBA championships has LeBron won (as of 2025)?",
      answers: [
        { text: "2", correct: false },
        { text: "3", correct: false },
        { text: "4", correct: true },
        { text: "5", correct: false }
      ]
    },
    {
      question: "Which city is LeBron James originally from?",
      answers: [
        { text: "Chicago, Illinois", correct: false },
        { text: "Akron, Ohio", correct: true },
        { text: "Detroit, Michigan", correct: false },
        { text: "Philadelphia, Pennsylvania", correct: false }
      ]
    },
    {
      question: "Which movie did LeBron star in as himself?",
      answers: [
        { text: "Space Jam: A New Legacy", correct: true },
        { text: "Coach Carter", correct: false },
        { text: "Like Mike", correct: false },
        { text: "Uncle Drew", correct: false }
      ]
    }
  ];
  
  const questionText = document.getElementById("question-text");
  const answerButtons = document.getElementById("answer-buttons");
  const nextButton = document.getElementById("next-btn");
  const scorePanel = document.getElementById("score-panel");
  const scoreText = document.getElementById("score-text");
  const restartButton = document.getElementById("restart-btn");
  const quizSection = document.getElementById("quiz-section");
  
  let currentQuestionIndex = 0;
  let score = 0;
  
  // Start or restart quiz
  function startQuiz() {
    currentQuestionIndex = 0;
    score = 0;
    nextButton.textContent = "Next";
    scorePanel.classList.add("hidden");
    quizSection.classList.remove("hidden");
    showQuestion();
  }
  
  // Display question
  function showQuestion() {
    resetState();
    const currentQuestion = questions[currentQuestionIndex];
    questionText.textContent = `${currentQuestionIndex + 1}. ${currentQuestion.question}`;
  
    currentQuestion.answers.forEach(answer => {
      const button = document.createElement("button");
      button.textContent = answer.text;
      button.classList.add("btn");
      button.addEventListener("click", () => selectAnswer(button, answer.correct));
      answerButtons.appendChild(button);
    });
  }
  
  // Clear old answers
  function resetState() {
    nextButton.classList.add("hidden");
    answerButtons.innerHTML = "";
  }
  
  // Handle answer
  function selectAnswer(button, correct) {
    const buttons = answerButtons.querySelectorAll("button");
    buttons.forEach(btn => btn.disabled = true);
  
    if (correct) {
      button.classList.add("correct");
      score++;
    } else {
      button.classList.add("incorrect");
    }
  
    // Highlight correct answer
    buttons.forEach(btn => {
      if (questions[currentQuestionIndex].answers.find(a => a.text === btn.textContent).correct) {
        btn.classList.add("correct");
      }
    });
  
    nextButton.classList.remove("hidden");
    if (currentQuestionIndex === questions.length - 1) {
      nextButton.textContent = "Show Score";
    }
  }
  
  // Next or show score
  nextButton.addEventListener("click", () => {
    currentQuestionIndex++;
    if (currentQuestionIndex < questions.length) {
      showQuestion();
    } else {
      showScore();
    }
  });
  
  // Show final score
  function showScore() {
    quizSection.classList.add("hidden");
    scorePanel.classList.remove("hidden");
    scoreText.textContent = `You got ${score} out of ${questions.length} right, King 👑!`;
  }
  
  // Restart
  restartButton.addEventListener("click", startQuiz);
  
  // Start on load
  startQuiz();
  