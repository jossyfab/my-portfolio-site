import Navbar from "./Navbar";
import Hero from "./Hero";
import About from "./About";
import Skills from "./Skills";
import Projects from "./Project";
import Contact from "./Contact";
import Footer from "./Footer";

const App = () => {
  return (
    <div className="bg-slate-950 min-h-screen text-white">
      <Navbar />
      <Hero />
      <About/>
      <Skills/>
      <Projects />
      <Contact />
      <Footer />
    </div>
  );
};

export default App;