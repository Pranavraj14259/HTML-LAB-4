
// Web Dev I Lab Assignment 4
 // Project: Prompt Quizzer - A Quiz Game

// 1. Array of quiz questions and answers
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
        question: "Who is the President of Russia?",
        answer: "Vladimir Putin"
    },
    {
        question: "Which language is used for web development?",
        answer: "JavaScript"
    }
];

// 2. Function to run the quiz
function runQuiz() {

    // 3. Initialize score
    let score = 0;

    // 4. Loop through all questions
    for (let i = 0; i < quizQuestions.length; i++) {

        // 5. Take user input
        let userAnswer = prompt(quizQuestions[i].question);

        // 6. Convert input to lowercase and remove extra spaces
        userAnswer = (userAnswer || "").toLowerCase().trim();

        // Get correct answer
        let correctAnswer = quizQuestions[i].answer.toLowerCase().trim();

        // 7. Check the answer
        if (userAnswer === correctAnswer) {

            score++;

            // 8. Display correct feedback
            alert("Correct! Well done.");

        } else {

            // Display incorrect feedback
            alert("Wrong! The correct answer is: " +
                quizQuestions[i].answer);
        }
    }

    // 9. Display final score
    alert("Quiz Over!\nYour final score is " +
        score + " out of " + quizQuestions.length);
}

// 10. Start the quiz
runQuiz();
