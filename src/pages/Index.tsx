import { Nav } from "@/components/Nav";
import { ScrollProgress } from "@/components/ScrollProgress";
import { Ambient } from "@/components/Ambient";
import { Hero } from "@/components/Hero";
import { About } from "@/components/About";
import { Experience } from "@/components/Experience";
import { Skills } from "@/components/Skills";
import { Projects } from "@/components/Projects";
import { Pricing } from "@/components/Pricing";
import { Contact } from "@/components/Contact";
import { MarqueeName } from "@/components/MarqueeName";
import { Footer } from "@/components/Footer";

const Index = () => {
  return (
    <div className="noise relative min-h-screen overflow-x-hidden transition-colors duration-500">
      <Ambient />
      <ScrollProgress />
      <Nav />
      <main className="relative z-[2]">
        <Hero />
        <About />
        <Experience />
        <Skills />
        <Projects />
        <Pricing />
        <Contact />
        <MarqueeName />
        <Footer />
      </main>
    </div>
  );
};

export default Index;
