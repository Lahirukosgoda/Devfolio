
import { useState } from "react";

import {
  motion,
  useMotionValue,
  useSpring,
  useMotionTemplate,
  useReducedMotion,
} from "motion/react";

import heroImage from "../assets/myphoto.png";

function PortraitReveal() {
  const [hovering, setHovering] = useState(false);
  const reduceMotion = useReducedMotion();

  // Store mouse position
  const mouseX = useMotionValue(200);
  const mouseY = useMotionValue(200);

  // Smoothly follow mouse movement
  const smoothX = useSpring(mouseX, {
    stiffness: 180,
    damping: 25,
  });

  const smoothY = useSpring(mouseY, {
    stiffness: 180,
    damping: 25,
  });

  // Create a circular color-reveal mask
  const circleMask = useMotionTemplate`
    radial-gradient(
      circle 120px at ${smoothX}px ${smoothY}px,
      black 40%,
      transparent 100%
    )
  `;

  function handlePointerMove(event) {
    const rectangle =
      event.currentTarget.getBoundingClientRect();

    mouseX.set(event.clientX - rectangle.left);
    mouseY.set(event.clientY - rectangle.top);
  }

  return (
    <div className="portrait-position">
      <motion.div
        className="portrait-wrapper"
        initial={
          reduceMotion
            ? false
            : { opacity: 0, y: 70, scale: 0.96 }
        }
        animate={{ opacity: 1, y: 0, scale: 1 }}
        transition={{ duration: 1, ease: "easeOut" }}
        onPointerEnter={(event) => {
          if (event.pointerType === "mouse") {
            handlePointerMove(event);
            setHovering(true);
          }
        }}
        onPointerMove={(event) => {
          if (event.pointerType === "mouse") {
            handlePointerMove(event);
          }
        }}
        onPointerLeave={() => setHovering(false)}
      >
        {/* Bottom black and white image */}
        <img
          src={heroImage}
          alt="Personal portfolio portrait"
          className="portrait-image portrait-gray"
          draggable={false}
        />

        {/* Top color image */}
        <motion.img
          src={heroImage}
          alt=""
          aria-hidden="true"
          className="portrait-image portrait-color"
          draggable={false}
          style={{
            maskImage: circleMask,
            WebkitMaskImage: circleMask,
          }}
          animate={{
            opacity: hovering ? 1 : 0,
          }}
          transition={{ duration: 0.3 }}
        />
      </motion.div>
    </div>
  );
}

export default PortraitReveal;
