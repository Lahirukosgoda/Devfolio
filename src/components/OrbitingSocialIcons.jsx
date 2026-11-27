import LaptopTyping from "./LaptopTyping";
import { FaGithub, FaInstagram, FaLinkedin } from "react-icons/fa";
import FloatingCode from "./FloatingCode";
const socialLinks = [
  {
    name: "GitHub",
    icon: FaGithub,
    className: "github",
  },
  {
    name: "Instagram",
    icon: FaInstagram,
    className: "instagram",
  },
  {
    name: "LinkedIn",
    icon: FaLinkedin,
    className: "linkedin",
  },
];

export default function OrbitingSocialIcons() {
  return (
    <div className="orbit-scene">
        <FloatingCode />

      {/* New Neon Laptop */}
<div className="neon-laptop-container">
  <img
  src="/images/neon-laptop.png"
    alt="Neon Laptop"
    className="neon-laptop-image"
  />

  {/* <LaptopTyping /> */}
</div>

      {/* Social icons - animation added later */}
      {socialLinks.map((social) => {
        const Icon = social.icon;

        return (
          <div
            key={social.name}
            className={`orbit-icon orbit-icon-${social.className}`}
            title={social.name}
          >
            <Icon size={19} strokeWidth={1.8} />
          </div>
        );
      })}
    </div>
  );
}
