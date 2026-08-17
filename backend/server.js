const express = require("express");
const cors = require("cors");
const fs = require("fs");
const path = require("path");

const app = express();

app.use(cors());
app.use(express.json());

const tasksFile = path.join(__dirname, "data", "tasks.json");

const getTasks = () => {
  const data = fs.readFileSync(tasksFile, "utf8");
  return JSON.parse(data);
};

const saveTasks = (tasks) => {
  fs.writeFileSync(tasksFile, JSON.stringify(tasks, null, 2));
};

app.get("/", (req, res) => {
  res.send("TaskFlow backend is working");
});

app.get("/api/tasks", (req, res) => {
  const tasks = getTasks();
  res.json(tasks);
});

app.post("/api/tasks", (req, res) => {
  const tasks = getTasks();

  const newTask = {
    id: Date.now(),
    title: req.body.title,
    completed: false
  };

  tasks.push(newTask);
  saveTasks(tasks);

  res.status(201).json(newTask);
});

app.put("/api/tasks/:id", (req, res) => {
  const tasks = getTasks();
  const id = Number(req.params.id);

  const task = tasks.find((task) => task.id === id);

  if (!task) {
    return res.status(404).json({
      message: "Task not found"
    });
  }

  task.completed = !task.completed;

  saveTasks(tasks);

  res.json(task);
});

app.delete("/api/tasks/:id", (req, res) => {
  const tasks = getTasks();
  const id = Number(req.params.id);

  const updatedTasks = tasks.filter((task) => task.id !== id);

  saveTasks(updatedTasks);

  res.json({
    message: "Task deleted"
  });
});

const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});