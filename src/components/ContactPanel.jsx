

import { useEffect } from "react";
import { createPortal } from "react-dom";
import { motion, AnimatePresence } from "motion/react";
import { X, ArrowUpRight, Mail } from "lucide-react";
import { FaGithub, FaLinkedin } from "react-icons/fa";
import { MagneticSocialButton } from "./SocialLinks";
// Replace these with your real details
const EMAIL = "your-email@example.com";

const LINKEDIN_URL =
  "https://www.linkedin.com/in/your-profile/";

const GITHUB_URL =
  "https://github.com/your-username";

function ContactPanel({ isOpen, onClose }) {
  useEffect(() => {
    if (!isOpen) return;

    const onKeyDown = (event) => {
      if (event.key === "Escape") onClose();
    };

    document.addEventListener("keydown", onKeyDown);

    return () => {
      document.removeEventListener("keydown", onKeyDown);
    };
  }, [isOpen, onClose]);

  return createPortal(
    <AnimatePresence>
      {isOpen && (
        <motion.div
          className="contact-backdrop"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
        >
          <motion.section
            className="contact-panel"
            role="dialog"
            aria-modal="true"
            aria-label="Contact me"
            initial={{ opacity: 0, y: 45, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 30, scale: 0.97 }}
            transition={{
              duration: 0.35,
              ease: [0.22, 1, 0.36, 1],
            }}
            onClick={(event) => event.stopPropagation()}
          >
            <div className="contact-panel-top">
              <span className="contact-availability">
                <span className="contact-dot" />
                AVAILABLE FOR OPPORTUNITIES
              </span>

              <button
                type="button"
                className="contact-close-btn"
                onClick={onClose}
                aria-label="Close contact panel"
              >
                <X size={20} />
              </button>
            </div>

            <span className="contact-eyebrow">
              LET'S CONNECT / 2026
            </span>

            <h2>
              LET'S CREATE
              <br />
              <span>SOMETHING GREAT.</span>
            </h2>

            <p className="contact-description">
              Have a project, internship opportunity,
              or collaboration in mind?
              I'd love to hear from you.
            </p>

            <a
              className="contact-main-button"
              href={`mailto:${EMAIL}`}
            >
              <Mail size={19} />
              <span>Send me an email</span>
              <ArrowUpRight size={19} />
            </a>

           
<div className="contact-social-section">
  <p className="contact-social-label">
    OR CONNECT WITH ME
  </p>

  <div className="contact-social-buttons">
    <MagneticSocialButton
      name="LinkedIn"
      symbol={<FaLinkedin />}
      url={LINKEDIN_URL}
      fillColor="#0A66C2"
    />

    <MagneticSocialButton
      name="GitHub"
      symbol={<FaGithub />}
      url={GITHUB_URL}
      fillColor="#24292F"
    />
  </div>
</div>


            <div className="contact-panel-footer">
              <span>OPEN TO NEW IDEAS</span>
              <span>LET'S BUILD TOGETHER ↗</span>
            </div>
          </motion.section>
        </motion.div>
      )}
    </AnimatePresence>,
    document.body
  );
}

export default ContactPanel;
