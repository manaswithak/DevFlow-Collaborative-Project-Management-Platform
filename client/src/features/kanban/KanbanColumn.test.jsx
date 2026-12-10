
import { render, screen } from "@testing-library/react";
import { describe, it, expect } from "vitest";
import KanbanColumn from "./KanbanColumn";

describe("KanbanColumn", () => {
  it("shows an empty message when there are no tasks", () => {
    render(
      <KanbanColumn
        title="To Do"
        status="TODO"
        tasks={[]}
      />
    );

    expect(screen.getByText("No tasks here yet.")).toBeInTheDocument();
  });
});
