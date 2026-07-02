import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import About from "@/components/About";
import Journey from "@/components/Journey";
import Experience from "@/components/Experience";
import Projects from "@/components/Projects";
import Skills from "@/components/Skills";
import Education from "@/components/Education";
import LearningRoadmap from "@/components/LearningRoadmap";
import Contact from "@/components/Contact";
import Footer from "@/components/Footer";
import SmoothScroll from "@/components/SmoothScroll";
import CustomCursor from "@/components/CustomCursor";

export default function Home() {
  return (
    <SmoothScroll>
      <CustomCursor />
      <Navbar />
      <main className="flex-1 flex flex-col w-full">
        <Hero />
        <About />
        <Journey />
        <Experience />
        <Projects />
        <Skills />
        <Education />
        <LearningRoadmap />
        <Contact />
      </main>
      <Footer />
    </SmoothScroll>
  );
}
