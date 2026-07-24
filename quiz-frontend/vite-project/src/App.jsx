import React, { useEffect } from "react";
import { Routes, Route } from "react-router-dom";
import Navbar from "./components/Navbar";
import Home from "./components/Home";
import CreateQuiz from "./components/CreateQuiz";
import MyQuizzes from "./components/MyQuizzes";

// Import our Phase 3 components
import RecommendationSection from "./RecommendationSection";
import { requestNotification, sendQuizNotification } from "./notification";

export default function App() {
  // Request notification permission when app loads
  useEffect(() => {
    requestNotification();
  }, []);

  return (
    <>
      <Navbar />

      {/* Optional button to manually trigger a notification */}
      <div style={{ margin: "10px" }}>
        <button onClick={sendQuizNotification}>Notify Me</button>
      </div>

      {/* Routes for your app pages */}
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/create" element={<CreateQuiz />} />
        <Route path="/quizzes" element={<MyQuizzes />} />
      </Routes>

      {/* Recommendation Section below main pages */}
      {/* Example: userCategory can be dynamic based on user activity */}
      <RecommendationSection userCategory="Science" />
    </>
  );
}
