import BackgroundLayer from "./components/BackgroundLayer";
import NavigationBar from "./components/NavigationBar";
import Hero from "./Hero";
import About from "./About";
import Skills from "./Skills";
import Projects from "./Projects";
import Footer from "./Footer";
import BackToTopButton from "./components/BackToTopButton";

export default function Home() {
  return (
    <main className="relative min-h-screen w-full overflow-x-clip">
      <BackgroundLayer />
      <NavigationBar />
      <Hero />
      <section id="about" className="relative mx-auto max-w-6xl px-6 py-16">
        <About />
      </section>
      <section id="skills" className="relative mx-auto max-w-6xl px-6 py-16">
        <Skills />
      </section>
      <section id="projects" className="relative mx-auto max-w-6xl px-6 py-16">
        <Projects />
      </section>
      <Footer />
      <BackToTopButton />
    </main>
  );
}
