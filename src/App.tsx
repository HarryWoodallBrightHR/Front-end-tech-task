import { useState } from "react";
import NodeGrid from "./components/NodeGrid";
import type { Filter, FolderItem, NodeItem } from "./types";
import data from "./assets/data.json";
import { mapToFolder } from "./utils/dataUtilts";
import FolderStackContext from "./hooks/useFolderStack";
import BackButton from "./components/BackButton";
import FilterSelect from "./components/FilterSelect";
import SearchBar from "./components/SearchBar";

function App() {
  const nodes = data as unknown as NodeItem[];
  const [currentFolder, setCurrentFolder] = useState<FolderItem>(
    mapToFolder("root", nodes)
  );

  const [currentFilter, setCurrentFilter] = useState<Filter>("none");
  const [searchQuery, setSearchQuery] = useState<string>("");

  return (
    <div className="m-8">
      <FolderStackContext value={{ value: currentFolder, setCurrentFolder }}>
        <h1 className="text-3xl font-bold underline">Documents</h1>
        <div className="m-4">
          <div className="bg-gray-100 h-12 align-middle justify-between flex items-center px-4 rounded-lg gap-3">
            <div className="flex flex-row gap-3">
              <BackButton previousFolder={currentFolder.PreviousFolder} />
              <FilterSelect onChange={setCurrentFilter} />
            </div>

            <SearchBar onChange={setSearchQuery} />
          </div>
          <NodeGrid
            folder={currentFolder}
            filter={currentFilter}
            searchQuery={searchQuery}
          />
        </div>
      </FolderStackContext>
    </div>
  );
}

export default App;
