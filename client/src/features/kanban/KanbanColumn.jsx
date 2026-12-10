
import TaskCard from "./TaskCard";

function KanbanColumn({ title, status, tasks }) {
  const columnTasks = tasks.filter(
    (task) => task.status === status
  );

  return (
    <section className="kanban-column" aria-label={`${title} tasks`}>
      <div className="column-header">
        <h2>{title}</h2>
        <span className="task-count">{columnTasks.length}</span>
      </div>

      <div className="task-list">
        {columnTasks.length > 0 ? (
          columnTasks.map((task) => (
            <TaskCard key={task.id} task={task} />
          ))
        ) : (
          <p className="empty-message">No tasks here yet.</p>
        )}
      </div>
    </section>
  );
}

export default KanbanColumn;
