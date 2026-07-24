import React, { useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";

export default function CreateQuiz(){
  const [title, setTitle] = useState("");
  const [questions, setQuestions] = useState([{ text: "", options: ["", ""], answer: "" }]);
  const navigate = useNavigate();
  const [msg, setMsg] = useState("");

  const updateQuestion = (qi, field, val) => {
    const copy = [...questions];
    copy[qi][field] = val;
    setQuestions(copy);
  };
  const updateOption = (qi, oi, val) => {
    const copy = [...questions];
    copy[qi].options[oi] = val;
    setQuestions(copy);
  };
  const addOption = (qi) => {
    const copy = [...questions];
    copy[qi].options.push("");
    setQuestions(copy);
  };
  const addQuestion = () => setQuestions([...questions, { text: "", options: ["", ""], answer: "" }]);
  const removeQuestion = (qi) => setQuestions(questions.filter((_,i)=>i!==qi));
  const handleSubmit = async (e) => {
    e.preventDefault();
    // basic validation
    if (!title.trim()) { setMsg("Add title"); return; }
    for (const q of questions) {
      if (!q.text.trim()) { setMsg("Fill all question texts"); return; }
      const opts = q.options.filter(o=>o.trim()!=="");
      if (opts.length < 2) { setMsg("Each question needs at least 2 options"); return; }
      if (!q.answer.trim()) { setMsg("Each question needs the correct answer"); return; }
    }
    setMsg("Creating...");
    try {
      const res = await axios.post("http://localhost:4000/api/quizzes", { title, questions });
      console.log("Created:", res.data);
      setMsg("Created!");
      // redirect to list
      navigate("/quizzes");
    } catch (err) {
      console.error(err);
      setMsg("Error creating quiz");
    }
  };

  return (
    <div style={{ padding: 20, maxWidth: 900, margin: "0 auto" }}>
      <h2>Create Quiz</h2>
      {msg && <p>{msg}</p>}
      <form onSubmit={handleSubmit}>
        <div style={{ marginBottom: 12 }}>
          <input value={title} onChange={e=>setTitle(e.target.value)} placeholder="Quiz title" style={{ width:"100%", padding:8 }}/>
        </div>

        {questions.map((q, qi) => (
          <div key={qi} style={{ marginBottom: 16, padding:12, background:"#111", borderRadius:8 }}>
            <div style={{ display:"flex", justifyContent:"space-between" }}>
              <strong>Question {qi+1}</strong>
              {questions.length>1 && <button type="button" onClick={()=>removeQuestion(qi)}>Remove</button>}
            </div>
            <input value={q.text} onChange={e=>updateQuestion(qi,"text",e.target.value)} placeholder="Question text" style={{ width:"100%", padding:8, marginTop:8 }}/>
            <div style={{ marginTop:8 }}>
              {q.options.map((opt, oi) => (
                <div key={oi} style={{ display:"flex", gap:8, marginTop:6 }}>
                  <input value={opt} onChange={e=>updateOption(qi,oi,e.target.value)} placeholder={`Option ${oi+1}`} style={{ flex:1, padding:6 }} />
                </div>
              ))}
              <div style={{ marginTop:8 }}>
                <button type="button" onClick={()=>addOption(qi)}>+ Add option</button>
              </div>
              <div style={{ marginTop:8 }}>
                <input value={q.answer} onChange={e=>updateQuestion(qi,"answer",e.target.value)} placeholder="Correct answer (must match one option)" style={{ width:"100%", padding:8 }} />
              </div>
            </div>
          </div>
        ))}

        <div style={{ marginTop:10 }}>
          <button type="button" onClick={addQuestion}>+ Add Question</button>
        </div>

        <div style={{ marginTop:14 }}>
          <button type="submit">Create Quiz</button>
        </div>
      </form>
    </div>
  );
}
