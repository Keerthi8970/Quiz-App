import React from "react";
import { Link } from "react-router-dom";
export default function Navbar() {
  return (
    <nav className="navbar" style={{ marginBottom: 20 }}>
      <Link to="/">Home</Link>
      <Link to="/create">Create Quiz</Link>
      <Link to="/quizzes">My Quizzes</Link>
    </nav>
  );
}
