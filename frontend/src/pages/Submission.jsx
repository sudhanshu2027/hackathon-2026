import { useState, useEffect } from "react";
import "./Submission.css";

export default function Submission() {
  const [problemId, setProblemId] = useState("");
  const [language, setLanguage] = useState("Python");
  const [notes, setNotes] = useState("");
  const [code, setCode] = useState("");
  const [msg, setMsg] = useState("");
  const [history, setHistory] = useState([]);

  // Load previous submissions
  const loadHistory = async () => {
    try {
      const res = await fetch("http://localhost:4000/api/submissions/list", {
        headers: {
          Authorization: `Bearer ${localStorage.getItem("token")}`,
        },
      });
      const data = await res.json();
      if (res.ok) setHistory(data.submissions || []);
    } catch (err) {
      console.error("History load error:", err);
    }
  };

  useEffect(() => {
    loadHistory();
  }, []);

  // Submit new code
  const submitCode = async () => {
    setMsg("");
    try {
      const res = await fetch("http://localhost:4000/api/submissions/create", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${localStorage.getItem("token")}`,
        },
        body: JSON.stringify({
          problemId,
          language,
          notes,
          codeText: code,
        }),
      });

      const data = await res.json();
      if (!res.ok) throw new Error(data.message || "Submission failed");

      setMsg("✅ Code submitted successfully!");
      setProblemId("");
      setNotes("");
      setCode("");
      loadHistory();
    } catch (err) {
      setMsg(`❌ ${err.message}`);
    }
  };

  return (
    <div className="submission-container fade-in">
      <h2 className="submission-title">
        <span>Round 2</span> – Code Submission 💻
      </h2>

      {/* --- Main Card Layout --- */}
      <div className="submission-card">
        
        {/* Left Section */}
        <div className="form-section">
          <input
            className="form-control glass-input"
            placeholder="Problem ID"
            value={problemId}
            onChange={(e) => setProblemId(e.target.value)}
          />

          <select
            className="form-control glass-input"
            value={language}
            onChange={(e) => setLanguage(e.target.value)}
          >
            <option>Python</option>
            <option>C++</option>
            <option>Java</option>
            <option>JavaScript</option>
          </select>

          <input
            className="form-control glass-input"
            placeholder="Notes (optional)"
            value={notes}
            onChange={(e) => setNotes(e.target.value)}
          />

          <button className="btn btn-submit" onClick={submitCode}>
            🚀 Submit Code
          </button>

          {msg && <div className="alert-message mt-3">{msg}</div>}
        </div>

        {/* Right Section / Code Editor */}
        <div className="code-section">
          <textarea
            className="code-editor"
            placeholder="// Write your solution here..."
            value={code}
            onChange={(e) => setCode(e.target.value)}
          />
        </div>
      </div>

      {/* --- Submission History --- */}
      <div className="submission-history mt-5 fade-in">
        <h3 className="history-title">📜 Recent Submissions</h3>

        {history.length === 0 ? (
          <p className="text-muted">No submissions yet.</p>
        ) : (
          <table className="history-table">
            <thead>
              <tr>
                <th>#</th>
                <th>Problem ID</th>
                <th>Language</th>
                <th>Notes</th>
                <th>Submitted At</th>
              </tr>
            </thead>
            <tbody>
              {history.map((s, i) => (
                <tr className="history-row" key={s._id}>
                  <td>{i + 1}</td>
                  <td>{s.problemId}</td>
                  <td>
                    <span className={`lang-tag lang-${s.language.toLowerCase()}`}>
                      {s.language}
                    </span>
                  </td>
                  <td>{s.notes || "-"}</td>
                  <td>{new Date(s.createdAt).toLocaleString()}</td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </div>
    </div>
  );
}
