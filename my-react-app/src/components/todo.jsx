import React, { useState } from "react";

export default function TodoList() {
  const [task, setTask] = useState("");
  const [todos, setTodos] = useState([]);

  const addTodo = () => {
    if (task.trim() === "") return;
    setTodos([...todos, { text: task, done: false }]);
    setTask("");
  };

  const toggleTodo = (index) => {
    const newTodos = [...todos];
    newTodos[index].done = !newTodos[index].done;
    setTodos(newTodos);
  };

  return (
    <div className="flex flex-col justify-center mx-auto p-8">
      <h2 className="text-3xl">Todo List</h2>
      <input
        type="text"
        placeholder="Enter task"
        value={task}
        onChange={(e) => setTask(e.target.value)}
      />
      <button onClick={addTodo}>Add</button>

      <ul>
        {todos.map((t, i) => (
          <li key={i}>
            <span
              style={{
                textDecoration: t.done ? "line-through" : "none",
                cursor: "pointer",
              }}
              onClick={() => toggleTodo(i)}
            >
              {t.text}
            </span>
          </li>
        ))}
      </ul>
    </div>
  );
}
