import React from "react";
import "./Quizecard.css";

const QuizCard = ({ quiz, onStart }) => {

  // 🎯 Difficulty
  const getLevel = () => {
    const len = quiz.questions.length;
    if (len <= 5) return "easy";
    if (len <= 10) return "medium";
    return "hard";
  };

  const level = getLevel();

  // 📊 Attempts (from history)
  const history = JSON.parse(localStorage.getItem("history") || "[]");
  const attempts = history.filter(h => h.title === quiz.title).length;

  // ⭐ Rating (fake but realistic)
  const rating = Math.min(5, Math.ceil(attempts / 2));

  return (
    <div className={`quiz-card-pro ${level}`}>

      {/* BANNER */}
      <div className="quiz-banner">
        <span className="badge">{level.toUpperCase()}</span>
      </div>

      {/* CONTENT */}
      <div className="quiz-content">

        <h3>{quiz.title}</h3>

        {/* STATS */}
        <div className="quiz-info">
          <span>📘 {quiz.questions.length}</span>
          <span>👥 {attempts}</span>
          <span>⏱ 60s</span>
        </div>

        {/* ⭐ RATING */}
        <div className="rating">
          {"⭐".repeat(rating)}
        </div>

        {/* BUTTON */}
        <button
          className="quiz-btn"
          onClick={() => onStart(quiz)}
        >
          ▶ Play Now
        </button>

      </div>

    </div>
  );
};

export default QuizCard;