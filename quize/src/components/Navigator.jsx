import React from "react";
import "./Navigator.css"
const Navigator = ({ total, current, setCurrent, answers }) => {
  return (
    <div className="navigator">

      {Array.from({ length: total }).map((_, index) => (
        <button
          key={index}
          onClick={() => setCurrent(index)}
          className={`
            nav-btn
            ${current === index ? "active" : ""}
            ${answers[index] !== undefined ? "answered" : ""}
          `}
        >
          {index + 1}
        </button>
      ))}

    </div>
  );
};

export default Navigator;