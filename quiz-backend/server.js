// server.js
const express = require("express");
const cors = require("cors");
const app = express();
const PORT = 4000;

app.use(cors());
app.use(express.json());

// sample initial quizzes
let quizzes = [
  {
    id: 1,
    title: "Java Basics",
    questions: [
      { text: "What is JVM?", options: ["Java Virtual Machine","Java Vendor Machine"], answer: "Java Virtual Machine" },
      { text: "Which keyword for inheritance?", options: ["this","extends","super"], answer: "extends" }
    ]
  },
  {
    id: 2,
    title: "React Fundamentals",
    questions: [
      { text: "What is JSX?", options: ["JavaScript XML","Java Syntax"], answer: "JavaScript XML" }
    ]
  }
];

function nextId() {
  return quizzes.length ? Math.max(...quizzes.map(q => q.id)) + 1 : 1;
}

function normalizeIncomingQuestions(body) {
  // Accept either `questions` (array of objects) or `questionsList` (array of strings or objects)
  if (Array.isArray(body.questions)) return body.questions;
  if (Array.isArray(body.questionsList)) {
    return body.questionsList.map(q => {
      if (typeof q === "string") return { text: q, options: [], answer: "" };
      return q;
    });
  }
  return [];
}

// GET all
app.get("/api/quizzes", (req, res) => {
  res.json(quizzes);
});

// GET by id
app.get("/api/quizzes/:id", (req, res) => {
  const id = parseInt(req.params.id);
  const quiz = quizzes.find(q => q.id === id);
  if (!quiz) return res.status(404).json({ error: "Quiz not found" });
  res.json(quiz);
});

// CREATE
app.post("/api/quizzes", (req, res) => {
  console.log("POST /api/quizzes body:", req.body);
  const title = req.body.title || "Untitled Quiz";
  const questions = normalizeIncomingQuestions(req.body);
  const newQuiz = { id: nextId(), title, questions };
  quizzes.push(newQuiz);
  console.log("Created quiz id:", newQuiz.id);
  res.status(201).json(newQuiz);
});

// UPDATE (replace/update fields)
app.put("/api/quizzes/:id", (req, res) => {
  const id = parseInt(req.params.id);
  const quiz = quizzes.find(q => q.id === id);
  if (!quiz) return res.status(404).json({ error: "Quiz not found" });
  const questions = normalizeIncomingQuestions(req.body);
  if (req.body.title !== undefined) quiz.title = req.body.title;
  if (questions.length) quiz.questions = questions;
  res.json(quiz);
});

// DELETE
app.delete("/api/quizzes/:id", (req, res) => {
  const id = parseInt(req.params.id);
  const idx = quizzes.findIndex(q => q.id === id);
  if (idx === -1) return res.status(404).json({ error: "Quiz not found" });
  quizzes.splice(idx, 1);
  res.json({ message: "Quiz deleted" });
});

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
