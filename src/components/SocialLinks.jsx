
import { useEffect, useRef, useState } from "react";
import {
  motion,
  useMotionValue,
  useSpring,
  useReducedMotion,
} from "motion/react";

import {
  FaGithub,
  FaInstagram,
  FaLinkedin,
} from "react-icons/fa";

import { Globe } from "lucide-react";


const socialItems = [
  {
    name: "GitHub",
    symbol: <FaGithub />,
    url: "",
    fillColor: "#24292F",
  },
  {
    name: "LinkedIn",
    symbol: <FaLinkedin />,
    url: "",
    fillColor: "#0A66C2",
  },
  {
    name: "Instagram",
    symbol: <FaInstagram />,
    url: "",
    fillColor:
      "linear-gradient(90deg, #F58529, #DD2A7B, #8134AF)",
  },
  {
    name: "Portfolio",
    symbol: <Globe />,
    url: "",
    fillColor: "#475569",
  },
];


const LOAD_DURATION = 1200;

// One reusable magnetic progress button
export function MagneticSocialButton({
  name,
  symbol,
  url,
  fillColor,
}) {
  const [progress, setProgress] = useState(0);
  const [hovering, setHovering] = useState(false);

  const buttonRef = useRef(null);
  const frameRef = useRef(null);
  const startRef = useRef(null);
  const activeRef = useRef(false);

  const reduceMotion = useReducedMotion();

  // Magnetic position
  const x = useMotionValue(0);
  const y = useMotionValue(0);

  // Smooth spring motion
  const smoothX = useSpring(x, {
    stiffness: 220,
    damping: 18,
  });

  const smoothY = useSpring(y, {
    stiffness: 220,
    damping: 18,
  });

  // Open destination
  function openPage() {
    if (!url) return;

    window.location.assign(url);
  }

  // Stop loading animation
  function stopLoading() {
    activeRef.current = false;

    if (frameRef.current !== null) {
      cancelAnimationFrame(frameRef.current);
      frameRef.current = null;
    }
  }

  // Start percentage loading
  function startLoading() {
if (activeRef.current) return;

    stopLoading();

    activeRef.current = true;
    startRef.current = null;

    setProgress(0);
    setHovering(true);

    function animate(timestamp) {
      if (!activeRef.current) return;

      if (startRef.current === null) {
        startRef.current = timestamp;
      }

      const elapsed = timestamp - startRef.current;

      const percentage = Math.min(
        (elapsed / LOAD_DURATION) * 100,
        100
      );

      setProgress(Math.round(percentage));

      if (percentage >= 100) {
        stopLoading();
        openPage();
        return;
      }

      frameRef.current = requestAnimationFrame(animate);
    }

    frameRef.current = requestAnimationFrame(animate);
  }

  // Move button toward cursor
  function handleMouseMove(event) {
    if (event.pointerType !== "mouse" || reduceMotion) {
      return;
    }

    const rect = buttonRef.current.getBoundingClientRect();

    const centerX = rect.left + rect.width / 2;
    const centerY = rect.top + rect.height / 2;

    // Limit the magnetic movement
    const moveX = (event.clientX - centerX) * 0.15;
    const moveY = (event.clientY - centerY) * 0.25;

    x.set(Math.max(-12, Math.min(12, moveX)));
    y.set(Math.max(-8, Math.min(8, moveY)));
  }

  // Reset when cursor leaves
  function handleMouseLeave() {
    stopLoading();

    x.set(0);
    y.set(0);

    setProgress(0);
    setHovering(false);
  }

  // Cleanup when component unmounts
  useEffect(() => {
    return () => {
      if (frameRef.current !== null) {
        cancelAnimationFrame(frameRef.current);
      }
    };
  }, []);

  return (
    <motion.a
      ref={buttonRef}
      href={url || undefined}
      className="magnetic-social-button"
      style={{
        x: smoothX,
        y: smoothY,
      }}
      onPointerEnter={(event) => {
        if (event.pointerType === "mouse") {
          startLoading();
        }
      }}
      onPointerMove={handleMouseMove}
      onPointerLeave={handleMouseLeave}
      onClick={(event) => {
        if (!url) {
          event.preventDefault();
          return;
        }

        // Click immediately, even at 45%
        stopLoading();
      }}
      title={url ? `Open ${name}` : `Add ${name} URL`}
    >
      {/* Left-to-right progress fill */}
    
{/* Full button colored loading fill */}
<span
  className="magnetic-progress-fill"
  style={{
    width: `${progress}%`,
    background: fillColor,
  }}
  aria-hidden="true"
/>


      {/* Icon and name */}
      
{/* Normal dark text */}
<span className="magnetic-button-content">
  <strong>{symbol}</strong>
  <span>{name}</span>
</span>

{/* White text revealed by the loading bar */}
<span
  className="magnetic-button-content magnetic-text-overlay"
  style={{
    clipPath: `inset(0 ${100 - progress}% 0 0)`,
  }}
  aria-hidden="true"
>
  <strong>{symbol}</strong>
  <span>{name}</span>
</span>

      {/* Loading percentage */}
     <span className="magnetic-percentage">
  {hovering && url ? `${progress}%` : "↗"}
</span>
    </motion.a>
  );
}

function SocialLinks() {
  return (
    <motion.aside
      className="social-links"
      initial={{ opacity: 0, x: 30 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ duration: 0.7 }}
      aria-label="Social media"
    >
      {socialItems.map((item) => (
        <MagneticSocialButton
          key={item.name}
          {...item}
        />
      ))}
    </motion.aside>
  );
}

export default SocialLinks;
