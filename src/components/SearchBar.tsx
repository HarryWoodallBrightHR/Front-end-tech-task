import type { FC } from "react";

interface Props {
  onChange: (query: string) => void;
}

const SearchBar: FC<Props> = ({ onChange: setQuery }) => {
  return (
    <input
      data-testid="search-bar"
      className="border rounded px-2 py-1"
      name="myInput"
      prefix="Search: "
      placeholder="Search..."
      onChange={(e) => setQuery(e.target.value)}
    />
  );
};

export default SearchBar;
