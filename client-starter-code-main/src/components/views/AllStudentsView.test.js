import React from "react";
import { fireEvent, render, screen } from "@testing-library/react";
import { MemoryRouter } from "react-router-dom";
import AllStudentsView from "./AllStudentsView";

test("search supports reversed names and keeps the matching student ID", () => {
  const students = [
    { id: 3, firstname: "Taylor", lastname: "White" },
    { id: 7, firstname: "Taylor", lastname: "Green" }
  ];
  const deleted = [];
  render(
    <MemoryRouter>
      <AllStudentsView students={students} deleteStudent={id => deleted.push(id)} />
    </MemoryRouter>
  );
  const search = value => fireEvent.change(screen.getByRole("searchbox"), { target: { value } });
  search("  GREEN   tay ");
  expect(screen.getByRole("status").textContent).toBe("Showing 1 of 2");
  fireEvent.click(screen.getByRole("button", { name: "Delete Taylor Green" }));
  expect(deleted[0]).toBe(7);
  search("No match");
  expect(screen.getByRole("status").textContent).toBe("No students match this search.");
  fireEvent.click(screen.getByText("Clear search"));
  expect(screen.getByRole("status").textContent).toBe("Showing 2 of 2");
});
