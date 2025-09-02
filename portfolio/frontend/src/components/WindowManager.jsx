import { useState } from "react";
import Window from "./Window";

export default function WindowManager({ openWindows, setOpenWindows }) {
  const [focusId, setFocusId] = useState(null);

  const closeWindow = (id) => {
    setOpenWindows(openWindows.filter((w) => w.id !== id));
  };

  return (
    <>
      {openWindows.map((win) => (
        <Window
          key={win.id}
          id={win.id}
          title={win.name}
          content={<div>{win.name} Content goes here</div>}
          onClose={closeWindow}
          onFocus={setFocusId}
          isFocused={focusId === win.id}
        />
      ))}
    </>
  );
}
