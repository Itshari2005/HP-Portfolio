import { MotionConfig } from "motion/react";

import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import About from "./components/About";
import Skills from "./components/Skills";
import Projects from "./components/Projects";
import Experience from "./components/Experience";
import Education from "./components/Education";
import Contact from "./components/Contact";
import Footer from "./components/Footer";

import BackToTop from "./components/ui/BackToTop";

function App() {
  return (
    <MotionConfig reducedMotion="user">
      <div className="min-h-screen bg-background text-heading">
        <Navbar />

        <main>
          <Hero />

          <About />

          <Skills />

          <Projects />

          <Experience />

          <Education />

          <Contact />
        </main>

        <Footer />

        <BackToTop />
      </div>
    </MotionConfig>
  );
}

export default App;
