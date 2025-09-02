import React, { useState } from "react";
import { Rnd } from "react-rnd";
import { X, Minus, Maximize2 } from "lucide-react";

const folders = [
  "About",
  "Skills",
  "Projects",
  "Socials",
  "Documents",
  "Contact",
  "Hobbies",
];

export default function App() {
  const [windows, setWindows] = useState([]);
  const [zIndexCounter, setZIndexCounter] = useState(1);
  const [theme, setTheme] = useState("neo"); // "neo" or "mario"

  const openWindow = (folder) => {
    const id = Date.now();
    setWindows([
      ...windows,
      {
        id,
        folder,
        zIndex: zIndexCounter + 1,
        minimized: false,
        maximized: false,
      },
    ]);
    setZIndexCounter(zIndexCounter + 1);
  };

  const bringToFront = (id) => {
    const maxZ = Math.max(...windows.map((w) => w.zIndex));
    setWindows(
      windows.map((w) =>
        w.id === id ? { ...w, zIndex: maxZ + 1 } : w
      )
    );
    setZIndexCounter(maxZ + 1);
  };

  const closeWindow = (id) => {
    setWindows(windows.filter((w) => w.id !== id));
  };

  const toggleTheme = () => {
    setTheme(theme === "neo" ? "mario" : "neo");
  };

  return (
    <div
      className={`min-h-screen p-6 ${
        theme === "neo"
          ? "bg-yellow-100"
          : "bg-gradient-to-r from-red-400 to-yellow-300"
      }`}
    >
      {/* Toggle Theme Button */}
      <button
        onClick={toggleTheme}
        className={`px-4 py-2 rounded-xl mb-4 ${
          theme === "neo"
            ? "bg-black text-white border-4 border-pink-500 shadow-lg"
            : "bg-blue-600 text-yellow-300 border-4 border-red-700 font-mono"
        }`}
      >
        {theme === "neo" ? "Switch to Mario 🎮" : "Switch to Neo 🏗️"}
      </button>

      {/* Folders */}
      <div className="flex flex-wrap gap-4">
        {folders.map((folder) => (
          <button
            key={folder}
            onClick={() => openWindow(folder)}
            className={`p-4 rounded-xl cursor-pointer transition-all ${
              theme === "neo"
                ? "bg-white border-4 border-black shadow-lg hover:translate-y-1"
                : "bg-red-500 border-4 border-yellow-300 text-white font-mono hover:scale-105"
            }`}
          >
            📁 {folder}
          </button>
        ))}
      </div>

      {/* Windows */}
      {windows.map((win) => (
        <Rnd
          key={win.id}
          default={{
            x: 100,
            y: 100,
            width: 300,
            height: 200,
          }}
          minWidth={200}
          minHeight={150}
          bounds="window"
          style={{
            zIndex: win.zIndex,
            position: "absolute",
          }}
          onDragStart={() => bringToFront(win.id)}
          onResizeStart={() => bringToFront(win.id)}
        >
          <div
            className={`flex flex-col h-full ${
              theme === "neo"
                ? "bg-white border-4 border-black shadow-lg"
                : "bg-blue-200 border-4 border-red-600 font-mono"
            }`}
          >
            {/* Title Bar */}
            <div
              className={`flex justify-between items-center px-2 py-1 cursor-move ${
                theme === "neo"
                  ? "bg-pink-300 border-b-4 border-black"
                  : "bg-red-500 text-yellow-200 border-b-4 border-yellow-300"
              }`}
              onMouseDown={() => bringToFront(win.id)}
            >
              <span>📂 {win.folder}</span>
              <div className="flex gap-2">
                <button
                  onClick={() => closeWindow(win.id)}
                  className={`px-2 ${
                    theme === "neo"
                      ? "bg-black text-white"
                      : "bg-yellow-300 text-red-700"
                  }`}
                >
                  <X size={14} />
                </button>
              </div>
            </div>

            {/* Content */}
            <div className="flex-1 p-4 overflow-auto">
              <p>
                Welcome to <strong>{win.folder}</strong> folder!
              </p>
            </div>
          </div>
        </Rnd>
      ))}
    </div>
  );
}
