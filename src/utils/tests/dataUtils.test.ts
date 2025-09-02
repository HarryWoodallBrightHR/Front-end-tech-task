import { describe, expect, it } from "vitest";
import type { FileItem, FolderItem, NodeItem } from "../../types";
import { itemsInFolder, mapToFolder } from "../dataUtilts";

describe("MapToFolder function", () => {
  it("maps files to folder", () => {
    const files: NodeItem[] = [
      { index: 0, name: "File 1", type: "doc", added: "01/01/01" },
      { index: 1, name: "File 2", type: "pdf", added: "02/02/02" },
      { index: 2, name: "File 3", type: "csv", added: "03/03/03" },
    ];
    const name = "FolderName";

    const result = mapToFolder(name, files);

    expect(result.name).toBe(name);

    expect(result.children.length).toBe(files.length);
    expect(result.children[0].name).toBe("File 1");
    expect(result.children[0].index).toBe(0);

    expect(result.children[1].name).toBe("File 2");
    expect(result.children[1].index).toBe(1);

    expect(result.children[2].name).toBe("File 3");
    expect(result.children[2].index).toBe(2);
  });

  it("maps previous folder", () => {
    const previousFolder: FolderItem = {
      name: "Previous",
      type: "folder",
      children: [],
      PreviousFolder: null,
      index: 0,
    };

    const name = "FolderName";

    const result = mapToFolder(name, [], previousFolder);

    expect(result.name).toBe(name);
    expect(result.PreviousFolder).toBe(previousFolder);
  });

  it("maps folders to folder", () => {
    const folders: NodeItem[] = [
      { index: 0, name: "Folder 1", type: "folder", children: [] },
    ];
    const name = "FolderName";

    const result = mapToFolder(name, folders);

    expect(result.name).toBe(name);

    expect(result.children.length).toBe(1);

    const folder = result.children[0] as FolderItem;
    expect(folder.name).toBe("Folder 1");
    expect(folder.index).toBe(0);
    expect(folder.PreviousFolder).toBe(result);
  });
});

describe("itemsInFolder function", () => {
  const defaultFolder: FolderItem = {
    name: "Folder Name",
    type: "folder",
    children: [
      { index: 0, name: "B file", type: "doc", added: "03/01/2025" },
      { index: 1, name: "Folder", type: "folder", children: [] },
      { index: 2, name: "A file", type: "pdf", added: "02/02/2025" },
      { index: 3, name: "C file", type: "csv", added: "01/01/2025" },
    ] as FileItem[],
    PreviousFolder: null,
    index: 0,
  };

  it("returns empty array for folder with no children", () => {
    const folder: FolderItem = {
      name: "Folder Name",
      type: "folder",
      children: [],
      PreviousFolder: null,
      index: 0,
    };

    const result = itemsInFolder(folder);

    expect(result).toEqual([]);
  });

  it("returns all items with no filter or search query", () => {
    const result = itemsInFolder(defaultFolder);

    expect(result.length).toEqual(4);
  });

  it("returns all items in order with date filter", () => {
    const result = itemsInFolder(defaultFolder, "date");

    expect(result.length).toEqual(4);

    const files = result.slice(0, 3) as FileItem[];
    expect(files[0].added).toEqual("01/01/2025");
    expect(files[1].added).toEqual("02/02/2025");
    expect(files[2].added).toEqual("03/01/2025");

    expect(result[3].name).toEqual("Folder");
  });

  it("returns all items in order with name filter", () => {
    const result = itemsInFolder(defaultFolder, "name");

    expect(result.length).toEqual(4);

    expect(result[0].name).toEqual("A file");
    expect(result[1].name).toEqual("B file");
    expect(result[2].name).toEqual("C file");
    expect(result[3].name).toEqual("Folder");
  });

  it("returns filtered items by search query", () => {
    const result = itemsInFolder(defaultFolder, undefined, "file");

    expect(result.length).toEqual(3);

    expect(result[0].name).toEqual("B file");
    expect(result[1].name).toEqual("A file");
    expect(result[2].name).toEqual("C file");
  });
});
