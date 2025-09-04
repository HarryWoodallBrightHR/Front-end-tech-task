import {
  isFile,
  isFolder,
  isValidFileType,
  type Filter,
  type FolderItem,
  type NodeItem,
  type RawData,
} from "../types";

export function mapToFolder(
  name: string,
  data: RawData[],
  previousFolder?: FolderItem
) {
  const root: FolderItem = {
    type: "folder",
    name: name,
    index: 0,
    children: [],
    PreviousFolder: previousFolder ? previousFolder : null,
  };

  const nodes = data.map((x, index) => mapToNode(x, index));

  nodes.forEach((item, index) => {
    if (isFolder(item)) {
      item.index = index;
      item.PreviousFolder = root;
      root.children.push(item);
    } else {
      item.index = index;
      root.children.push(item);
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

function mapToNode(item: RawData, index: number): NodeItem {
  if (item.children) {
    return {
      children: item.children.map((x, index) => mapToNode(x, index)),
      index: index,
      name: item.name,
      type: "folder",
    };
  }

  if (!item.added) {
    throw new Error(`Missing 'added' field for file: ${item.name}`);
  }

  if (!isValidFileType(item.type)) {
    throw new Error(`Invalid file type: ${item.type}`);
  }

  return {
    added: item.added,
    index: index,
    name: item.name,
    type: item.type,
  };
}

function sortByDate(items: NodeItem[]) {
  const files = items.filter((x) => isFile(x));
  const folders = items.filter((x) => isFolder(x));

  const sortedFiles = files.sort((a, b) => {
    const fileA = a;
    const fileB = b;
    return new Date(fileA.added).getTime() - new Date(fileB.added).getTime();
  });

  return [...sortedFiles, ...folders];
}
