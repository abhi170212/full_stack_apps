import { useState } from "react";

export default function Window({ id, title, content, onClose, onFocus, isFocused }) {
  const [position, setPosition] = useState({ x: 200, y: 100 });
  const [size, setSize] = useState({ width: 400, height: 300 });
  const [isMaximized, setIsMaximized] = useState(false);
  const [isMinimized, setIsMinimized] = useState(false);

  const handleDrag = (e) => {
    if (isMaximized || isMinimized) return;
    const offsetX = e.clientX - position.x;
    const offsetY = e.clientY - position.y;

    const move = (ev) => {
      setPosition({ x: ev.clientX - offsetX, y: ev.clientY - offsetY });
    };

    const stop = () => {
      window.removeEventListener("mousemove", move);
      window.removeEventListener("mouseup", stop);
    };

    window.addEventListener("mousemove", move);
    window.addEventListener("mouseup", stop);
  };

  const handleResize = (e, dir) => {
    if (isMaximized || isMinimized) return;

    const resize = (ev) => {
      let { width, height } = size;
      let { x, y } = position;

      if (dir.includes("right")) width = ev.clientX - x;
      if (dir.includes("bottom")) height = ev.clientY - y;
      if (dir.includes("left")) {
        const newX = ev.clientX;
        width = width + (x - newX);
        x = newX;
      }
      if (dir.includes("top")) {
        const newY = ev.clientY;
        height = height + (y - newY);
        y = newY;
      }

      setSize({ width, height });
      setPosition({ x, y });
    };

    const stop = () => {
      window.removeEventListener("mousemove", resize);
      window.removeEventListener("mouseup", stop);
    };

    window.addEventListener("mousemove", resize);
    window.addEventListener("mouseup", stop);
  };

  return (
    <div
      style={{
        position: "absolute",
        top: isMinimized ? "-9999px" : position.y,
        left: position.x,
        width: isMaximized ? "100%" : size.width,
        height: isMaximized ? "100%" : size.height,
        zIndex: isFocused ? 999 : 1,
      }}
      className="border border-gray-400 shadow-lg bg-white rounded-md overflow-hidden"
      onMouseDown={() => onFocus(id)}
    >
      {/* Title Bar */}
      <div
        className="flex items-center justify-between px-2 h-8 bg-gray-200 cursor-move"
        onMouseDown={handleDrag}
      >
        <div className="flex space-x-2">
          <button onClick={() => onClose(id)} className="w-3 h-3 rounded-full bg-red-500" />
          <button onClick={() => setIsMinimized(!isMinimized)} className="w-3 h-3 rounded-full bg-yellow-500" />
          <button onClick={() => setIsMaximized(!isMaximized)} className="w-3 h-3 rounded-full bg-green-500" />
        </div>
        <span className="text-sm">{title}</span>
      </div>

      {/* Content */}
      <div className="p-4 h-full overflow-auto">{content}</div>

      {/* Resizers */}
      {["top", "right", "bottom", "left"].map((dir) => (
        <div
          key={dir}
          onMouseDown={(e) => handleResize(e, dir)}
          className={`absolute ${
            dir === "top" ? "top-0 left-0 w-full h-1 cursor-n-resize" :
            dir === "bottom" ? "bottom-0 left-0 w-full h-1 cursor-s-resize" :
            dir === "left" ? "left-0 top-0 h-full w-1 cursor-w-resize" :
            "right-0 top-0 h-full w-1 cursor-e-resize"
          }`}
        />
      ))}
    </div>
  );
}
