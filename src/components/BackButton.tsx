import { useContext, type FC } from "react";
import type { FolderItem } from "../types";
import FolderStackContext from "../hooks/useFolderStack";

interface Props {
  previousFolder?: FolderItem | null;
}

const BackButton: FC<Props> = ({ previousFolder }: Props) => {
  const folderStack = useContext(FolderStackContext);

  if (previousFolder) {
    return (
      <button
        data-testid="back-button"
        onClick={() => folderStack.setCurrentFolder(previousFolder)}
        className="bg-zinc-400 hover:bg-zinc-500 text-white text-2xl font-bold px-2 rounded-full"
      >
        🡐
      </button>
    );
  }

  return null;
};

export default BackButton;
