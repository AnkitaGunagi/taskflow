function Task({ task, onToggle, onDelete }) {
  return (
    <div className="task">
      <div>
        <h3>{task.title}</h3>
        <p>{task.completed ? "Completed" : "Pending"}</p>
      </div>

      <button onClick={() => onToggle(task.id)}>
        {task.completed ? "Undo" : "Complete"}
      </button>

      <button onClick={() => onDelete(task.id)}>
        Delete
      </button>
    </div>
  );
}

export default Task;