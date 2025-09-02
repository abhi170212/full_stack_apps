import { useState } from "react";
import { useTheme } from "../context/ThemeContext";
import Sidebar from "../components/Sidebar";
import WindowManager from "../components/WindowManager";
import ThemeButton from "../components/ThemeButton";

export default function MacLayout() {
  const { theme } = useTheme();
  const [openWindows, setOpenWindows] = useState([]);

  const handleOpenFolder = (folder) => {
    if (!openWindows.find((w) => w.id === folder.id)) {
      setOpenWindows([...openWindows, folder]);
    }
  };

  return (
    <div className={`${theme.bg} ${theme.text} h-screen w-screen flex`}>
      {/* Sidebar */}
      <Sidebar onOpenFolder={handleOpenFolder} />

      {/* Main Area */}
      <div className="flex-1 relative">
        {/* Theme Toggle in Top Right */}
        <div className="absolute top-2 right-2">
          <ThemeButton />
        </div>

        {/* Windows */}
        <WindowManager openWindows={openWindows} setOpenWindows={setOpenWindows} />
      </div>
    </div>
  );
}
