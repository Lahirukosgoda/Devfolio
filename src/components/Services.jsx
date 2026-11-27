import { useEffect, useRef, useState } from "react";
import { ArrowLeft, ArrowRight, ArrowUpRight, Box, CodeXml, PenTool, X } from "lucide-react";
import { LayoutGroup, motion, useReducedMotion, useSpring } from "motion/react";
import "./Services.css";

const services = [
  {
    title: "Frontend Development",
    icon: CodeXml,
    summary: "Responsive websites, React applications and interactive interfaces.",
    description: "I build responsive React applications and websites that adapt across devices, with accessible interactions and motion that supports the experience.",
    skills: ["React", "JavaScript", "CSS", "Vite", "Motion"],
    projects: ["English Learning LMS", "Interactive Portfolio"],
  },
  {
    title: "UI/UX Design",
    icon: PenTool,
    summary: "Wireframes, prototypes and user-centered interfaces.",
    description: "I map user flows, turn them into wireframes and build interactive prototypes to explore how an interface feels before development.",
    skills: ["User flows", "Wireframing", "Prototyping", "Interface design"],
    projects: ["English Learning LMS", "Interactive Portfolio"],
  },
  {
    title: "3D Design & Visualization",
    icon: Box,
    summary: "Blender, 3D modelling and product animations.",
    description: "I model products in Blender and use materials, lighting and camera motion to create product renders and animations.",
    skills: ["Blender", "3D modelling", "Lighting", "Rendering", "Animation"],
    projects: ["3D Perfume Advertisement"],
  },
];

const spring = { type: "spring", stiffness: 280, damping: 28 };
const wrap = (index) => (index + services.length) % services.length;

function setLight(event) {
  const bounds = event.currentTarget.getBoundingClientRect();
  const x = (event.clientX - bounds.left) / bounds.width;
  const y = (event.clientY - bounds.top) / bounds.height;
  event.currentTarget.style.setProperty("--light-x", `${x * 100}%`);
  event.currentTarget.style.setProperty("--light-y", `${y * 100}%`);
  return { x, y };
}

function ServiceCard({ service, position, index, reduced, onOpen, cardRef }) {
  const rotateX = useSpring(0, spring);
  const rotateY = useSpring(0, spring);
  const offsetX = useSpring(0, spring);
  const offsetY = useSpring(0, spring);

  function tilt(event) {
    if (reduced || event.pointerType !== "mouse") return;
    const { x, y } = setLight(event);
    rotateX.set((0.5 - y) * 10);
    rotateY.set((x - 0.5) * 12);
    offsetX.set((x - 0.5) * 9);
    offsetY.set((y - 0.5) * 9);
  }

  const Icon = service.icon;
  return (
    <motion.div
      ref={cardRef}
      className="services-slot"
      data-position={position}
      initial={reduced ? false : { opacity: 0, y: 30 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ ...spring, delay: index * 0.075 }}
    >
      <motion.button
        type="button"
        className="services-card"
        layoutId={reduced ? undefined : service.title}
        transition={spring}
        style={reduced ? undefined : { rotateX, rotateY, x: offsetX, y: offsetY }}
        onPointerMove={tilt}
        onPointerLeave={() => {
          rotateX.set(0);
          rotateY.set(0);
          offsetX.set(0);
          offsetY.set(0);
        }}
        onClick={onOpen}
      >
        <span className="services-emblem" aria-hidden="true"><Icon /></span>
        <span className="services-card-title">{service.title}</span>
        <span className="services-summary">{service.summary}</span>
        <span className="services-card-action">Explore service <ArrowUpRight size={16} /></span>
      </motion.button>
    </motion.div>
  );
}

export default function Services({ onClose }) {
  const [active, setActive] = useState(1);
  const [expanded, setExpanded] = useState(false);
  const dialog = useRef(null);
  const detailHeading = useRef(null);
  const cards = useRef([]);
  const restoreCardFocus = useRef(false);
  const touch = useRef(null);
  const reduced = useReducedMotion();
  const service = services[active];
  const Icon = service.icon;

  useEffect(() => {
    const element = dialog.current;
    element.showModal();
    return () => element.close();
  }, []);

  useEffect(() => {
    if (expanded) {
      detailHeading.current?.focus();
    } else if (restoreCardFocus.current) {
      cards.current[active]?.querySelector("button")?.focus();
      restoreCardFocus.current = false;
    }
  }, [active, expanded]);

  function navigate(direction) {
    setActive((index) => wrap(index + direction));
  }

  function collapse() {
    restoreCardFocus.current = true;
    setExpanded(false);
  }

  function close() {
    dialog.current.close();
    onClose();
  }

  function handleKeys(event) {
    if (event.key === "ArrowLeft" || event.key === "ArrowRight") {
      event.preventDefault();
      restoreCardFocus.current = !expanded && Boolean(event.target.closest(".services-card"));
      navigate(event.key === "ArrowLeft" ? -1 : 1);
    }
  }

  function finishSwipe(event) {
    const start = touch.current;
    touch.current = null;
    if (!start) return;
    const point = event.changedTouches[0];
    const x = point.clientX - start.x;
    const y = point.clientY - start.y;
    if (Math.abs(x) > 48 && Math.abs(x) > Math.abs(y) * 1.4) {
      navigate(x < 0 ? 1 : -1);
    }
  }

  return (
    <dialog
      ref={dialog}
      className="services-dialog"
      aria-labelledby="services-title"
      onCancel={(event) => {
        event.preventDefault();
        if (expanded) collapse();
        else close();
      }}
      onKeyDown={handleKeys}
    >
      <motion.div
        className="services-page"
        initial={reduced ? false : { opacity: 0 }}
        animate={{ opacity: 1 }}
        onPointerMove={(event) => {
          if (!reduced && event.pointerType === "mouse") setLight(event);
        }}
      >
        <div className="services-particles" aria-hidden="true">
          {Array.from({ length: 20 }, (_, index) => (
            <i key={index} style={{
              left: `${(index * 37 + 7) % 100}%`,
              top: `${(index * 17 + 13) % 100}%`,
              animationDelay: `-${index * 0.46}s`,
            }} />
          ))}
        </div>
        <button type="button" className="services-control services-close" onClick={close} aria-label="Close Services">
          <X size={22} />
        </button>
        <header className="services-header">
          <h2 id="services-title">Services</h2>
          <p>Explore a service</p>
        </header>
        <LayoutGroup>
          <div
            className="services-stage"
            onTouchStart={(event) => {
              const point = event.touches[0];
              touch.current = event.touches.length === 1 ? { x: point.clientX, y: point.clientY } : null;
            }}
            onTouchEnd={finishSwipe}
            onTouchCancel={() => { touch.current = null; }}
          >
            {expanded ? (
              <motion.article
                key={service.title}
                layoutId={reduced ? undefined : service.title}
                className="services-portal"
                transition={spring}
              >
                <button type="button" className="services-back" onClick={collapse}>
                  <ArrowLeft size={17} /> All services
                </button>
                <motion.div
                  initial={reduced ? false : { opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ duration: 0.25 }}
                >
                  <span className="services-emblem" aria-hidden="true"><Icon /></span>
                  <h3 ref={detailHeading} tabIndex={-1}>{service.title}</h3>
                  <p>{service.description}</p>
                  <div className="services-details">
                    <section>
                      <h4>Skills</h4>
                      <ul className="services-skills">
                        {service.skills.map((skill) => <li key={skill}>{skill}</li>)}
                      </ul>
                    </section>
                    <section>
                      <h4>Related projects</h4>
                      <ul className="services-projects">
                        {service.projects.map((project) => <li key={project}>{project}</li>)}
                      </ul>
                    </section>
                  </div>
                </motion.div>
              </motion.article>
            ) : (
              <div className="services-deck">
                {services.map((item, index) => (
                  <ServiceCard
                    key={item.title}
                    service={item}
                    index={index}
                    position={index === active ? "center" : index === wrap(active - 1) ? "left" : "right"}
                    reduced={reduced}
                    cardRef={(element) => { cards.current[index] = element; }}
                    onOpen={() => {
                      setActive(index);
                      setExpanded(true);
                    }}
                  />
                ))}
              </div>
            )}
          </div>
        </LayoutGroup>
        <nav className="services-navigation" aria-label="Service navigation">
          <button type="button" className="services-control" aria-label="Previous service" onClick={() => navigate(-1)}>
            <ArrowLeft size={21} />
          </button>
          <span aria-live="polite" aria-atomic="true">{service.title}</span>
          <button type="button" className="services-control" aria-label="Next service" onClick={() => navigate(1)}>
            <ArrowRight size={21} />
          </button>
        </nav>
      </motion.div>
    </dialog>
  );
}
