import { useState } from "react";
import About from "./components/About";
import Contact from "./components/Contact";
import Experience from "./components/Experience";
import Hero from "./components/Hero";
import Navbar from "./components/Navbar";
import Projects from "./components/Projects";
import Skills from "./components/Skills";
import ScrollProgress from "./components/ScrollProgress";
import TechMarquee from "./components/TechMarquee";

export default function App() {
  const [isGalleryOpen, setIsGalleryOpen] = useState(false);

  return (
    <main className="relative overflow-x-hidden bg-zinc-950 text-white">

      <ScrollProgress />

      <div className="relative z-10">
        <Navbar isHidden={isGalleryOpen} />
        <Hero />
        <TechMarquee />
        <Projects onGalleryOpen={setIsGalleryOpen} />
        <Skills />
        <Experience />
        <About />
        <Contact />
      </div>

    </main>
  );
}
