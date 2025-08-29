import { render, screen } from "@testing-library/react";
import { describe, it, expect } from "vitest";
import NodeGrid from "../NodeGrid";
import type { FileItem, Filter, FolderItem } from "../../types";

const file1: FileItem = {
  index: 0,
  name: "A file",
  type: "pdf",
  added: "03/01/2025",
};

const file2: FileItem = {
  index: 1,
  name: "C file",
  type: "pdf",
  added: "02/01/2025",
};

const file3: FileItem = {
  index: 2,
  name: "B file",
  type: "pdf",
  added: "01/01/2025",
};

const folder: FolderItem = {
  name: "Root",
  type: "folder",
  children: [file1, file2, file3],
  PreviousFolder: null,
  index: 0,
};

const filter: Filter = "none";
const searchQuery = "";

describe("NodeGrid component", () => {
  it("renders corretly", () => {
    render(
      <NodeGrid folder={folder} filter={filter} searchQuery={searchQuery} />
    );

    expect(screen.getByText(folder.name)).toBeInTheDocument();

    const list = screen.getByTestId("node-grid-list");
    expect(list.children.length).toBe(folder.children.length);

    // Make sure these are the right order.
    expect(list.children[0]).toHaveTextContent("A file");
    expect(list.children[1]).toHaveTextContent("C file");
    expect(list.children[2]).toHaveTextContent("B file");
  });

  it("renders correctly with filter", () => {
    render(<NodeGrid folder={folder} filter={filter} searchQuery={"C file"} />);

    expect(screen.getByText(folder.name)).toBeInTheDocument();

    const list = screen.getByTestId("node-grid-list");
    expect(list.children.length).toBe(1);

    // Make sure these are the right order.
    expect(list.children[0]).toHaveTextContent("C file");
  });

  it("renders correctly with name filter", () => {
    render(
      <NodeGrid folder={folder} filter={"name"} searchQuery={searchQuery} />
    );

    expect(screen.getByText(folder.name)).toBeInTheDocument();

    const list = screen.getByTestId("node-grid-list");
    expect(list.children.length).toBe(3);

    // Make sure these are the right order.
    expect(list.children[0]).toHaveTextContent("A file");
    expect(list.children[1]).toHaveTextContent("B file");
    expect(list.children[2]).toHaveTextContent("C file");
  });

  it("renders correctly with name filter", () => {
    render(
      <NodeGrid folder={folder} filter={"date"} searchQuery={searchQuery} />
    );

    expect(screen.getByText(folder.name)).toBeInTheDocument();

    const list = screen.getByTestId("node-grid-list");
    expect(list.children.length).toBe(3);

    // Make sure these are the right order.
    expect(list.children[0]).toHaveTextContent("B file");
    expect(list.children[1]).toHaveTextContent("C file");
    expect(list.children[2]).toHaveTextContent("A file");
  });
});
