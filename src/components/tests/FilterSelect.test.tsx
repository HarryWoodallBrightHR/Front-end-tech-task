import { describe, it, expect, vi } from "vitest";
import { fireEvent, render, screen } from "@testing-library/react";
import FilterSelect from "../FilterSelect";

describe("FilterSelect component", () => {
  it("renders when previous folder exists", () => {
    render(<FilterSelect onChange={() => {}} />);

    const select = screen.getByTestId("filter-select");
    const options = screen.getAllByRole("option");

    expect(select).toBeInTheDocument();
    expect(options).toHaveLength(3);
    expect(options.map((opt) => opt.textContent)).toEqual([
      "None",
      "Name",
      "Date",
    ]);
  });

  it("calls onChange with correct value when option is selected", () => {
    const handleChange = vi.fn();
    render(<FilterSelect onChange={handleChange} />);

    const select = screen.getByRole("combobox");
    fireEvent.change(select, { target: { value: "name" } });

    expect(handleChange).toHaveBeenCalledWith("name");
  });
});
