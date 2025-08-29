import type { FC } from "react";
import type { FileItem } from "../types";

interface Props {
  file: FileItem;
}

const File: FC<Props> = ({ file }: Props) => {
  return (
    <div className="flex flex-col items-center gap-3" data-testid="file">
      <span className="text-8xl">📄</span>
      <div className="flex flex-col">
        <span data-testid="file-name">{file.name}</span>
        <span data-testid="file-added" className="text-gray-500">
          {file.added}
        </span>
      </div>
    </div>
  );
};

export default File;
