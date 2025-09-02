type FolderType = "folder";

const validFileTypes = ["pdf", "csv", "doc", "mov"] as const;
export type FileType = (typeof validFileTypes)[number];

interface BaseItem {
  index: number;
  name: string;
}

export interface FolderItem extends BaseItem {
  type: FolderType;
  children: NodeItem[];
  PreviousFolder?: FolderItem | null;
}

export interface FileItem extends BaseItem {
  type: FileType;
  added: string;
}

export type NodeItem = FolderItem | FileItem;
export type Filter = "none" | "name" | "date";

export type RawData = {
  type: string;
  name: string;
  added?: string;
  children?: RawDataChild[];
};

export type RawDataChild = {
  type: string;
  name: string;
  added?: string;
  children?: RawDataChild[];
};

export function isValidFileType(type: string): type is FileType {
  return validFileTypes.includes(type as FileType);
}

export function isFile(item: NodeItem | RawData): item is FileItem {
  return item.type !== "folder";
}

export function isFolder(item: NodeItem | RawData): item is FolderItem {
  return item.type === "folder";
}
