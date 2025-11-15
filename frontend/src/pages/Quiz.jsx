import { useState, useEffect } from "react";
import "./Quiz.css";

export default function Quiz() {
  const [time, setTime] = useState(300); // 5 mins
  const [answers, setAnswers] = useState({});
  const questions = [
    {
      id: 1,
      q: "Which is NOT supervised learning?",
      opts: ["Linear Regression", "K-Means", "SVM", "Decision Trees"],
    },
    {
      id: 2,
      q: "HTTP status code for Unauthorized?",
      opts: ["200", "301", "401", "500"],
    },
    {
      id: 3,
      q: "In React, state is updated with?",
      opts: ["setState", "useState", "mutate", "dispatch only"],
    },
  ];

  useEffect(() => {
    if (time <= 0) return;
    const timer = setInterval(() => setTime((t) => t - 1), 1000);
    return () => clearInterval(timer);
  }, [time]);

  const handleSelect = (qid, opt) => {
    setAnswers({ ...answers, [qid]: opt });
  };

  const submitQuiz = () => {
    alert("✅ Quiz submitted successfully!");
  };

  const formatTime = (s) =>
    `${Math.floor(s / 60)}:${String(s % 60).padStart(2, "0")}`;

  return (
    <div className="quiz-container">
      <div className="quiz-header">
        <h2>Round 1 – MCQ Quiz</h2>
        <div className="timer-bubble">{formatTime(time)}</div>
      </div>

      <div className="quiz-body">
        {questions.map((q) => (
          <div key={q.id} className="question-card">
            <h5>
              {q.id}. {q.q}
            </h5>
            <div className="options">
              {q.opts.map((opt) => (
                <label
                  key={opt}
                  className={`option ${
                    answers[q.id] === opt ? "selected" : ""
                  }`}
                >
                  <input
                    type="radio"
                    name={`q-${q.id}`}
                    value={opt}
                    onChange={() => handleSelect(q.id, opt)}
                  />
                  {opt}
                </label>
              ))}
            </div>
          </div>
        ))}
      </div>

      <div className="submit-bar">
        <button className="submit-btn" onClick={submitQuiz}>
          🚀 Submit Answers
        </button>
      </div>
    </div>
  );
}
