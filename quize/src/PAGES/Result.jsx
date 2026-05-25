import React from "react";
import Sidebar from "../components/Sidebar";
import "./Result.css";

const Result = ({ quiz, answers, goBack }) => {

  // SCORE
  const calculateScore = () => {
    let score = 0;
    quiz.questions.forEach((q, i) => {
      if (q.answer === answers[i]) score++;
    });
    return score;
  };

  const score = calculateScore();
  const total = quiz.questions.length;
  const percent = Math.round((score / total) * 100);

  // 🎯 PERFORMANCE MESSAGE
  const getMessage = () => {
    if (percent === 100) return "🏆 Perfect!";
    if (percent >= 80) return "🔥 Excellent!";
    if (percent >= 50) return "👍 Good Job!";
    return "😅 Try Again!";
  };

  return (
    <div className="layout">
      <Sidebar />

      <div className="main">

        <h2 className="title">🎉 Quiz Result</h2>

        {/* SCORE CARD */}
        <div className="result-card">

          <div className="score-circle">
            <h1>{percent}%</h1>
          </div>

          <h3>{score} / {total}</h3>
          <p className="msg">{getMessage()}</p>

        </div>

        {/* REVIEW */}
        <div className="review-card">
          <h3>📊 Answer Review</h3>

          {quiz.questions.map((q, i) => (
            <div key={i} className="review-box">

              <p className="question">
                <strong>Q{i + 1}:</strong> {q.q}
              </p>

              <p>
                Your Answer:
                <span
                  className={
                    q.answer === answers[i]
                      ? "correct"
                      : "wrong"
                  }
                >
                  {answers[i] !== undefined
                    ? q.options[answers[i]]
                    : " Not Attempted"}
                </span>
              </p>

              <p>
                Correct Answer:
                <span className="correct">
                  {q.options[q.answer]}
                </span>
              </p>

            </div>
          ))}
        </div>

        {/* ACTION */}
        <button className="back-btn" onClick={goBack}>
          ⬅ Back to Dashboard
        </button>

      </div>
    </div>
  );
};

export default Result;