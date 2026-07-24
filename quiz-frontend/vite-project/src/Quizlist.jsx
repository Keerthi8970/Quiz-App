// src/QuizList.jsx
import React, { useState } from "react";

function QuizList() {
  const [quizzes, setQuizzes] = useState([
    { id: 1, category: "Math", question: "What is 5 + 3?", answer: "8" },
    { id: 2, category: "Science", question: "What planet is known as the Red Planet?", answer: "Mars" },
  ]);

  const [newQuestion, setNewQuestion] = useState("");
  const [newAnswer, setNewAnswer] = useState("");
  const [newCategory, setNewCategory] = useState("General");

  const addQuiz = () => {
    if (newQuestion.trim() === "" || newAnswer.trim() === "") return;
    setQuizzes([
      ...quizzes,
      {
        id: quizzes.length + 1,
        category: newCategory,
        question: newQuestion,
        answer: newAnswer,
      },
    ]);
    setNewQuestion("");
    setNewAnswer("");
  };

  return (
    <div>
      <h2>All Quizzes</h2>
      <ul>
        {quizzes.map((quiz) => (
          <li key={quiz.id}>
            <strong>{quiz.category}:</strong> {quiz.question} → <em>{quiz.answer}</em>
          </li>
        ))}
      </ul>

      <h3>Add New Quiz</h3>
      <input
        type="text"
        placeholder="Category (e.g. Math, Science)"
        value={newCategory}
        onChange={(e) => setNewCategory(e.target.value)}
      />
      <br />
      <input
        type="text"
        placeholder="Enter quiz question"
        value={newQuestion}
        onChange={(e) => setNewQuestion(e.target.value)}
      />
      <br />
      <input
        type="text"
        placeholder="Enter answer"
        value={newAnswer}
        onChange={(e) => setNewAnswer(e.target.value)}
      />
      <br />
      <button onClick={addQuiz}>Add Quiz</button>
    </div>
  );
}

export default QuizList;
