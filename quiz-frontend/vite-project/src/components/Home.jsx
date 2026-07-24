import React from "react";
import { Link } from "react-router-dom";
export default function Home(){
  return (
    <div className="home-container">
      <div className="hero">
        <h1>🎉 Quiz Maker</h1>
        <p>Create quizzes with questions & options, save to backend.</p>
        <div style={{ marginTop: 20 }}>
          <Link to="/create"><button className="btn">➕ Create Quiz</button></Link>
          <Link to="/quizzes" style={{ marginLeft: 12 }}><button className="btn">📚 My Quizzes</button></Link>
        </div>
      </div>
    </div>
  );
}
