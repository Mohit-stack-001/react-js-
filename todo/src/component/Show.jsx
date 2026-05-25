import React, { useContext } from "react";
import UserContext from "../assets/context/UserContext";

function Show() {
  const { user, task, deleteTask } = useContext(UserContext);

  if (!user) return <div>PLEASE TYPE SOMETHING</div>;

  return (
    <div className="text">
      {task.map((task, index) => (
        <div className="taskItem" key={index}>
          <p>{task}</p>
          <button onClick={() => deleteTask(index)}>clear</button>
        </div>
      ))}
    </div>
  );
}

export default Show;