import { FILE_TYPES, FILTER_OPTIONS } from "./constants/fileConstants";

type FolderType = "folder";

export type FileType = (typeof FILE_TYPES)[number];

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
export type Filter = (typeof FILTER_OPTIONS)[number];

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
  return FILE_TYPES.includes(type as FileType);
}

export function isFile(item: NodeItem | RawData): item is FileItem {
  return item.type !== "folder";
}

export function isFolder(item: NodeItem | RawData): item is FolderItem {
  return item.type === "folder";
}
