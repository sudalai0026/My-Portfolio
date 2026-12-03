
import './App.css'
import Footer from "./components/Footer";
import Navbar from './components/navbar.jsx';
import Home from "./pages/home.jsx";
import About from "./pages/About.jsx";
import Skills from './pages/Skills.jsx';
import Education from './pages/Education.jsx';
import Projects from './pages/Projects.jsx';
import Contact from './pages/Contact.jsx';

function App() {

  return (
    <>
      <Navbar />

      <section id="home">
        <Home />
      </section>

      <section id="about">
        <About />
      </section>

      <section id="skills">
        <Skills />
      </section>

      <section id="education">
        <Education />
      </section>

      <section id="projects">
        <Projects />
      </section>

      <section id="contact">
        <Contact />
      </section>

 <section id="contact">
        <Footer />
      </section>
    </>
  )
}

export default App;
