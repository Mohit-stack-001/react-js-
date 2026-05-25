import { useState, useEffect } from "react";
import Result from "./Result";
import Sidebar from "../components/Sidebar";
import Question from "../components/Question";
import Navigator from "../components/Navigator";

const QuizPlay = ({ quiz, goBack }) => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [answers, setAnswers] = useState([]);
  const [submitted, setSubmitted] = useState(false);
  const [time, setTime] = useState(60);

  // ⏱ TIMER
  useEffect(() => {
    if (submitted) return;

    const timer = setInterval(() => {
      setTime((t) => {
        if (t === 1) {
          clearInterval(timer);
          setSubmitted(true);
        }
        return t - 1;
      });
    }, 1000);

    return () => clearInterval(timer);
  }, [submitted]);

  // SELECT
  const handleSelect = (i) => {
    const updated = [...answers];
    updated[currentIndex] = i;
    setAnswers(updated);
  };

  // NEXT
  const handleNext = () => {
    if (currentIndex < quiz.questions.length - 1) {
      setCurrentIndex(currentIndex + 1);
    }
  };

  // PREV
  const handlePrev = () => {
    if (currentIndex > 0) {
      setCurrentIndex(currentIndex - 1);
    }
  };

  // SUBMIT
  const handleSubmit = () => {
    if (window.confirm("Submit quiz?")) {
      setSubmitted(true);
    }
  };

  // SCORE
  const calculateScore = () => {
    let score = 0;
    quiz.questions.forEach((q, i) => {
      if (q.answer === answers[i]) score++;
    });
    return score;
  };

  // ================= RESULT =================
  if (submitted) {
    return (
      <Result
        quiz={quiz}
        answers={answers}
        goBack={goBack}
      />
    );
  }

  // ================= PLAY =================
  return (
    <div className="layout">
      <Sidebar />

      <div className="main">

        {/* TOP BAR */}
        <div className="quiz-top-bar">
          <h2>{quiz.title}</h2>
          <span className="timer">⏱ {time}s</span>
        </div>

        {/* PROGRESS TEXT */}
        <p className="progress-text">
          Question {currentIndex + 1} / {quiz.questions.length}
        </p>

        {/* NAVIGATOR */}
        <Navigator
          total={quiz.questions.length}
          current={currentIndex}
          setCurrent={setCurrentIndex}
          answers={answers}
        />

        {/* QUESTION */}
        <Question
          question={quiz.questions[currentIndex]}
          selectedAnswer={answers[currentIndex]}
          onSelect={handleSelect}
        />

        {/* CONTROLS */}
        <div className="controls">

          <button onClick={handlePrev} disabled={currentIndex === 0}>
            ⬅ Prev
          </button>

          <button
            onClick={handleNext}
            disabled={currentIndex === quiz.questions.length - 1}
          >
            Next ➡
          </button>

          <button className="submit-btn" onClick={handleSubmit}>
            🚀 Submit
          </button>

        </div>

      </div>
    </div>
  );
};

export default QuizPlay;