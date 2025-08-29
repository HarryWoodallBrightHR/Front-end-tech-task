type FolderType = "folder";
type FileType = "pdf" | "csv" | "doc";

export interface NodeItem {
  type: FolderType | FileType;
  index: number;
  name: string;
}

export interface FolderItem extends NodeItem {
  type: FolderType;
  children: NodeItem[];
  PreviousFolder?: FolderItem | null;
}

export interface FileItem extends NodeItem {
  type: FileType;
  added: string;
}

export type Filter = "none" | "name" | "date";
