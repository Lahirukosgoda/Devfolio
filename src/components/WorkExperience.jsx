import WorkspaceTyping from "./WorkspaceTyping";
import { useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import { motion, AnimatePresence } from "motion/react";
import {
  X,
  Terminal,
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
} from "lucide-react";
import FloatingCode from "./FloatingCode";
import { enableTypingSound } from "./typewriterSound";
// import OrbitingSocialIcons from "./OrbitingSocialIcons";

// Project data - edit these details later
const projects = [
  {
    id: 1,
    title: "English Learning LMS",
    description:
      "An English learning platform for students in Grades 1–11.",
    tech: ["React", "Vite", "Supabase"],
    image: "",
    url: "",
  },
  {
    id: 2,
    title: "3D Perfume Advertisement",
    description:
      "A creative 3D product advertisement made with Blender.",
    tech: ["Blender", "3D Design", "Animation"],
    image: "",
    url: "",
  },
  {
    id: 3,
    title: "Interactive Portfolio",
    description:
      "A personal portfolio with interactive animations.",
    tech: ["React", "CSS", "Motion"],
    image: "",
    url: "",
  },
];

export default function WorkExperience({ isOpen, onClose }) {
  const [stage, setStage] = useState("terminal");
  const [command, setCommand] = useState("");
  const [history, setHistory] = useState([
    "Welcome to my interactive workspace.",
    "Type 'help' or 'npm run dev' to begin.",
  ]);
  const [progress, setProgress] = useState(0);
  const [selected, setSelected] = useState(0);

  const inputRef = useRef(null);
  const outputRef = useRef(null);

  // When popup opens, reset its content
  useEffect(() => {
    if (!isOpen) return;

    setStage("terminal");
    setCommand("");
    setProgress(0);
    setSelected(0);
    setHistory([
      "Welcome to my interactive workspace.",
      "Type 'help' or 'npm run dev' to begin.",
    ]);

    const oldOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    function handleEscape(event) {
      if (event.key === "Escape") onClose();
    }

    document.addEventListener("keydown", handleEscape);

    return () => {
      document.body.style.overflow = oldOverflow;
      document.removeEventListener("keydown", handleEscape);
    };
  }, [isOpen, onClose]);

  // Loading progress from 0% to 100%
  useEffect(() => {
    if (!isOpen || stage !== "loading") return;

    let finishTimer;

    const interval = setInterval(() => {
      setProgress((previous) => {
        const next = Math.min(previous + 5, 100);

        if (next === 100) {
          clearInterval(interval);

          finishTimer = setTimeout(() => {
            setStage("projects");
          }, 450);
        }

        return next;
      });
    }, 65);

    return () => {
      clearInterval(interval);
      clearTimeout(finishTimer);
    };
  }, [isOpen, stage]);

  // Focus the command input
  useEffect(() => {
    if (isOpen && stage === "terminal") {
      inputRef.current?.focus();
    }
  }, [isOpen, stage]);

  // Scroll only terminal history
  useEffect(() => {
    if (outputRef.current) {
      outputRef.current.scrollTop =
        outputRef.current.scrollHeight;
    }
  }, [history]);

  function executeCommand(value) {
    const input = value.trim();
    if (!input) return;

    const cmd = input.toLowerCase();

    if (cmd === "clear") {
      setHistory([]);
    } else if (cmd === "help") {
      setHistory((old) => [
        ...old,
        `$ ${input}`,
        "help         Show available commands",
        "ls           List projects",
        "npm run dev  Launch project showcase",
        "print <text> Display a message",
        "clear        Clear terminal",
      ]);
    } else if (cmd === "ls") {
      setHistory((old) => [
        ...old,
        `$ ${input}`,
        ...projects.map(
          (item) => `${item.id}. ${item.title}`
        ),
      ]);
    } else if (cmd === "npm run dev") {
      setHistory((old) => [
        ...old,
        `$ ${input}`,
        "> Starting project workspace...",
      ]);
      setProgress(0);
      setStage("loading");
    } else if (cmd.startsWith("print ")) {
      setHistory((old) => [
        ...old,
        `$ ${input}`,
        input.slice(6).replace(/^["']|["']$/g, ""),
      ]);
    } else {
      setHistory((old) => [
        ...old,
        `$ ${input}`,
        "Unknown command. Type 'help'.",
      ]);
    }

    setCommand("");
  }

  function changeProject(direction) {
    setSelected((previous) =>
      (previous + direction + projects.length) %
      projects.length
    );
  }

  const activeProject = projects[selected];

  return createPortal(
    <AnimatePresence>
      {isOpen && (
        <motion.div
          className="work-backdrop"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.3 }}
          onMouseDown={(event) => {
            if (event.target === event.currentTarget) {
              onClose();
            }
          }}
        >
          <motion.section
            className={`work-experience work-stage-${stage}`}
            role="dialog"
            aria-modal="true"
            aria-label="Interactive work showcase"
            initial={{ opacity: 0, scale: 0.92, y: 25 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.92, y: 25 }}
            transition={{
              type: "spring",
              stiffness: 260,
              damping: 25,
            }}
          >
            <button
              className="work-exit"
              type="button"
              onClick={onClose}
              aria-label="Close work panel"
            >
              <X size={20} />
            </button>

            <AnimatePresence mode="wait" initial={false}>

              {/* STAGE 1 - TERMINAL */}
              {stage === "terminal" && (
                <motion.div
                  key="terminal"
                  className="work-stage-content"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0, y: -20 }}
                  transition={{ duration: 0.3 }}
                >
                
<div className="work-hero-layout">
  <div className="work-intro">
    <FloatingCode />

    <WorkspaceTyping />

    <p className="workspace-description">
      Explore my selected projects using terminal commands.
    </p>
  </div>
</div>


                  <div className="work-console">
                    <div className="work-console-top">
                      <span className="work-dots">
                        <i />
                        <i />
                        <i />
                      </span>
                      <span>visitor@portfolio:~</span>
                    </div>

                    <div
                      className="work-console-output"
                      ref={outputRef}
                    >
                      {history.map((line, index) => (
                        <p key={index}>{line}</p>
                      ))}
                    </div>

                    <form
                      className="work-command-row"
                      onSubmit={(event) => {
                        event.preventDefault();
                        executeCommand(command);
                      }}
                    >
                      <span>~$</span>

                      <input
                        ref={inputRef}
                        value={command}
                        onChange={(event) =>
                          setCommand(event.target.value)
                        }
                        placeholder="Type a command..."
                        aria-label="Terminal command"
                        autoComplete="off"
                        spellCheck={false}
                      />

                      <button type="submit">RUN ↵</button>
                    </form>
                  </div>

                  <div className="work-shortcuts">
                    <span>QUICK COMMANDS</span>

                    {["help", "ls", "npm run dev"].map((item) => (
                      <button
                        key={item}
                        type="button"
                        onClick={() => executeCommand(item)}
                      >
                        {item}
                      </button>
                    ))}
                  </div>

                  <p className="work-note">
                    Simulated terminal — no real commands run.
                  </p>
                </motion.div>
              )}

              {/* STAGE 2 - LOADING */}
              {stage === "loading" && (
                <motion.div
                  key="loading"
                  className="work-loading-stage"
                  initial={{ opacity: 0, scale: 0.96 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 1.05 }}
                  transition={{ duration: 0.4 }}
                >
                  <Terminal size={34} />

                  <p className="work-kicker">
                    SYSTEM INITIALIZING
                  </p>

                  <h2>LOADING WORKSPACE_</h2>

                  <div className="work-loading-logs">
                    <p>✓ Starting development environment</p>
                    {progress >= 35 && (
                      <p>✓ Loading selected projects</p>
                    )}
                    {progress >= 70 && (
                      <p>✓ Preparing project previews</p>
                    )}
                    {progress === 100 && (
                      <p>✓ Workspace ready</p>
                    )}
                  </div>

                  <div className="work-progress-track">
                    <motion.div
                      className="work-progress-fill"
                      animate={{ width: `${progress}%` }}
                      transition={{ duration: 0.08 }}
                    />
                  </div>

                  <div className="work-progress-info">
                    <span>INITIALIZING PORTFOLIO</span>
                    <span>{progress}%</span>
                  </div>
                </motion.div>
              )}

              {/* STAGE 3 - PROJECT SHOWCASE */}
              {stage === "projects" && (
                <motion.div
                  key="projects"
                  className="work-showcase-stage"
                  initial={{ opacity: 0, y: 25 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.5 }}
                >
                  <div className="work-showcase-heading">
                    <p>WORK / SELECTED PROJECTS</p>
                    <h2>DISCOVER MY PROJECTS.</h2>
                  </div>

                  <div className="work-showcase-layout">
                    <aside className="work-showcase-sidebar">
                      <div className="work-mini-terminal">
                        <span>visitor@portfolio:~$ ls</span>
                        <p>Projects loaded successfully ✓</p>
                      </div>

                      <p className="work-project-label">
                        PROJECT DIRECTORY
                      </p>

                      {projects.map((item, index) => (
                        <button
                          type="button"
                          key={item.id}
                          className={`work-project-choice ${
                            index === selected ? "active" : ""
                          }`}
                          onClick={() => setSelected(index)}
                        >
                          <span>0{item.id}</span>
                          {item.title}
                        </button>
                      ))}
                    </aside>

                    <motion.article
                      key={activeProject.id}
                      className="work-project-preview"
                      initial={{ opacity: 0, x: 15 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ duration: 0.35 }}
                    >
                      <p>
                        PROJECT 0{activeProject.id} / 0
                        {projects.length}
                      </p>

                      <h3>{activeProject.title}</h3>
                      <p>{activeProject.description}</p>

                      <div className="work-project-tech">
                        {activeProject.tech.map((item) => (
                          <span key={item}>{item}</span>
                        ))}
                      </div>

                      <div className="work-project-image">
                        {activeProject.image ? (
                          <img
                            src={activeProject.image}
                            alt={activeProject.title}
                          />
                        ) : (
                          <div className="work-image-placeholder">
                            <Terminal size={38} />
                            <span>PROJECT PREVIEW</span>
                          </div>
                        )}
                      </div>

                      <div className="work-project-footer">
                        <div className="work-project-arrows">
                          <button
                            type="button"
                            onClick={() => changeProject(-1)}
                            aria-label="Previous project"
                          >
                            <ArrowLeft size={18} />
                          </button>
                          <button
                            type="button"
                            onClick={() => changeProject(1)}
                            aria-label="Next project"
                          >
                            <ArrowRight size={18} />
                          </button>
                        </div>

                        {activeProject.url && (
                          <a
                            href={activeProject.url}
                            target="_blank"
                            rel="noopener noreferrer"
                          >
                            View Project
                            <ArrowUpRight size={16} />
                          </a>
                        )}
                      </div>
                    </motion.article>
                  </div>

                  <button
                    className="work-back-terminal"
                    type="button"
                    onClick={() => setStage("terminal")}
                  >
                    <ArrowLeft size={15} />
                    Back to terminal
                  </button>
                </motion.div>
              )}

            </AnimatePresence>
          </motion.section>
        </motion.div>
      )}
    </AnimatePresence>,
    document.body
  );
}
