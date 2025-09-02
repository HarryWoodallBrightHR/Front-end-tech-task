import type { FC } from "react";
import { isFolder, type NodeItem } from "../types";
import File from "./File";
import Folder from "./Folder";

interface Props {
  item: NodeItem;
}

const Node: FC<Props> = ({ item }: Props) => {
  if (isFolder(item)) return <Folder folder={item} />;

  return <File file={item} />;
};

export default Node;
