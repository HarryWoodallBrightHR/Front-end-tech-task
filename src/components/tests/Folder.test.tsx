import { render, screen, fireEvent } from "@testing-library/react";
import { describe, it, expect, vi } from "vitest";
import Folder from "../Folder";
import type { FolderItem } from "../../types";
import FolderStackContext from "../../hooks/useFolderStack";
import * as dataUtils from "../../utils/dataUtilts";

describe("Folder component", () => {
  const mockSetCurrentFolder = vi.fn();

  const mockFolder: FolderItem = {
    name: "Documents",
    children: [],
    PreviousFolder: {
      name: "Root",
      children: [],
      PreviousFolder: null,
      type: "folder",
      index: 0,
    },
    type: "folder",
    index: 0,
  };

  it("renders folder name", () => {
    render(
      <FolderStackContext.Provider
        value={{ setCurrentFolder: mockSetCurrentFolder, value: null }}
      >
        <Folder folder={mockFolder} />
      </FolderStackContext.Provider>
    );

    expect(screen.getByTestId("folder-name")).toHaveTextContent("Documents");
  });

  it("calls setCurrentFolder with mapped folder on click", () => {
    const mappedFolder = { name: "MappedDocuments" };
    vi.spyOn(dataUtils, "mapToFolder").mockReturnValue(mappedFolder as any);

    render(
      <FolderStackContext.Provider
        value={{ setCurrentFolder: mockSetCurrentFolder, value: null }}
      >
        <Folder folder={mockFolder} />
      </FolderStackContext.Provider>
    );

    fireEvent.click(screen.getByRole("button"));
    expect(dataUtils.mapToFolder).toHaveBeenCalledWith(
      mockFolder.name,
      mockFolder.children,
      mockFolder.PreviousFolder!
    );
    expect(mockSetCurrentFolder).toHaveBeenCalledWith(mappedFolder);
  });
});
