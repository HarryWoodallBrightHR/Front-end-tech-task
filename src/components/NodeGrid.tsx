import { type FC } from "react";
import type { Filter, FolderItem } from "../types";
import Node from "./Node";
import { itemsInFolder } from "../utils/dataUtilts";

interface Props {
  folder: FolderItem;
  filter: Filter;
  searchQuery: string;
}

const NodeGrid: FC<Props> = ({ folder, filter, searchQuery }) => {
  return (
    <div data-testid="node-grid">
      <h2
        className="text-xl font-bold my-3"
        data-testid="node-grid-folder-name"
      >
        {folder.name}
      </h2>
      <ul className="flex gap-5" data-testid="node-grid-list">
        {itemsInFolder(folder, filter, searchQuery).map((x, index) => (
          <li key={`${x.name}_${index}`}>
            <Node item={x} />
          </li>
        ))}
      </ul>
    </div>
  );
};

export default NodeGrid;
