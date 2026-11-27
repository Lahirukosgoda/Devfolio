
import { useEffect, useState } from "react";
import { playTypingSound } from "./typewriterSound";

const kicker = ">_ INTERACTIVE WORKSPACE";
const title = "WELCOME TO MY WORKSPACE";

export default function WorkspaceTyping() {
  const [kickerCount, setKickerCount] = useState(0);
  const [titleCount, setTitleCount] = useState(0);

  useEffect(() => {
    if (kickerCount < kicker.length) {
     const timer = setTimeout(() => {
  playTypingSound();
  setKickerCount((count) => count + 1);
}, 65);

      return () => clearTimeout(timer);
    }

    if (titleCount < title.length) {
     const timer = setTimeout(() => {
  playTypingSound();
  setTitleCount((count) => count + 1);
}, 90);

      return () => clearTimeout(timer);
    }
  }, [kickerCount, titleCount]);

  return (
    <div className="workspace-typewriter">
      <p className="workspace-typewriter-kicker">
        {kicker.slice(0, kickerCount)}
        {kickerCount < kicker.length && (
          <span className="typewriter-cursor">▌</span>
        )}
      </p>

      <h1 className="workspace-typewriter-title">
        {title.slice(0, titleCount)}
        {kickerCount === kicker.length && (
          <span className="typewriter-cursor">_</span>
        )}
      </h1>
    </div>
  );
}
