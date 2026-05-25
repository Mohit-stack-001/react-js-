import React from "react";
import "./Question.css";

const Question = ({ question, selectedAnswer, onSelect }) => {

  const optionStyles = ["red", "blue", "yellow", "green"];
  const letters = ["A", "B", "C", "D"];

  return (
    <div className="question-card">

      {/* QUESTION */}
      <h2 className="question-text">{question.q}</h2>

      {/* OPTIONS */}
      <div className="options">
        {question.options.map((opt, index) => (
          <button
            key={index}
            className={`option ${optionStyles[index]} ${
              selectedAnswer === index ? "active" : ""
            }`}
            onClick={() => onSelect(index)}
          >
            <div className="option-inner">
              <span className="letter">{letters[index]}</span>
              <span className="text">{opt}</span>
            </div>
            <span className="ripple"></span>
          </button>
        ))}
      </div>

    </div>
  );
};

export default Question;