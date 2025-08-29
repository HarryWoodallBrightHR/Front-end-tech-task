import { useContext, type FC } from "react";
import type { FolderItem } from "../types";
import FolderStackContext from "../hooks/useFolderStack";
import { mapToFolder } from "../utils/dataUtilts";

interface Props {
  folder: FolderItem;
}

const Folder: FC<Props> = ({ folder }: Props) => {
  const folderStack = useContext(FolderStackContext);

  return (
    <div
      className="cursor-pointer hover:bg-gray-200 flex flex-col items-center gap-3"
      role="button"
      data-testid="folder"
      onClick={() => {
        folderStack.setCurrentFolder(
          mapToFolder(folder.name, folder.children, folder.PreviousFolder!)
        );
      }}
    >
      <span className="text-8xl">📁</span>
      <span data-testid="folder-name">{folder.name}</span>
    </div>
  );
};

export default Folder;
