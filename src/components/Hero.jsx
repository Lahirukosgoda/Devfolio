
import { ArrowUpRight } from "lucide-react";
import { motion } from "motion/react";

import Navbar from "./Navbar";
import PortraitReveal from "./PortraitReveal";
import SocialLinks from "./SocialLinks";

function Hero() {
  return (
    <section className="hero" id="home">
      <div className="hero-container">
        <Navbar />

        <div className="hero-content">

          {/* Large typography */}
          <h1 className="hero-name">
            <motion.span
              className="name-outline"
              initial={{ opacity: 0, y: 60 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.9, delay: 0.2 }}
            >
              LAHIRU
            </motion.span>

            <motion.span
              className="name-filled"
              initial={{ opacity: 0, y: 60 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.9, delay: 0.4 }}
            >
              KOSGODA
            </motion.span>
          </h1>

          {/* Center portrait */}
          <PortraitReveal />

          {/* Left introduction */}
          <motion.div
            className="hero-intro"
            initial={{ opacity: 0, x: -35 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.7 }}
          >
            <h2>UI/UX Designer</h2>

            <p>
              I design beautiful and user-friendly
              digital experiences with creativity
              and modern technology.
            </p>

            <span className="collaborate-btn">
              Let's collaborate
              <ArrowUpRight size={16} />
            </span>
          </motion.div>

          {/* Right social links */}
          <SocialLinks />

          <div className="scroll-indicator">
            SCROLL TO EXPLORE
            <span className="scroll-line" />
          </div>

        </div>
      </div>
    </section>
  );
}

export default Hero;
