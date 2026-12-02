
import { useEffect, useRef, useState } from "react";

import emailjs from "@emailjs/browser";

import {
    Mail,
    MapPin,
    ArrowUpRight,
    Send,
    User,
    Tag,
    MessageSquare
} from "lucide-react";

import { FaGithub, FaLinkedin } from "react-icons/fa";

import "./Contact.css";

export default function Contact() {

    const contactRef = useRef(null);
    const formRef = useRef(null);

    const [loading, setLoading] = useState(false);
    const [status, setStatus] = useState("");
    const [success, setSuccess] = useState(false);

    // SCROLL ANIMATION

    useEffect(() => {

        const elements = contactRef.current.querySelectorAll(
            ".contact-card, .contact-item"
        );

        const observer = new IntersectionObserver((entries) => {

            entries.forEach((entry) => {

                if (entry.isIntersecting) {
                    entry.target.classList.add("show");
                } else {
                    entry.target.classList.remove("show");
                }

            });

        }, { threshold: 0.2 });

        elements.forEach((element) => observer.observe(element));

        return () => observer.disconnect();

    }, []);


    // SEND EMAIL FUNCTION

    const sendEmail = (e) => {

        e.preventDefault();

        setLoading(true);
        setStatus("");

        const serviceID = import.meta.env.VITE_EMAILJS_SERVICE_ID;
        const templateID = import.meta.env.VITE_EMAILJS_TEMPLATE_ID;
        const publicKey = import.meta.env.VITE_EMAILJS_PUBLIC_KEY;

        emailjs.sendForm(
            serviceID,
            templateID,
            formRef.current,
            {
                publicKey: publicKey
            }
        )
        .then(() => {

            setSuccess(true);
            setStatus("Message sent successfully! Thank you for contacting me.");

            formRef.current.reset();

        })
        .catch((error) => {

            console.error("Email sending error:", error);

            setSuccess(false);
            setStatus("Message sending failed. Please try again.");

        })
        .finally(() => {

            setLoading(false);

        });

    };


    return (

        <div className="contact-box" ref={contactRef}>

            {/* LEFT SIDE - CONTACT DETAILS */}

            <div className="right-box contact-card">

                <h1 className="contact-item">
                    Contact <span>Me</span>
                </h1>

                <h2 className="contact-item">
                    Get In Touch
                </h2>

                <p className="contact-item">
                    Feel free to contact me for any professional inquiries.
                </p>

                <div className="contact-links">

                    {/* EMAIL */}

                    <a
                        href="mailto:sudalai0026@gmail.com"
                        className="contact-link contact-item"
                    >

                        <span className="contact-icon">
                            <Mail />
                        </span>

                        <span className="contact-info">
                            <h3>Email Address</h3>
                            <p>sudalai0026@gmail.com</p>
                        </span>

                        <span className="arrow-icon">
                            <ArrowUpRight />
                        </span>

                    </a>


                    {/* LOCATION */}

                    <a
                        href="https://www.google.com/maps/search/?api=1&query=Tirunelveli+Tamil+Nadu"
                        target="_blank"
                        rel="noreferrer"
                        className="contact-link contact-item"
                    >

                        <span className="contact-icon">
                            <MapPin />
                        </span>

                        <span className="contact-info">
                            <h3>Location</h3>
                            <p>Tirunelveli, Tamil Nadu, India</p>
                        </span>

                        <span className="arrow-icon">
                            <ArrowUpRight />
                        </span>

                    </a>


                    {/* GITHUB */}

                    <a
                        href="YOUR_GITHUB_LINK"
                        target="_blank"
                        rel="noreferrer"
                        className="contact-link contact-item"
                    >

                        <span className="contact-icon">
                            <FaGithub />
                        </span>

                        <span className="contact-info">
                            <h3>GitHub</h3>
                            <p>Visit My GitHub</p>
                        </span>

                        <span className="arrow-icon">
                            <ArrowUpRight />
                        </span>

                    </a>


                    {/* LINKEDIN */}

                    <a
                        href="YOUR_LINKEDIN_LINK"
                        target="_blank"
                        rel="noreferrer"
                        className="contact-link contact-item"
                    >

                        <span className="contact-icon">
                            <FaLinkedin />
                        </span>

                        <span className="contact-info">
                            <h3>LinkedIn</h3>
                            <p>Connect on LinkedIn</p>
                        </span>

                        <span className="arrow-icon">
                            <ArrowUpRight />
                        </span>

                    </a>

                </div>

                <div className="contact-tagline contact-item">
                    Let's Build Something Amazing Together
                </div>

            </div>


            {/* RIGHT SIDE - CONTACT FORM */}

            <div className="left-box contact-card">

                <h2 className="contact-item">
                    <MessageSquare className="heading-icon" />
                    Send Me a Message
                </h2>

                <p className="contact-item">
                    Have a question or an opportunity? Contact me.
                </p>


                {/* EMAIL FORM */}

                <form
                    className="contact-form"
                    ref={formRef}
                    onSubmit={sendEmail}
                >

                    {/* NAME */}

                    <div className="contact-item">

                        <label>
                            <User />
                            Full Name
                        </label>

                        <input
                            type="text"
                            name="user_name"
                            placeholder="Enter your name"
                            required
                        />

                    </div>


                    {/* EMAIL */}

                    <div className="contact-item">

                        <label>
                            <Mail />
                            Email Address
                        </label>

                        <input
                            type="email"
                            name="user_email"
                            placeholder="Enter your email"
                            required
                        />

                    </div>


                    {/* SUBJECT */}

                    <div className="contact-item">

                        <label>
                            <Tag />
                            Subject
                        </label>

                        <input
                            type="text"
                            name="subject"
                            placeholder="Enter subject"
                            required
                        />

                    </div>


                    {/* MESSAGE */}

                    <div className="contact-item">

                        <label>
                            <MessageSquare />
                            Your Message
                        </label>

                        <textarea
                            name="message"
                            placeholder="Write your message..."
                            required
                        ></textarea>

                    </div>


                    {/* SUCCESS / ERROR MESSAGE */}

                    {status && (

                        <p
                            className={`contact-status ${
                                success ? "success" : "error"
                            }`}
                            role="status"
                        >
                            {status}
                        </p>

                    )}


                    {/* SEND BUTTON */}

                    <button
                        className="send-button contact-item"
                        type="submit"
                        disabled={loading}
                    >

                        <Send />

                        {loading ? "Sending..." : "Send Message"}

                    </button>

                </form>

            </div>

        </div>

    );

}
