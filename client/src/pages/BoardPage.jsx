
import KanbanBoard from "../features/kanban/KanbanBoard";

function BoardPage() {
  return (
    <div className="board-page">
      <header className="board-nav">
        <a href="/" className="brand">DevFlow</a>
        <span>Team Workspace</span>
      </header>

      <KanbanBoard />
    </div>
  );
}

export default BoardPage;
