import { useEffect, useState } from "react";
import "./App.css";

import Task from "./components/Task";

import {
  getTasks,
  addTask,
  toggleTask,
  deleteTask
} from "./services/api";

function App() {
  const [tasks, setTasks] = useState([]);
  const [title, setTitle] = useState("");

  const loadTasks = async () => {
    const data = await getTasks();
    setTasks(data);
  };

  useEffect(() => {
    loadTasks();
  }, []);

  const handleAddTask = async () => {
    if (!title.trim()) {
      return;
    }

    await addTask(title);

    setTitle("");

    loadTasks();
  };

  const handleToggle = async (id) => {
    await toggleTask(id);

    loadTasks();
  };

  const handleDelete = async (id) => {
    await deleteTask(id);

    loadTasks();
  };

  return (
    <div className="App">
      <h1>TaskFlow</h1>

      <p>Task Management Application</p>

      <div className="add-task">
        <input
          type="text"
          placeholder="Enter a task"
          value={title}
          onChange={(event) => setTitle(event.target.value)}
        />

        <button onClick={handleAddTask}>
          Add Task
        </button>
      </div>

      <div className="tasks">
        {tasks.map((task) => (
          <Task
            key={task.id}
            task={task}
            onToggle={handleToggle}
            onDelete={handleDelete}
          />
        ))}
      </div>
    </div>
  );
}

export default App;