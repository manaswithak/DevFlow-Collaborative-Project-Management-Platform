
import { useState } from "react";
import { mockTasks } from "./mockTasks";
import KanbanColumn from "./KanbanColumn";

const columns = [
  { title: "To Do", status: "TODO" },
  { title: "In Progress", status: "IN_PROGRESS" },
  { title: "Review", status: "REVIEW" },
  { title: "Done", status: "DONE" },
];

function KanbanBoard() {
  const [tasks] = useState(mockTasks);

  return (
    <main className="kanban-board">
      <div className="board-heading">
        <div>
          <p className="eyebrow">PROJECT WORKSPACE</p>
          <h1>Task Board</h1>
          <p>Manage your team's tasks in one place.</p>
        </div>

        <span className="board-total">
          {tasks.length} Tasks
        </span>
      </div>

      <div className="kanban-columns">
        {columns.map((column) => (
          <KanbanColumn
            key={column.status}
            title={column.title}
            status={column.status}
            tasks={tasks}
          />
        ))}
      </div>
    </main>
  );
}

export default KanbanBoard;
