import { useState } from "react";

const CreateQuiz = () => {
  const [title, setTitle] = useState("");
  const [questions, setQuestions] = useState([
    { question: "", options: ["", "", "", ""], answer: "" },
  ]);

  const addQuestion = () => {
    setQuestions([
      ...questions,
      { question: "", options: ["", "", "", ""], answer: "" },
    ]);
  };

  const removeQuestion = (index) => {
    const updated = [...questions];
    updated.splice(index, 1);
    setQuestions(updated);
  };

  const handleQuestionChange = (i, value) => {
    const updated = [...questions];
    updated[i].question = value;
    setQuestions(updated);
  };

  const handleOptionChange = (i, j, value) => {
    const updated = [...questions];
    updated[i].options[j] = value;
    setQuestions(updated);
  };

  const handleAnswerChange = (i, value) => {
    const updated = [...questions];
    updated[i].answer = value;
    setQuestions(updated);
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!title.trim()) return alert("Enter quiz title");

    const newQuiz = {
      id: Date.now(),
      title,
      questions,
    };

    const old = JSON.parse(localStorage.getItem("quizzes")) || [];
    localStorage.setItem("quizzes", JSON.stringify([...old, newQuiz]));

    alert("✅ Quiz Created");

    setTitle("");
    setQuestions([
      { question: "", options: ["", "", "", ""], answer: "" },
    ]);
  };

  return (
    <div className="cq-container">
      <h2 className="cq-title">Create Quiz</h2>

      <form onSubmit={handleSubmit} className="cq-form">
        
        {/* TITLE */}
        <input
          className="cq-input"
          placeholder="Quiz Title..."
          value={title}
          onChange={(e) => setTitle(e.target.value)}
        />

        {/* QUESTIONS */}
        {questions.map((q, i) => (
          <div key={i} className="cq-card">
            <div className="cq-card-header">
              <h3>Question {i + 1}</h3>

              {questions.length > 1 && (
                <button
                  type="button"
                  className="cq-remove"
                  onClick={() => removeQuestion(i)}
                >
                  ✕
                </button>
              )}
            </div>

            <input
              className="cq-input"
              placeholder="Type your question..."
              value={q.question}
              onChange={(e) =>
                handleQuestionChange(i, e.target.value)
              }
            />

            <div className="cq-options">
              {q.options.map((opt, j) => (
                <input
                  key={j}
                  className="cq-input"
                  placeholder={`Option ${j + 1}`}
                  value={opt}
                  onChange={(e) =>
                    handleOptionChange(i, j, e.target.value)
                  }
                />
              ))}
            </div>

            <input
              className="cq-input cq-answer"
              placeholder="Correct Answer"
              value={q.answer}
              onChange={(e) =>
                handleAnswerChange(i, e.target.value)
              }
            />
          </div>
        ))}

        {/* BUTTONS */}
        <div className="cq-actions">
          <button
            type="button"
            className="cq-add"
            onClick={addQuestion}
          >
            ➕ Add Question
          </button>

          <button type="submit" className="cq-save">
            💾 Save Quiz
          </button>
        </div>
      </form>
    </div>
  );
};

export default CreateQuiz;