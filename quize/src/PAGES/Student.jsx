import { useState, useEffect } from "react";
import Sidebar from "../components/Sidebar";
import "./Student.css";

const Student = () => {
  const quizzes = JSON.parse(localStorage.getItem("quizzes")) || [];

  const [page, setPage] = useState("dashboard");
  const [selectedQuiz, setSelectedQuiz] = useState(null);
  const [index, setIndex] = useState(0);
  const [answers, setAnswers] = useState([]);
  const [time, setTime] = useState(60);
  const [score, setScore] = useState(0);

  const [lifelines, setLifelines] = useState({
    fifty: true,
    skip: true,
  });

  const [xp, setXp] = useState(Number(localStorage.getItem("xp")) || 0);

  const [history, setHistory] = useState(
    JSON.parse(localStorage.getItem("history")) || []
  );

  // TIMER
  useEffect(() => {
    if (page !== "quiz") return;

    const timer = setInterval(() => {
      setTime((t) => {
        if (t === 1) {
          clearInterval(timer);
          handleSubmit();
        }
        return t - 1;
      });
    }, 1000);

    return () => clearInterval(timer);
  }, [page]);

  // SELECT
  const handleSelect = (i) => {
    const updated = [...answers];
    updated[index] = i;
    setAnswers(updated);
  };

  // NEXT
  const handleNext = () => {
    if (index < selectedQuiz.questions.length - 1) {
      setIndex(index + 1);
    }
  };

  // LIFELINES
  const useFifty = () => {
    setLifelines({ ...lifelines, fifty: false });
  };

  const useSkip = () => {
    if (lifelines.skip) {
      handleNext();
      setLifelines({ ...lifelines, skip: false });
    }
  };

  // SUBMIT
  const handleSubmit = () => {
    let sc = 0;
    selectedQuiz.questions.forEach((q, i) => {
      if (q.answer === answers[i]) sc++;
    });

    setScore(sc);

    // XP
    const gainedXp = sc * 10;
    const newXp = xp + gainedXp;
    setXp(newXp);
    localStorage.setItem("xp", newXp);

    const newResult = {
      user: "You",
      title: selectedQuiz.title,
      score: sc,
      total: selectedQuiz.questions.length,
      date: new Date().toLocaleString(),
    };

    const updatedHistory = [newResult, ...history];
    setHistory(updatedHistory);
    localStorage.setItem("history", JSON.stringify(updatedHistory));

    setPage("result");
  };

  const startQuiz = (quiz) => {
    setSelectedQuiz(quiz);
    setIndex(0);
    setAnswers([]);
    setTime(60);
    setLifelines({ fifty: true, skip: true });
    setPage("quiz");
  };

  // ================= DASHBOARD =================
  if (page === "dashboard") {
    const totalScore = history.reduce((acc, h) => acc + h.score, 0);

    let badge = "🥉 Beginner";
    if (totalScore > 50) badge = "🥈 Intermediate";
    if (totalScore > 100) badge = "🥇 Pro";

    const level = Math.floor(xp / 100);

    return (
      <div className="layout">
        <Sidebar />

        <div className="main">
          <h2 className="heading">🎓 Student Dashboard</h2>

          {/* XP + LEVEL */}
          <div className="level-box">
            Level: {level} | XP: {xp}
          </div>

          {/* BADGE */}
          <div className="badge-box">
            Badge: {badge}
          </div>

          {/* QUIZZES */}
          <div className="quiz-grid">
            {quizzes.map((q, i) => (
              <div key={i} className="quiz-card-pro">
                <h3>{q.title}</h3>
                <p>{q.questions.length} Questions</p>
                <button onClick={() => startQuiz(q)}>
                  Start 🚀
                </button>
              </div>
            ))}
          </div>

          {/* 🏆 LEADERBOARD */}
          <h3 className="heading">🏆 Leaderboard</h3>
          <div className="leaderboard">
            {history
              .sort((a, b) => b.score - a.score)
              .slice(0, 5)
              .map((h, i) => (
                <div key={i} className="leader-card">
                  <span>#{i + 1}</span>
                  <span>{h.user}</span>
                  <span>{h.score}</span>
                </div>
              ))}
          </div>

          {/* 🎯 ACHIEVEMENTS */}
          <h3 className="heading">🎯 Achievements</h3>
          <div className="achievements">
            {history.length > 0 && <p>✅ First Quiz Completed</p>}
            {totalScore > 100 && <p>🔥 Scored 100+ Points</p>}
            {history.some(h => h.score === h.total) && <p>💯 Perfect Score</p>}
          </div>
        </div>
      </div>
    );
  }

  // ================= QUIZ =================
  if (page === "quiz") {
    const q = selectedQuiz.questions[index];

    return (
      <div className="layout">
        <Sidebar />

        <div className="main">
          <h2>{selectedQuiz.title}</h2>
          <p>⏱ {time}s</p>

          <h3>{q.q}</h3>

          <div className="lifelines">
            <button disabled={!lifelines.fifty} onClick={useFifty}>
              50-50
            </button>
            <button disabled={!lifelines.skip} onClick={useSkip}>
              Skip
            </button>
          </div>

          <div className="options">
            {q.options.map((opt, i) => (
              <button
                key={i}
                onClick={() => handleSelect(i)}
                className={answers[index] === i ? "active" : ""}
              >
                {opt}
              </button>
            ))}
          </div>

          <button onClick={handleNext}>Next</button>
          <button onClick={handleSubmit}>Submit</button>
        </div>
      </div>
    );
  }

  // ================= RESULT =================
  if (page === "result") {
    return (
      <div className="layout">
        <Sidebar />

        <div className="main center">
          <h2>🎉 Result</h2>
          <h1>{score}</h1>
          <p>XP Earned: {score * 10}</p>

          <button onClick={() => setPage("dashboard")}>
            Back
          </button>
        </div>
      </div>
    );
  }
};

export default Student;