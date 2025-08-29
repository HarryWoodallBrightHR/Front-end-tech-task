import { describe, it, expect } from "vitest";
import { render, screen } from "@testing-library/react";
import File from "../File";
import type { FileItem } from "../../types";

const testFile: FileItem = {
  index: 0,
  name: "Documents",
  type: "pdf",
  added: "01/01/2025",
};

describe("File component", () => {
  it("renders details of file", () => {
    render(<File file={testFile} />);

    expect(screen.getByText(testFile.name)).toBeInTheDocument();
    expect(screen.getByText(testFile.added)).toBeInTheDocument();
  });
});
