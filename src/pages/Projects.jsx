
import { useEffect, useRef } from "react";

import {
    Play,
    Rocket
} from "lucide-react";

import { FaGithub } from "react-icons/fa";

import quickticket from "../assets/quickticket.png";
import quickbuy from "../assets/quickbuy.png";
import portfolio from "../assets/portfolio.png";

import "./Projects.css";



function Projects() {

    const projectRef = useRef(null);


    // Scroll animation
    useEffect(() => {

        const cards = projectRef.current.querySelectorAll(".project-card");

        const observer = new IntersectionObserver((entries) => {

            entries.forEach((entry) => {

                if (entry.isIntersecting) {
                    entry.target.classList.add("show-animation");
                } else {
                    entry.target.classList.remove("show-animation");
                }

            });

        }, {
            threshold: 0.1
        });

        cards.forEach((card) => observer.observe(card));

        return () => observer.disconnect();

    }, []);


    return (

        <section className="projects" ref={projectRef}>

            {/* HEADER */}

            <div className="projects-header">        

                <h1>
                    My <span>Projects</span>
                </h1>

                <h2>Things I Have Built</h2>

                <div className="heading-line">
                    <span> </span>
                </div>

                <p>
                    Explore some of my latest projects showcasing my skills and creativity.
                </p>

            </div>


            {/* PROJECT CARDS */}

            <div className="projects-container">


                {/* QUICKTICKET */}

                <div className="project-card left-card">

                    <img
                        src={quickticket}
                        className="project-image"
                        alt="QuickTicket project"
                    />

                    <h3>01. QuickTicket</h3>

                    <h4>Movie Ticket Booking Website</h4>

                    <p>
                        <b>Technologies:</b> React, JavaScript, CSS
                    </p>

                    <p>
                        <b>Hooks:</b> useState, useEffect, useContext
                    </p>

                    <p>
                        <b>Packages:</b> React Router, Axios, Ant Design
                    </p>

                    <div className="project-links">

                        <a
                            href="https://sudalai0026.github.io/Movie-Ticket-Booking/"
                            target="_blank"
                            rel="noopener noreferrer"
                            className="live-btn"
                        >
                            <Play />
                            Live Demo
                        </a>

                        <a
                            href="https://github.com/sudalai0026"
                            target="_blank"
                            rel="noopener noreferrer"
                            className="github-btn"
                        >
                            <FaGithub />
                            GitHub
                        </a>

                    </div>

                </div>


                {/* QUICKBUY */}

                <div className="project-card center-card">

                    <img
                        src={quickbuy}
                        className="project-image"
                        alt="QuickBuy project"
                    />

                    <h3>02. QuickBuy</h3>

                    <h4>Shopping Website</h4>

                    <p>
                        <b>Technologies:</b> React, JavaScript, CSS
                    </p>

                    <p>
                        <b>Hooks:</b> useState, useEffect
                    </p>

                    <p>
                        <b>Packages:</b> React Router
                    </p>

                    <div className="project-links">

                        <a
                            href="https://sudalai0026.github.io/shopping-website/"
                            target="_blank"
                            rel="noopener noreferrer"
                            className="live-btn"
                        >
                            <Play />
                            Live Demo
                        </a>

                        <a
                            href="https://github.com/sudalai0026"
                            target="_blank"
                            rel="noopener noreferrer"
                            className="github-btn"
                        >
                            <FaGithub />
                            GitHub
                        </a>

                    </div>

                </div>


                {/* PERSONAL PORTFOLIO */}

                <div className="project-card right-card">

                    <img
                        src={portfolio}
                        className="project-image"
                        alt="Personal Portfolio project"
                    />

                    <h3>03. Personal Portfolio</h3>

                    <h4>Personal Portfolio Website</h4>

                    <p>
                        <b>Technologies:</b> React, JavaScript, HTML, CSS
                    </p>

                    <p>
                        <b>Hooks:</b> None currently
                    </p>

                    <p>
                        <b>Packages:</b> React
                    </p>

                    <div className="project-links">

                        <a
                            href="YOUR_PORTFOLIO_LIVE_LINK"
                            target="_blank"
                            rel="noopener noreferrer"
                            className="live-btn"
                        >
                            <Play />
                            Live Demo
                        </a>

                        <a
                            href="YOUR_PORTFOLIO_GITHUB_LINK"
                            target="_blank"
                            rel="noopener noreferrer"
                            className="github-btn"
                        >
                            <FaGithub/>
                            GitHub
                        </a>

                    </div>

                </div>


            </div>


            {/* FOOTER */}

            <div className="projects-footer">

                <div className="footer-line"></div>

                <h2>More Projects Coming Soon...</h2>

                <div className="footer-line"></div>

                <div className="rocket-icon">
                    <Rocket />
                </div>

            </div>

        </section>

    );

}

export default Projects;
