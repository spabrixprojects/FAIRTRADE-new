import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import About from "./components/About";

import Services from "./components/Services";
import Projects from "./components/Projects";
import Contact from "./components/Contact";
import Footer from "./components/Footer";

export default function Home() {
  return (
    <div className="flex flex-col min-h-screen bg-white">
      <Navbar />
      <main className="flex-1">
        <Hero />
        <About />
    
        <Services />
        <Projects />
        <Contact />
      </main>
      <Footer />
    </div>
  );
}
