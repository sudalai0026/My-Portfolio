
import {
    Code2,
    Home,
    User,
    Laptop,
    Folder,
    Mail,
    GraduationCap
} from "lucide-react";

import "./navbar.css";

export default function Navbar() {

    return (

        <nav className="navbar">

            <a href="#home" className="nav-brand">
               
                <span>SUDALAIMANI.web</span>
            </a>

            <div className="nav-menu">

                <a href="#home" className="nav-link active">
                    <Home />
                    <span>Home</span>
                </a>

                <a href="#about" className="nav-link">
                    <User />
                    <span>About</span>
                </a>

                <a href="#skills" className="nav-link">
                    <Laptop />
                    <span>Skills</span>
                </a>

                <a href="#education" className="nav-link">
                    <GraduationCap />
                    <span>Education</span>
                </a>

                <a href="#projects" className="nav-link">
                    <Folder />
                    <span>Projects</span>
                </a>

                <a href="#contact" className="nav-link">
                    <Mail />
                    <span>Contact</span>
                </a>

            </div>

        </nav>

    );

}
