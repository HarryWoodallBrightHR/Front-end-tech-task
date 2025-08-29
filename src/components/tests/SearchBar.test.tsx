import { fireEvent, render, screen } from "@testing-library/react";
import { describe, it, expect, vi } from "vitest";
import SearchBar from "../SearchBar";

describe("SearchBar component", () => {
  it("renders a file, when type is not folder", () => {
    render(<SearchBar onChange={() => {}} />);

    expect(screen.getByTestId("search-bar")).toBeInTheDocument();
  });

  it("renders a file, when type is not folder", () => {
    const handleChange = vi.fn();
    render(<SearchBar onChange={handleChange} />);

    const searchBar = screen.getByTestId("search-bar");
    fireEvent.change(searchBar, { target: { value: "test" } });

    expect(handleChange).toHaveBeenCalledWith("test");
  });
});
