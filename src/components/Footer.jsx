
import React from "react";
import {
  Code2,
  Home,
  User,
  Layers,
  GraduationCap,
  FolderKanban,
  Mail,
  MapPin,
  ArrowUpRight,
  ArrowUp,
  Sparkles
} from "lucide-react";
import { FaLinkedin, FaGithub } from "react-icons/fa6";

import "./Footer.css";

function Footer() {
  const currentYear = new Date().getFullYear();

  const quickLinks = [
    { name: "Home", link: "#home", icon: Home },
    { name: "About", link: "#about", icon: User },
    { name: "Skills", link: "#skills", icon: Layers },
    { name: "Education", link: "#education", icon: GraduationCap },
    { name: "Projects", link: "#projects", icon: FolderKanban },
    { name: "Contact", link: "#contact", icon: Mail }
  ];

  const technologies = [
    "HTML & CSS",
    "JavaScript",
    "React",
    "Python",
    "SQL",
    "Django",
    "Generative AI"
  ];

  return (
    <footer className="footer">

      <div className="footer-glow"></div>

      <div className="footer-container">

        {/* About */}
        <div className="footer-about footer-column">

          <h2 className="footer-logo">
            Sudalaimani A
          </h2>

          <div className="footer-role">
            <Code2 size={16} />
            AI Python Full Stack Developer
          </div>

          <p>
            I am an aspiring AI Python Full Stack Developer,
            interested in building modern web applications
            and AI-powered solutions.
          </p>

          <div className="footer-socials">

            <a
              href="https://www.linkedin.com/in/sudalaimani-yt7"
              target="_blank"
              rel="noreferrer"
              aria-label="LinkedIn"
            >
              <FaLinkedin size={19} />
            </a>

            <a
              href="https://github.com/sudalai0026"
              target="_blank"
              rel="noreferrer"
              aria-label="GitHub"
            >
              <FaGithub size={19} />
            </a>

          </div>
        </div>

        {/* Quick Links */}
        <div className="footer-links footer-column">

          <h3>Quick Links</h3>

          {quickLinks.map((item, index) => {
            const Icon = item.icon;

            return (
              <a href={item.link} key={index}>
                <Icon size={15} />
                {item.name}
              </a>
            );
          })}

        </div>

        {/* Technologies */}
        <div className="footer-skills footer-column">

          <h3>Technologies</h3>

          {technologies.map((skill, index) => (
            <span key={index}>
              <span className="skill-dot"></span>
              {skill}
            </span>
          ))}

        </div>

        {/* Contact */}
        <div className="footer-contact footer-column">

          <h3>Contact Me</h3>

          <div className="footer-contact-item">
            <Mail size={17} />
            <div>
              <strong>Email</strong>
              <a href="sudalai0026@gmail.com">
                sudalai0026@gmail.com
              </a>
            </div>
          </div>

          <div className="footer-contact-item">
            <MapPin size={17} />
            <div>
              <strong>Location</strong>
              <span>Tamil Nadu, India</span>
            </div>
          </div>

          <a
            href="#contact"
            className="footer-contact-btn"
          >
            Let's Connect
            <ArrowUpRight size={16} />
          </a>

        </div>

      </div>

      {/* Bottom Footer */}
      <div className="footer-bottom">

        <p>
          © {currentYear} Sudalaimani. All Rights Reserved.
        </p>

        <p className="footer-made">
          Built with <span>♥</span> and React
        </p>

        <a href="#home" className="back-to-top">
          Back to Top
          <ArrowUp size={16} />
        </a>

      </div>

    </footer>
  );
}

export default Footer;
