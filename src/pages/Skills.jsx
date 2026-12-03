import { useEffect, useRef } from "react";

import "./Skills.css";

import html5 from "../assets/html5.svg";
import css3 from "../assets/css3.svg";
import javascrit from "../assets/javascrit.svg";
import react from "../assets/react.svg";
import python from "../assets/python.svg";
import django from "../assets/django.svg";
import mysql from "../assets/mysql.svg";
import git from "../assets/git.svg"
import github from "../assets/github.png"
import vercel from "../assets/vercel.png"
import Netlify from "../assets/Netlify.png"
import gpt from "../assets/gpt.png"
import meta from "../assets/meta.png"
import gemini from "../assets/gemini.png"

export default function Skills() {

    const skillRef = useRef(null)


    useEffect(() => {

        const observer = new IntersectionObserver((entries) => {

            const entry = entries[0]

            if (entry.isIntersecting) {

                entry.target.classList.add("show-skill")
            }
            else {
                entry.target.classList.remove("show-skill")
            }
        }, { threshold: 0.3 })

        const rows = skillRef.current.querySelectorAll(".skill-row, .logo-item");

        rows.forEach((row) => observer.observe(row));

        return () => observer.disconnect();
    }, [])

    return (
        <div className="skills-page" ref={skillRef}>

            <div className="skills-header">

                <h1>
                    My <span>Skills</span>
                </h1>

            </div>


            <div className="skill-row">

                <div className="skill-info">
                    <span>01</span>
                    <h2>Frontend Development</h2>
                    <p>Building responsive and interactive web interfaces.</p>
                </div>

                <div className="skill-logos">

                    <div className="logo-item">
                        <img src={html5} alt="HTML5" />
                        <p>HTML5</p>
                    </div>

                    <div className="logo-item">
                        <img src={css3} alt="CSS3" />
                        <p>CSS3</p>
                    </div>

                    <div className="logo-item">
                        <img src={javascrit} alt="JavaScript" />
                        <p>JavaScript</p>
                    </div>

                    <div className="logo-item">
                        <img src={react} alt="React" />
                        <p>React</p>
                    </div>

                </div>

                <div className="skill-extra">
                    React Router • Context API • Hooks • Responsive Design
                </div>

            </div>



            <div className="skill-row">

                <div className="skill-info">
                    <span>02</span>
                    <h2>Backend Development</h2>
                    <p>Learning server-side development and application logic.</p>
                </div>

                <div className="skill-logos">

                    <div className="logo-item">
                        <img src={python} alt="Python" />
                        <p>Python</p>
                    </div>

                    <div className="logo-item">
                        <img src={django} alt="Django" />
                        <p>Django</p>
                    </div>

                </div>

                <div className="skill-extra">
                    REST API • CRUD Operations
                </div>

            </div>


            {/* Database */}

            <div className="skill-row">

                <div className="skill-info">
                    <span>03</span>
                    <h2>Database Management</h2>
                    <p>Managing and organizing application data.</p>
                </div>

                <div className="skill-logos">

                    <div className="logo-item">
                        <img src={mysql} alt="MySQL" />
                        <p>MySQL</p>
                    </div>

                </div>

                <div className="skill-extra">
                    SQL • Database Fundamentals • Data Management
                </div>

            </div>

            {/* Tools & Deployment */}

            <div className="skill-row">

                <div className="skill-info">
                    <span>04</span>
                    <h2>Tools & Deployment</h2>
                    <p>Using development tools to manage and deploy applications.</p>
                </div>

                <div className="skill-logos">

                    <div className="logo-item text-logo">
                        <img src={git} />
                        <p>Git</p>
                    </div>

                    <div className="logo-item text-logo">
                        <img src={github} />
                        <p>GitHub</p>
                    </div>

                    <div className="logo-item text-logo">
                        <img src={vercel} />
                        <p>Vercel</p>
                    </div>



                </div>

                <div className="skill-extra">
                    Version Control • Repository Management • Deployment
                </div>

            </div>


            {/* Generative AI */}

            <div className="skill-row">

                <div className="skill-info">
                    <span>05</span>
                    <h2>Generative AI Technologies</h2>
                    <p>Understanding generative AI models and their applications.</p>
                </div>

                <div className="skill-logos">

                    <div className="logo-item">
                        <img src={gpt} />
                        <p>GPT</p>
                    </div>

                    <div className="logo-item">
                        <img src={meta} />
                        <p>LLaMA</p>
                    </div>

                    <div className="logo-item">
                        <img src={gemini} />
                        <p>Gemini</p>
                    </div>

                </div>

                <div className="skill-extra">
                    LLMs • Prompt Engineering • OpenAI API
                </div>

            </div>

        </div>
    );
}
