
import { useEffect, useState } from "react";

const message = "WELCOME TO MY WORKSPACE";

export default function LaptopTyping() {
  const [visible, setVisible] = useState(0);

  useEffect(() => {
    if (visible >= message.length) return;

    const timer = setTimeout(() => {
      setVisible((current) => current + 1);
    }, 90);

    return () => clearTimeout(timer);
  }, [visible]);

  return (
    <div className="laptop-typing-overlay">
      <h2 className="laptop-typing-text">
        {message.slice(0, visible)}
        <span className="laptop-typing-cursor">_</span>
      </h2>
    </div>
  );
}
