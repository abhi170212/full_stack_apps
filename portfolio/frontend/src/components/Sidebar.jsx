import { folders } from "../data/folders";

export default function Sidebar({ onOpenFolder }) {
  return (
    <div className="w-48 bg-black/10 h-full flex flex-wrap p-4 gap-4">
      {folders.map((folder) => (
        <div
          key={folder.id}
          onDoubleClick={() => onOpenFolder(folder)}
          className="flex flex-col items-center justify-center w-20 cursor-pointer hover:scale-105 transition"
        >
          <div className="text-4xl">{folder.icon}</div>
          <span className="text-xs mt-1">{folder.name}</span>
        </div>
      ))}
    </div>
  );
}
