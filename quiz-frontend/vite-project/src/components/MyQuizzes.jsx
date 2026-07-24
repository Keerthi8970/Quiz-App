import React, { useEffect, useState } from "react";
import axios from "axios";

export default function MyQuizzes(){
  const [quizzes, setQuizzes] = useState([]);
  const [expandedId, setExpandedId] = useState(null);

  const fetchAll = () => {
    axios.get("http://localhost:4000/api/quizzes")
      .then(res => setQuizzes(res.data))
      .catch(err => console.error(err));
  };

  useEffect(()=>{ fetchAll(); }, []);

  const handleDelete = (id) => {
    axios.delete(`http://localhost:4000/api/quizzes/${id}`)
      .then(()=> fetchAll())
      .catch(err=>console.error(err));
  };

  return (
    <div style={{ padding:20, maxWidth:900, margin:"0 auto" }}>
      <h2>My Quizzes</h2>
      {quizzes.length === 0 && <p>No quizzes yet</p>}
      {quizzes.map(q => (
        <div key={q.id} className="quiz-card" style={{ marginBottom:12, padding:12 }}>
          <div style={{ display:"flex", justifyContent:"space-between", alignItems:"center" }}>
            <div>
              <h3 style={{ margin:0 }}>{q.title}</h3>
              <small>{q.questions.length} questions</small>
            </div>
            <div>
              <button onClick={()=> setExpandedId(expandedId===q.id? null : q.id)}>{expandedId===q.id? "Hide" : "View"}</button>
              <button onClick={()=> handleDelete(q.id)} style={{ marginLeft:8 }}>Delete</button>
            </div>
          </div>
          {expandedId===q.id && (
            <div style={{ marginTop:10 }}>
              {q.questions.map((ques, idx) => (
                <div key={idx} style={{ marginBottom:10 }}>
                  <strong>Q{idx+1}:</strong> {ques.text}
                  {Array.isArray(ques.options) && (
                    <ul>
                      {ques.options.map((opt, oi) => <li key={oi}>{opt}</li>)}
                    </ul>
                  )}
                  <em>Answer: {ques.answer}</em>
                </div>
              ))}
            </div>
          )}
        </div>
      ))}
    </div>
  );
}
