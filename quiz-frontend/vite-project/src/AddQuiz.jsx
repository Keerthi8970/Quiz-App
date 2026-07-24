import { useState } from "react";
import axios from "axios";

export default function AddQuiz({ onAdded }) {
  const [title, setTitle] = useState("");
  const API = "http://localhost:5000/api/quizzes";

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!title.trim()) return;
    try {
      const res = await axios.post(API, { title });
      onAdded(res.data);
      setTitle("");
    } catch (err) {
      console.error("Add error:", err);
      alert("Failed to add quiz.");
    }
  };

  return (
    <form onSubmit={handleSubmit} style={{ marginBottom: 20 }}>
      <input
        type="text"
        placeholder="Enter quiz title"
        value={title}
        onChange={(e) => setTitle(e.target.value)}
        style={{ padding: 8, width: 300, marginRight: 8 }}
      />
      <button type="submit" style={{ padding: "8px 12px" }}>Add Quiz</button>
    </form>
  );
}
