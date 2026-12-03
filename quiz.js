// Quiz questions array (minimum 5 questions as required)
const quizQuestions = [
  {
    question: "What is the capital of France?",
    answer: "Paris"
  },
  {
    question: "Which planet is known as the Red Planet?",
    answer: "Mars"
  },
  {
    question: "What is 5 + 7?",
    answer: "12"
  },
  {
    question: "Which programming language is primarily used for interactive web pages?",
    answer: "JavaScript"
  },
  {
    question: "What does HTML stand for?",
    answer: "HyperText Markup Language"
  }
];

// Function to run the quiz in the browser console
function runQuiz() {
  let score = 0; // Initialize score counter

  for (let i = 0; i < quizQuestions.length; i++) {
    const currentQuestion = quizQuestions[i];
    const userAnswer = prompt(currentQuestion.question);

    // Normalize input using toLowerCase() and trim()
    const normalizedUserAnswer = userAnswer ? userAnswer.toLowerCase().trim() : "";
    const normalizedCorrectAnswer = currentQuestion.answer.toLowerCase().trim();

    if (normalizedUserAnswer === normalizedCorrectAnswer) {
      alert("Correct!");
      score++;
    } else {
      alert(`Incorrect! The correct answer is: ${currentQuestion.answer}`);
    }
  }

  // Display final score
  alert(`Quiz Over! Your final score is ${score} out of ${quizQuestions.length}.`);
}

// Start the quiz when pasted into the browser console
runQuiz();