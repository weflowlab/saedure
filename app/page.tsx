import Header from "./components/Header";
import Hero from "./components/Hero";
import About from "./components/About";
import Projects from "./components/Projects";
import Baekgang from "./components/Baekgang";
import Partnership from "./components/Partnership";
import Publications from "./components/Publications";
import Contact from "./components/Contact";
import Footer from "./components/Footer";

export default function Home() {
  return (
    <div id="top">
      <Header />
      <main>
        <Hero />
        <About />
        <Projects />
        <Baekgang />
        <Partnership />
        <Publications />
        <Contact />
      </main>
      <Footer />
    </div>
  );
}
