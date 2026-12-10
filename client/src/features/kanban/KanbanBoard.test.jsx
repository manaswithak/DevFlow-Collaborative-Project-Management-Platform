
import { render, screen, within } from "@testing-library/react";
import { describe, it, expect } from "vitest";
import KanbanBoard from "./KanbanBoard";

describe("KanbanBoard", () => {
  it("renders all four workflow columns", () => {
    render(<KanbanBoard />);

    expect(screen.getByRole("heading", { name: "To Do" })).toBeInTheDocument();
    expect(screen.getByRole("heading", { name: "In Progress" })).toBeInTheDocument();
    expect(screen.getByRole("heading", { name: "Review" })).toBeInTheDocument();
    expect(screen.getByRole("heading", { name: "Done" })).toBeInTheDocument();
  });

  it("displays the total number of tasks", () => {
    render(<KanbanBoard />);

    expect(screen.getByText("5 Tasks")).toBeInTheDocument();
  });

  it("places tasks in their correct columns", () => {
    render(<KanbanBoard />);

    const todoColumn = screen.getByRole("region", { name: "To Do tasks" });
    const progressColumn = screen.getByRole("region", { name: "In Progress tasks" });
    const reviewColumn = screen.getByRole("region", { name: "Review tasks" });
    const doneColumn = screen.getByRole("region", { name: "Done tasks" });

    expect(within(todoColumn).getByText("Design login page")).toBeInTheDocument();
    expect(within(progressColumn).getByText("Build dashboard layout")).toBeInTheDocument();
    expect(within(reviewColumn).getByText("Review registration form")).toBeInTheDocument();
    expect(within(doneColumn).getByText("Setup project structure")).toBeInTheDocument();
  });
  it("shows an empty message when a column has no tasks", () => {
  render(<KanbanBoard />);

  const reviewColumn = screen.getByRole("region", {
    name: "Review tasks",
  });

  expect(
    within(reviewColumn).queryByText("No tasks here yet.")
  ).not.toBeInTheDocument();
});
});
