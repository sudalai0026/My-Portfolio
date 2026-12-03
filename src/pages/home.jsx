
import { useEffect, useRef } from "react";

import {
    SiPython,
    SiReact,
    SiDjango,
    SiJavascript
} from "react-icons/si";

import {
    Code2,
    Play,
    Send,
    Download,
    Mail
} from "lucide-react";

import { FaGithub, FaLinkedin } from "react-icons/fa";

import "./home.css";

import image from "../assets/image.png";
import resume from "../assets/resume.pdf";

export default function Home() {

    const homeRef = useRef(null);

    // Scroll animation
    useEffect(() => {

        const observer = new IntersectionObserver((entries) => {

            const entry = entries[0];

            if (entry.isIntersecting) {
                entry.target.classList.add("show-animation");
            } else {
                entry.target.classList.remove("show-animation");
            }

        }, {
            threshold: 0.2
        });

        if (homeRef.current) {
            observer.observe(homeRef.current);
        }

        return () => observer.disconnect();

    }, []);

    // Scroll to another section
    const scrollToSection = (sectionId) => {

        document.getElementById(sectionId)?.scrollIntoView({
            behavior: "smooth"
        });

    };

    return (

        <section className="home-page" id="home" ref={homeRef}>

            <div className="home-content">

                {/* LEFT SIDE */}

                <div className="text-box">

                    <div className="home-label">
                        <Code2 size={19} />
                        <span>WELCOME TO MY PORTFOLIO</span>
                    </div>

                    <h4>HELLO! I'M</h4>

                    <h1>
                        Sudalaimani A<span>.</span>
                    </h1>

                    <div className="word-slider">
                        <div className="word-list">
                            <span>Developer</span>
                            <span>Python Developer</span>
                            <span>React Developer</span>
                        </div>
                    </div>

                    <h2>AI & Python Full Stack Developer</h2>

                    <p>
                        I am passionate about building modern web
                        applications and exploring Artificial Intelligence.
                        I enjoy learning new technologies and turning
                        ideas into practical digital experiences.
                    </p>

                    {/* BUTTONS */}

                    <div className="home-buttons">

                        <button
                            className="view-btn"
                            onClick={() => scrollToSection("projects")}
                        >
                            <Play size={17} fill="currentColor" />
                            View Projects
                        </button>

                        <button
                            className="contact-btn"
                            onClick={() => scrollToSection("contact")}
                        >
                            <Send size={17} />
                            Contact Me
                        </button>

                        <a
                            href={resume}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="download-btn"
                        >
                            <Download size={17} />
                            Download CV
                        </a>

                    </div>

                    {/* SOCIAL LINKS */}

                    <div className="social-links">

                        <a
                            href="https://www.linkedin.com/in/sudalaimani-yt7-7/"
                            target="_blank"
                            rel="noopener noreferrer"
                            aria-label="LinkedIn"
                        >
                            <FaLinkedin />
                        </a>

                        <a
                            href="https://github.com/sudalai0026"
                            target="_blank"
                            rel="noopener noreferrer"
                            aria-label="GitHub"
                        >
                            <FaGithub />
                        </a>

                        <a
                            href="mailto:sudalai0026@gmail.com"
                            aria-label="Email"
                        >
                            <Mail />
                        </a>

                    </div>

                </div>


                {/* RIGHT SIDE - PROFILE IMAGE */}

                <div className="image-box">

                    <div className="profile-glow">
                        <img src={image} alt="My Profile" />
                    </div>

                    {/* TECHNOLOGY ICONS */}

                    <div className="tech-icon python-icon">
                        <SiPython />
                    </div>

                    <div className="tech-icon react-icon">
                        <SiReact />
                    </div>

                    <div className="tech-icon django-icon">
                        <SiDjango />
                    </div>

                    <div className="tech-icon js-icon">
                        <SiJavascript />
                    </div>

                </div>

            </div>

        </section>

    );

}
