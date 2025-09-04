import type { FC } from "react";
import type { Filter } from "../types";
import { FILTER_OPTIONS } from "../constants/fileConstants";

interface FilterSelectProps {
  onChange: (filter: Filter) => void;
}

const FilterSelect: FC<FilterSelectProps> = ({ onChange }) => {
  return (
    <div
      className="flex flex-row items-center gap-2"
      data-testid="filter-select"
    >
      <label htmlFor="filter-select" className="mb-0">
        Filter by:
      </label>
      <select
        id="filter-select"
        className="border rounded px-2 py-1"
        onChange={(e) => onChange(e.target.value as Filter)}
      >
        <option value={FILTER_OPTIONS[0]}>None</option>
        <option value={FILTER_OPTIONS[1]}>Name</option>
        <option value={FILTER_OPTIONS[2]}>Date</option>
      </select>
    </div>
  );
};

export default FilterSelect;
