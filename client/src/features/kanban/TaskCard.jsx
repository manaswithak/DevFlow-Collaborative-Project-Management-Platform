
function TaskCard({ task }) {
  return (
    <article className="task-card">
      <div className="task-card-top">
        <span className={`priority ${task.priority.toLowerCase()}`}>
          {task.priority}
        </span>
        <span className="task-id">#{task.id}</span>
      </div>

      <h3>{task.title}</h3>

      <p>{task.description}</p>

      <div className="task-card-footer">
        <span className="assignee" aria-label={`Assigned to ${task.assignee}`}>
          {task.assignee}
        </span>
      </div>
    </article>
  );
}

export default TaskCard;
