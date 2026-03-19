import { useEffect } from "react";
import Lenis from "lenis";

import Navbar from './components/Navbar/Navbar.jsx'
import Hero from './components/Hero/Hero.jsx'
import About from './components/About/About.jsx'
import Projects from './components/Projects/Projects.jsx'
import Cool from './components/Cool/Cool.jsx'
import Skills from './components/Skills/Skills.jsx'
import Footbar from './components/Footbar/Footbar.jsx'
import Contact from './components/Contact/Contact.jsx'

function App() {

  useEffect(() => {
    const lenis = new Lenis({
      duration: 1.2,
      smoothWheel: true,
      smoothTouch: true
    });

    // 🔥 deixa global (ESSENCIAL)
    window.lenis = lenis;

    function raf(time) {
      lenis.raf(time);
      requestAnimationFrame(raf);
    }

    requestAnimationFrame(raf);

  }, []);

  return (
    <div>
      <Navbar />
      <Hero />
      <About />
      <Projects />
      <Cool />
      <Skills />
      <Contact />
      <Footbar />
    </div>
  )
}

export default App;