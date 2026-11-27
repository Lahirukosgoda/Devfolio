
const snippets = [
  "const app = () => {}",
  "</>",
  "01010101",
  "function explore()",
  "return true;",
  "import React",
  "console.log('Ready')",
  "{ projects }",
  "npm run dev",
  "=>",
  "[]",
  "11001010",
];

export default function FloatingCode() {
  return (
    <div className="workspace-code-rain" aria-hidden="true">
      {snippets.map((text, index) => (
        <span
          key={index}
          className="workspace-code-particle"
          style={{
            left: `${4 + index * 8}%`,
            animationDelay: `${-index * 0.65}s`,
            animationDuration: `${5 + (index % 4)}s`,
          }}
        >
          {text}
        </span>
      ))}
    </div>
  );
}
