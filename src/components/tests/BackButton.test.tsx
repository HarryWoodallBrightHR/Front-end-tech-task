import { describe, it, expect } from "vitest";
import { render, screen } from "@testing-library/react";
import BackButton from "../BackButton";
import type { FolderItem } from "../../types";

const previousFolder: FolderItem = {
  index: 0,
  name: "Documents",
  type: "folder",
  children: [],
};

describe("BackButton component", () => {
  it("renders when previous folder exists", () => {
    render(<BackButton previousFolder={previousFolder} />);
    expect(screen.getAllByRole("button").length).toBe(1);
  });

  it("does not render when previous folder does not exist", () => {
    render(<BackButton />);
    expect(screen.queryByRole("button")).not.toBeInTheDocument();
  });
});
