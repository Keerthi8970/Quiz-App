import React, { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import axios from "axios";

function QuizDetails() {
  const { id } = useParams();
  const [quiz, setQuiz] = useState(null);

  useEffect(() => {
    axios.get(`http://localhost:5000/api/quizzes/${id}`)
      .then(res => setQuiz(res.data))
      .catch(err => console.log(err));
  }, [id]);

  if (!quiz) return <p>Loading...</p>;

  return (
    <div style={{ padding: "20px" }}>
      <h2>{quiz.title}</h2>
      <p>Questions: {quiz.questions}</p>
      {/* You can add question list here later */}
    </div>
  );
}

export default QuizDetails;
