
import { useEffect, useRef } from "react";

import {
    UserRound,
    GraduationCap,
    Lightbulb,
    Target,
    BriefcaseBusiness
} from "lucide-react";

import "./About.css";

export default function About() {

    const aboutref = useRef(null);

    useEffect(() => {

        const observer = new IntersectionObserver((entries) => {

            entries.forEach((entry) => {

                if (entry.isIntersecting) {
                    entry.target.classList.add("row-animations");
                } else {
                    entry.target.classList.remove("row-animations");
                }

            });

        }, {
            threshold: 0.2
        });

        const cards = aboutref.current.querySelectorAll(".about-item");

        cards.forEach((card) => {
            observer.observe(card);
        });

        return () => {
            observer.disconnect();
        };

    }, []);

    return (

        <section className="about-page" ref={aboutref}>

            <div className="about-main-box">

                <div className="about-content">

                    <h1 className="about-title">
                        About <span>Me</span>
                    </h1>

                    <div className="title-line"></div>


                    {/* INTRODUCTION */}

                    <div className="about-item">

                        <div className="about-icon">
                            <UserRound />
                        </div>

                        <div className="about-info">

                            <h2>Introduction</h2>

                            <p >
                                Aspiring AI & Python Full Stack Developer
                                with a B.Sc. Botany background. Interested
                                in coding, technology, and building modern
                                web applications.
                            </p>

                        </div>

                    </div>


                    {/* JOURNEY */}

                    <div className="about-item">

                        <div className="about-icon">
                            <GraduationCap />
                        </div>

                        <div className="about-info">

                            <h2>My Journey</h2>

                            <p>
                                Transitioning from Life Science to Technology,
                                learning programming and building web applications.
                            </p>

                        </div>

                    </div>


                    {/* STRENGTHS */}

                    <div className="about-item">

                        <div className="about-icon">
                            <Lightbulb />
                        </div>

                        <div className="about-info">

                            <h2>My Strengths</h2>

                            <div className="about-strengths">

                                <span>Quick learner with creative thinking</span>
                                <span>Problem-solving</span>
                                <span>Adaptability</span>
                                <span>Attention to Detail</span>

                            </div>

                        </div>

                    </div>


                    {/* GOAL */}

                    <div className="about-item">

                        <div className="about-icon">
                            <Target />
                        </div>

                        <div className="about-info">

                            <h2>My Goal</h2>

                            <p>
                                To become a skilled Full Stack Developer,
                                gain industry experience, and build useful applications.
                            </p>

                        </div>

                    </div>


                    {/* OPPORTUNITIES */}

                    <div className="about-item">

                        <div className="about-icon">
                            <BriefcaseBusiness />
                        </div>

                        <div className="about-info">

                            <h2>Open to Opportunities</h2>

                            <div className="about-strengths">

                                <span>Python Full Stack Developer</span>
                                <span>React Developer</span>
                                <span>Frontend Developer</span>
                                <span>Junior Software Developer</span>

                            </div>

                        </div>

                    </div>

                </div>

            </div>

        </section>

    );

}
