import { createContext } from "react";
import type { FolderItem } from "../types";

type FolderStackContextType = {
  value: FolderItem | null;
  setCurrentFolder: (folderName: FolderItem) => void;
};

const folderStackContext = createContext<FolderStackContextType>({
  value: null,
  setCurrentFolder: () => {},
});

export default folderStackContext;
