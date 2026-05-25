import React, { useState, useContext } from "react";
import UserContext from "../assets/context/UserContext";

const Todo = () => {
  const [input, setInput] = useState("");
  const { task, setTask } = useContext(UserContext);

  const addTask = (e) => {
    e.preventDefault();

    if (input.trim() === "") return;

    setTask([...task, input]);
    setInput("");
  };

  const deleteTask = (index) => {
    const newTasks = task.filter((_, i) => i !== index);
    setTask(newTasks);
  };

  return (
    <div style={styles.container}>
      <h1>Todo App</h1>

      <form onSubmit={addTask} style={styles.inputBox}>
        <input
          type="text"
          placeholder="Enter your task..."
          value={input}
          onChange={(e) => setInput(e.target.value)}
          style={styles.input}
        />
        <button type="submit" style={styles.addBtn}>
          Add
        </button>
      </form>

      <div>
        {task.length === 0 ? (
          <p>No tasks yet</p>
        ) : (
          task.map((t, index) => (
            <div key={index} style={styles.taskItem}>
              <span>{t}</span>
              <button
                onClick={() => deleteTask(index)}
                style={styles.deleteBtn}
              >
                Delete
              </button>
            </div>
          ))
        )}
      </div>
    </div>
  );
};

export default Todo;

const styles = {
  container: {
    textAlign: "center",
    marginTop: "50px",
    fontFamily: "Arial",
  },
  inputBox: {
    marginBottom: "20px",
    marginLeft:"500px",
  },
  input: {
    padding: "10px",
    width: "250px",
    marginRight: "500px",
  },
  addBtn: {
    padding: " 10px px ",
    cursor: "pointer",
    marginRight:"500px",
  },
  taskItem: {
    display: "flex",
    justifyContent: "space-between",
    width: "300px",
    margin: "10px auto",
    padding: "10px",
    border: "1px solid #ccc",
    borderRadius: "5px",
  },
  deleteBtn: {
    background: "red",
    color: "#fff",
    border: "none",
    padding: "5px 10px",
    cursor: "pointer",
  },
};