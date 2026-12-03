import {
    FaGraduationCap,
    FaBookOpen,
    FaSchool
} from "react-icons/fa6";
import "./Education.css";
import { useEffect, useRef } from "react";

export default function Education() {

    const educationRef = useRef(null);

    useEffect(() => {

        const elements = educationRef.current.querySelectorAll(
            ".education-card, .education-content > *"
        );

        const observer = new IntersectionObserver((entries) => {

            entries.forEach((entry) => {

                if (entry.isIntersecting) {
                    entry.target.classList.add("show-animation");
                }
                else {
                    entry.target.classList.remove("show-animation");
                }

            });

        }, { threshold: 0.1 });

        elements.forEach((element) => observer.observe(element));

        return () => observer.disconnect();

    }, []);

    return (

        <section className="education-page" ref={educationRef}>

            <div className="skills-header">

                <h1>
                    My <span>Education</span>
                </h1>
                <h3>Academic Background & Learning Journey</h3>

            </div>
            

              

                

           


            <div className="education-timeline">

                {/* 01 - AI Python Full Stack */}

                <div className="education-card">

                    <span className="education-number">01</span>

                    <div className="education-content">
                        <h2>
                            <FaGraduationCap className="education-icon" />
                            AI Python Full Stack Development
                        </h2>

                        <h3>Brassy Academy, Tirunelveli</h3>

                        <p>
                            Technologies: Python, Django, React.js,
                            JavaScript, HTML, CSS, SQL
                        </p>

                        <p>
                            Status: <strong>Currently Learning</strong>
                        </p>

                    </div>

                </div>


                {/* 02 - B.Sc. Botany */}

                <div className="education-card">

                    <span className="education-number">02</span>

                    <div className="education-content">

                        <h2>
                            <FaBookOpen className="education-icon" />
                            B.Sc. Botany
                        </h2>

                        <h3>Johns College, Palayamkottai</h3>

                        <p>Study Period: 2023 – 2026</p>

                        <p>
                            Status: <strong>Completed</strong>
                        </p>

                    </div>

                </div>


                {/* 03 - 12th Standard */}

                <div className="education-card">

                    <span className="education-number">03</span>

                    <div className="education-content">

                        <h2>
                            <FaSchool className="education-icon" />
                            12th Standard
                        </h2>

                        <h3>Government Higher Secondary School, Moolaikaraipatti</h3>

                        <p>Group: <strong>Computer Science</strong></p>

                        <p>Year: 2022 – 2023</p>

                        <p>Status: <strong>Completed</strong></p>

                    </div>

                </div>


                {/* 04 - 11th Standard */}

                <div className="education-card">

                    <span className="education-number">04</span>

                    <div className="education-content">

                        <h2>
                            <FaSchool className="education-icon" />
                            11th Standard
                        </h2>

                        <h3>Government Higher Secondary School, Moolaikaraipatti</h3>

                        <p>Group: <strong>Computer Science</strong></p>

                        <p>Year: 2021 – 2022</p>

                        <p>Status: <strong>Completed</strong></p>

                    </div>

                </div>

            </div>

        </section>
    );
}
