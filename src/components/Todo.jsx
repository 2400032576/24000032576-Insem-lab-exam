import React, { useState } from "react";

const Todo = () => {
  const [task, setTask] = useState("");
  const [tasks, setTasks] = useState([]);

  const addTask = () => {
    if (task.trim() !== "") {
      setTasks([...tasks, { name: task, completed: false }]);
      setTask("");
    }
  };

  const markCompleted = (index) => {
    const newTasks = [...tasks];
    newTasks[index].completed = true;
    setTasks(newTasks);
  };

  const markNotCompleted = (index) => {
    const newTasks = [...tasks];
    newTasks[index].completed = false;
    setTasks(newTasks);
  };

  return (
    <div style={{ textAlign: "center", fontFamily: "Arial" }}>
      <h1 style={{ backgroundColor: "red", padding: "10px" }}>
        EMPLOYEE TO-DO LIST
      </h1>
      <div>
        <input
          type="text"
          value={task}
          onChange={(e) => setTask(e.target.value)}
          placeholder="Enter task"
        />
        <button onClick={addTask}>ADD</button>
      </div>
      <div style={{ marginTop: "20px" }}>
        {tasks.map((t, index) => (
          <div key={index} style={{ marginBottom: "15px" }}>
            <div>
              {index + 1}. {t.name}{" "}
              <span style={{ color: t.completed ? "green" : "red" }}>
                {t.completed ? "Completed " : "Not Completed"}
              </span>
            </div>
            <div style={{ marginTop: "5px" }}>
              <button onClick={() => markCompleted(index)}>Completed</button>
              <button onClick={() => markNotCompleted(index)}>
                Not Completed
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Todo;
