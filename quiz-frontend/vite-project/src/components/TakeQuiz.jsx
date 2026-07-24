import React, { useState } from "react";

function TakeQuiz({ quiz }) {
  const [current, setCurrent] = useState(0);
  const [score, setScore] = useState(0);
  const [completed, setCompleted] = useState(false);

  const handleAnswer = () => {
    // For Phase 1, just increase score for demo
    setScore(score + 1);
    if (current + 1 < quiz.questions.length) {
      setCurrent(current + 1);
    } else {
      setCompleted(true);
    }
  };

  if (!quiz) return <p>No quiz selected.</p>;

  return (
    <div className="take-quiz">
      <h2>{quiz.title}</h2>
      {!completed ? (
        <div>
          <p>
            Question {current + 1}: {quiz.questions[current].text} (
            {quiz.questions[current].type})
          </p>
          <button onClick={handleAnswer}>Answer / Next</button>
        </div>
      ) : (
        <p>
          Quiz Completed! Your Score: {score} / {quiz.questions.length}
        </p>
      )}
    </div>
  );
}

export default TakeQuiz;
