// src/RecommendationSection.jsx
import React, { useEffect, useState } from "react";

// Sample quiz data (replace with backend if available)
const allQuizzes = [
  { id: 1, title: "Science Quiz 1", category: "Science" },
  { id: 2, title: "Math Quiz 1", category: "Math" },
  { id: 3, title: "Science Quiz 2", category: "Science" },
  { id: 4, title: "History Quiz 1", category: "History" },
  { id: 5, title: "Math Quiz 2", category: "Math" },
];

export default function RecommendationSection({ userCategory }) {
  const [recommendations, setRecommendations] = useState([]);

  useEffect(() => {
    const recs = allQuizzes.filter(q => q.category === userCategory);
    setRecommendations(recs);
  }, [userCategory]);

  return (
    <div style={{ margin: "20px", padding: "10px", borderTop: "1px solid #ccc" }}>
      <h3>Recommended Quizzes for You</h3>
      <ul>
        {recommendations.map(q => (
          <li key={q.id}>{q.title}</li>
        ))}
      </ul>
    </div>
  );
}
