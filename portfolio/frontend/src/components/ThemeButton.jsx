import { useTheme } from "../context/ThemeContext";

export default function ThemeButton() {
  const { toggleTheme } = useTheme();

  return (
    <button
      onClick={() => {
        // Cycle themes
        const keys = ["neobrutalism", "macos", "superMario", "pixelPaper", "retroUI"];
        const currentIndex = keys.findIndex((k) => window.currentTheme === k);
        const nextTheme = keys[(currentIndex + 1) % keys.length];
        window.currentTheme = nextTheme;
        toggleTheme(nextTheme);
      }}
      className="px-3 py-1 bg-gray-300 border rounded hover:bg-gray-400"
    >
      🎨 Toggle Theme
    </button>
  );
}
