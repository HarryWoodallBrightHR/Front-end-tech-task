import type { FC } from "react";
import type { FileItem, FolderItem, NodeItem } from "../types";
import File from "./File";
import Folder from "./Folder";

interface Props {
  item: NodeItem;
}

const Node: FC<Props> = ({ item }: Props) => {
  if (item.type === "folder") return <Folder folder={item as FolderItem} />;

  return <File file={item as FileItem} />;
};

export default Node;
