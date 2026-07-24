// index.js (in-memory version)
const express = require("express");
const cors = require("cors");
const { v4: uuidv4 } = require("uuid");

const app = express();
app.use(cors());
app.use(express.json());

let quizzes = []; // in-memory storage for Phase 2

// GET all quizzes
app.get("/api/quizzes", (req, res) => {
  res.json(quizzes);
});

// POST create quiz
app.post("/api/quizzes", (req, res) => {
  const { title, questions } = req.body;
  if (!title || !Array.isArray(questions) || questions.length === 0) {
    return res.status(400).json({ error: "Title and at least one question required" });
  }
  const newQuiz = { _id: uuidv4(), title, questions, createdAt: new Date() };
  quizzes.push(newQuiz);
  res.status(201).json(newQuiz);
});

// GET quiz by id
app.get("/api/quizzes/:id", (req, res) => {
  const q = quizzes.find(x => x._id === req.params.id);
  if (!q) return res.status(404).json({ error: "Quiz not found" });
  res.json(q);
});

// PUT update
app.put("/api/quizzes/:id", (req, res) => {
  const idx = quizzes.findIndex(x => x._id === req.params.id);
  if (idx === -1) return res.status(404).json({ error: "Quiz not found" });
  quizzes[idx] = { ...quizzes[idx], ...req.body };
  res.json(quizzes[idx]);
});

// DELETE
app.delete("/api/quizzes/:id", (req, res) => {
  quizzes = quizzes.filter(x => x._id !== req.params.id);
  res.status(204).send();
});

// Basic error handler
app.use((err, req, res, next) => {
  console.error(err.stack);
  res.status(500).json({ error: "Server error" });
});

const PORT = 5000;
app.listen(PORT, () => console.log(`Backend running http://localhost:${PORT}`));
