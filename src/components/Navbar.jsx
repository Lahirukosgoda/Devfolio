
import { ArrowUpRight, Circle } from "lucide-react";
import { motion } from "motion/react";
import { useState } from "react";
import ContactPanel from "./ContactPanel";
import Services from "./Services";
import WorkExperience from "./WorkExperience";
import { enableTypingSound } from "./typewriterSound";

const menuItems = [
  "Work",
  "Services",
  "Experience",
  "Contact",
];

function Navbar() {
  // Controls opening and closing the contact panel
  const [contactOpen, setContactOpen] = useState(false);
  const [servicesOpen, setServicesOpen] = useState(false);
const [workOpen, setWorkOpen] = useState(false);
  return (
    <>
      <motion.header
        className="navbar"
        initial={{ opacity: 0, y: -30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.7 }}
      >
        <div className="availability">
          <Circle
            size={9}
            color="#22c55e"
            fill="#22c55e"
          />
          Available for New Project
        </div>

     <nav className="nav-links" aria-label="Main menu">
  {menuItems.map((item) =>
    item === "Work" ? (
      <button
        key={item}
        type="button"
        className="nav-item"
       onClick={() => {
  void enableTypingSound();
  setWorkOpen(true);
}}
      >
        {item}
      </button>
    ) : item === "Services" ? (
      <button
        key={item}
        type="button"
        className="nav-item"
        aria-haspopup="dialog"
        onClick={() => setServicesOpen(true)}
      >
        {item}
      </button>
    ) : (
      <span key={item} className="nav-item">
        {item}
      </span>
    )
  )}
</nav>

        <button
          type="button"
          className="talk-btn"
          onClick={() => setContactOpen(true)}
          aria-haspopup="dialog"
        >
          Let's Talk
          <ArrowUpRight size={16} />
        </button>
      </motion.header>

      {servicesOpen && <Services onClose={() => setServicesOpen(false)} />}
      <ContactPanel
        isOpen={contactOpen}
        onClose={() => setContactOpen(false)}
      />
      <WorkExperience
  isOpen={workOpen}
  onClose={() => setWorkOpen(false)}
/>
    </>
  );
}

export default Navbar;
