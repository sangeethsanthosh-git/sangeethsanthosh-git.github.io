import Link from "next/link";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import ClosingSection from "@/components/ClosingSection";
import { ArrowCircle } from "@/components/ArrowCircle";
import { education, experience } from "@/data/portfolio";

const stackBreakdown = [
  { name: "Next.js & React", detail: "Web apps" },
  { name: "Python & Django", detail: "Backends & AI" },
  { name: "Flutter & Dart", detail: "Mobile apps" },
  { name: "TypeScript", detail: "Type-safe UI" },
  { name: "Tailwind CSS", detail: "Design systems" },
  { name: "PostgreSQL & SQLite", detail: "Databases" },
];

const principles = [
  {
    num: "01 / 04",
    statement: "Clarity. Every decision brings focus.",
    desc: "Interfaces stripped of visual noise so users understand what to do without thinking twice.",
  },
  {
    num: "02 / 04",
    statement: "Precision. From layout to motion.",
    desc: "Consistent spacing, crisp typography, and smooth transitions that feel natural on every screen.",
  },
  {
    num: "03 / 04",
    statement: "Purpose. Each choice supports a goal.",
    desc: "Every component, route, and API call exists to make the product more useful and dependable.",
  },
  {
    num: "04 / 04",
    statement: "Performance. Fast, fluid, reliable.",
    desc: "Lightweight bundles, accessible markup, and clean architecture that stays fast as it grows.",
  },
];

export default function AboutPage() {
  return (
    <div className="ash-editorial min-h-screen">
      <Navbar />

      <main id="main-content" className="pt-[clamp(112px,12vw,176px)]">
        {/* Hero */}
        <section className="pb-[clamp(56px,7vw,112px)]">
          <div className="wrap">
            <div className="grid grid-cols-1 lg:grid-cols-[1.7fr_1fr] items-end gap-8 lg:gap-16 pb-12">
              <h1 className="font-semibold text-[clamp(2.35rem,1rem+5.2vw,7.8rem)] leading-[0.92] tracking-[-0.06em] text-[#0f2419] text-balance">
                I design interfaces, then I engineer them.
              </h1>

              <div className="space-y-6">
                <p className="lead text-[#1f3d2d]">
                  {experience.summary}
                </p>
                <Link href="/contact" className="btn-pill acc">
                  <span>Start a project</span>
                  <ArrowCircle className="bg-[#fed78a] text-[#165036]" />
                </Link>
              </div>
            </div>

            <div className="rounded-[20px] overflow-hidden border border-[#0e0e0e]/10 bg-[#ece9e3] aspect-[16/9] max-h-[620px] w-full">
              <img
                src="/images/portfolio.webp"
                alt="Sangeeth Santhosh workspace and portfolio showcase"
                className="h-full w-full object-cover"
              />
            </div>
          </div>
        </section>

        {/* Story & Stack Breakdown */}
        <section className="py-[clamp(56px,7vw,112px)]">
          <div className="wrap">
            <div className="grid grid-cols-1 lg:grid-cols-[1fr_1.15fr] items-start gap-10 lg:gap-20">
              <h2 className="h2">One builder, start to finish</h2>

              <div className="space-y-6">
                <p className="text-[clamp(1.2rem,1rem+0.5vw,1.5rem)] font-medium leading-snug tracking-[-0.02em] text-[#0e0e0e]">
                  I&apos;m Sangeeth Santhosh — a Full-Stack Developer, MCA candidate at APJ Abdul Kalam Technological University, and freelance builder based in Kerala, India.
                </p>
                <p className="text-[17px] leading-relaxed text-[#2a2927]">
                  Whether it&apos;s a fast Next.js web application, an offline-first Flutter mobile app, or a local-first Python AI tool, I handle everything from interface architecture to deployment.
                </p>
                <p className="text-[17px] leading-relaxed text-[#2a2927]">
                  You can swap or expand this bio section anytime with your full story, milestones, and personal highlights.
                </p>

                <div className="grid grid-cols-2 sm:grid-cols-3 border-t-[1.5px] border-[#0e0e0e] pt-2 mt-8">
                  {stackBreakdown.map((item) => (
                    <div key={item.name} className="py-4 pr-4 border-b border-[#0e0e0e]/12">
                      <p className="font-semibold text-sm text-[#0e0e0e]">{item.name}</p>
                      <p className="mono text-xs text-[#6e6a63] mt-1">{item.detail}</p>
                    </div>
                  ))}
                </div>

                {/* Education summary */}
                <div className="pt-4 space-y-3">
                  <p className="mono text-[#6e6a63]">EDUCATION</p>
                  <div className="divide-y divide-[#0e0e0e]/12 border-y border-[#0e0e0e]/12">
                    {education.map((edu) => (
                      <div key={edu.degree} className="py-3 flex flex-wrap items-baseline justify-between gap-2">
                        <div>
                          <p className="font-medium text-sm text-[#0e0e0e]">{edu.degree}</p>
                          <p className="text-xs text-[#6e6a63]">{edu.place}</p>
                        </div>
                        <span className="mono text-xs text-[#6e6a63]">{edu.year}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Principles */}
        <section className="py-[clamp(56px,7vw,112px)]">
          <div className="wrap">
            <div className="shead">
              <h2 className="h2">What I hold to</h2>
              <p className="lead text-[#2a2927]">
                Four things every project has to get right before it goes live.
              </p>
            </div>

            <div className="border-t-[1.5px] border-[#0e0e0e] divide-y divide-[#0e0e0e]/12">
              {principles.map((item) => (
                <div
                  key={item.num}
                  className="grid grid-cols-1 lg:grid-cols-[0.55fr_1.6fr_0.85fr] gap-4 lg:gap-8 py-[clamp(28px,3.4vw,52px)] items-baseline"
                >
                  <span className="mono text-[#6e6a63]">{item.num}</span>
                  <h3 className="font-semibold text-[clamp(1.75rem,1rem+2.2vw,3.2rem)] leading-[1.02] tracking-[-0.045em] text-[#0e0e0e]">
                    {item.statement}
                  </h3>
                  <p className="text-[15px] leading-relaxed text-[#2a2927]">{item.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        <ClosingSection />
      </main>

      <Footer />
    </div>
  );
}
