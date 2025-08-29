import { render, screen } from "@testing-library/react";
import { describe, it, expect } from "vitest";
import Node from "../Node";

describe("Node component", () => {
  it("renders a file, when type is not folder", () => {
    render(<Node item={{ index: 0, name: "File", type: "doc" }} />);

    expect(screen.getByTestId("file")).toBeInTheDocument();
  });

  it("renders a folder, when type is folder", () => {
    render(<Node item={{ index: 0, name: "File", type: "folder" }} />);

    expect(screen.getByTestId("folder")).toBeInTheDocument();
  });
});
