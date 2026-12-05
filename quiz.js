const quizQuestions = [
  {
    question: "What does HTML stand for?",
    answer: "hypertext markup language"
  },
  {
    question: "Which language is used for styling web pages?",
    answer: "css"
  },
  {
    question: "Which planet is known as the Red Planet?",
    answer: "mars"
  },
  {
    question: "What is the capital city of India?",
    answer: "new delhi"
  },
  {
    question: "Which JavaScript method removes extra spaces from both ends of a string?",
    answer: "trim"
  },
  {
    question: "What is 15 + 27?",
    answer: "42"
  },
  {
    question: "Which programming language makes web pages interactive?",
    answer: "javascript"
  }
];

function runQuiz() {
  let score = 0;

  for (let i = 0; i < quizQuestions.length; i++) {
    const userAnswer = prompt(`Question ${i + 1}: ${quizQuestions[i].question}`);

    if (userAnswer === null) {
      alert("Quiz cancelled!");
      return;
    }

    const cleanedAnswer = userAnswer.toLowerCase().trim();
    const correctAnswer = quizQuestions[i].answer.toLowerCase().trim();

    if (cleanedAnswer === correctAnswer) {
      alert("Correct!");
      score++;
    } else {
      alert(`Wrong! The correct answer is: ${quizQuestions[i].answer}`);
    }
  }

  alert(`Quiz Over! Your final score is ${score} out of ${quizQuestions.length}.`);
}

runQuiz();
