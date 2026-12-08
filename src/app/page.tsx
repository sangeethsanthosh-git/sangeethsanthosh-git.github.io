import dynamic from "next/dynamic";
import About from "@/components/About";
import ClosingSection from "@/components/ClosingSection";
import Experience from "@/components/Experience";
import Footer from "@/components/Footer";
import HeroSection from "@/components/HeroSection";
import Navbar from "@/components/Navbar";
import ResumeSection from "@/components/ResumeSection";
import ServicesSection from "@/components/ServicesSection";

const Skills = dynamic(() => import("@/components/Skills"), {
  loading: () => <SectionFallback id="skills" className="bg-[#f4f2ee] text-[#0e0e0e]" label="Loading skills..." />,
});

const Project = dynamic(() => import("@/components/Project"), {
  loading: () => (
    <SectionFallback id="project" className="bg-black text-white" label="Loading projects..." />
  ),
});

function SectionFallback({
  className,
  id,
  label,
}: {
  className: string;
  id: string;
  label: string;
}) {
  return (
    <section id={id} className={`py-20 sm:py-24 ${className}`}>
      <div className="mx-auto max-w-5xl px-4 text-sm text-white/70 sm:px-6 lg:px-8">{label}</div>
    </section>
  );
}

export default function Home() {
  return (
    <>
      <Navbar />
      <main id="main-content" className="relative min-h-screen">
        <HeroSection />
        <About />
        <div id="education" className="ash-editorial">
          <ResumeSection />
        </div>
        <Skills />
        <Project />
        <Experience />
        <div id="work" className="ash-editorial">
          <ServicesSection />
          <ClosingSection />
        </div>
      </main>
      <div className="ash-editorial">
        <Footer />
      </div>
    </>
  );
}
