import type { FileItem, Filter, FolderItem, NodeItem } from "../types";

export function mapToFolder(
  name: string,
  data: NodeItem[],
  previousFolder?: FolderItem
) {
  const root: FolderItem = {
    type: "folder",
    name: name,
    index: 0,
    children: [],
    PreviousFolder: previousFolder ? previousFolder : null,
  };

  data.forEach((item, index) => {
    if (item.type === "folder") {
      const subFolder = item as FolderItem;
      subFolder.index = index;
      subFolder.PreviousFolder = root;
      root.children.push(subFolder);
    } else {
      const file = item as FileItem;
      file.index = index;
      root.children.push(file);
    }
  });

  return root;
}

export function itemsInFolder(
  folder: FolderItem,
  filter?: Filter,
  searchQuery?: string
): NodeItem[] {
  let base = [...(folder.children || [])];

  if (searchQuery !== undefined && searchQuery !== "") {
    base = base.filter((x) =>
      x.name.toLowerCase().includes(searchQuery.toLowerCase())
    );
  }

  if (!filter) {
    return base.sort((a, b) => a.index - b.index);
  }

  switch (filter) {
    case "name":
      return base.sort((a, b) => a.name.localeCompare(b.name));
    case "date":
      return sortByDate(base);
    default:
      return base.sort((a, b) => a.index - b.index);
  }
}

function sortByDate(items: NodeItem[]) {
  const files = items.filter((x) => x.type !== "folder") as FileItem[];
  const folders = items.filter((x) => x.type === "folder");

  const sortedFiles = files.sort((a, b) => {
    const fileA = a as FileItem;
    const fileB = b as FileItem;
    return new Date(fileA.added).getTime() - new Date(fileB.added).getTime();
  });

  return [...sortedFiles, ...folders];
}
