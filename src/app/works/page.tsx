"use client";

import { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import { ArrowUpRight, Github, Heart, LayoutGrid, List } from "lucide-react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import ClosingSection from "@/components/ClosingSection";
import { projects } from "@/data/portfolio";

type FilterKey = "All" | "AI & ML" | "Flutter" | "Web" | "Security";

interface EnrichedProject {
  title: string;
  description: string;
  preview: string;
  github?: string;
  live?: string;
  category: Exclude<FilterKey, "All">;
  stack: string;
  year: string;
}

const categoryMap: Record<string, { category: Exclude<FilterKey, "All">; stack: string; year: string }> = {
  Rewind: { category: "Flutter", stack: "Flutter · Dart · Audio", year: "2026" },
  "Chronicle Journal": { category: "Flutter", stack: "Flutter · Offline-First", year: "2026" },
  "AURA AI": { category: "AI & ML", stack: "Python · Ollama · Voice", year: "2026" },
  Dayform: { category: "Flutter", stack: "Flutter · SQLite", year: "2026" },
  "File Integrity Vault": { category: "Security", stack: "Python · SHA-256 · Flask", year: "2026" },
  "Kerala Tourism Hub": { category: "Web", stack: "HTML · CSS · Flask", year: "2026" },
  "Website Traffic Analyzer": { category: "Web", stack: "Python · Flask · NumPy", year: "2026" },
  EduSense: { category: "AI & ML", stack: "Flask · NLP · AI", year: "2026" },
  "AI Budget Planner": { category: "AI & ML", stack: "Python · ML Forecasting", year: "2026" },
  "PCOD Detection System": { category: "AI & ML", stack: "Django · Scikit-learn", year: "2026" },
  "Cartoonizer AI": { category: "AI & ML", stack: "TensorFlow · OpenCV", year: "2026" },
  "Gistify AI": { category: "Web", stack: "Next.js · AI Q&A", year: "2025" },
  "Portfolio Website": { category: "Web", stack: "Next.js · TypeScript · Tailwind", year: "2026" },
  "Finley Keycoders": { category: "Web", stack: "JavaScript · Expense Splitter", year: "2025" },
  "AeroSense Mactrons": { category: "AI & ML", stack: "Python · Jupyter Notebook", year: "2026" },
  "GitHub Profile README": { category: "Web", stack: "Markdown · GitHub Profile", year: "2026" },
};

const staggerClasses = [
  "lg:col-span-7 aspect-[4/3]",
  "lg:col-start-9 lg:col-span-4 aspect-[4/5] lg:mt-20",
  "lg:col-start-2 lg:col-span-4 aspect-[4/5]",
  "lg:col-start-7 lg:col-span-6 aspect-[5/4] lg:mt-28",
];

export default function WorksPage() {
  const [filter, setFilter] = useState<FilterKey>("All");
  const [view, setView] = useState<"grid" | "index">("grid");
  const [liked, setLiked] = useState<Record<string, boolean>>({});

  useEffect(() => {
    try {
      const saved = localStorage.getItem("portfolio_liked_works");
      if (saved) setLiked(JSON.parse(saved));
    } catch {
      // ignore storage errors
    }
  }, []);

  const toggleLike = (title: string) => {
    setLiked((prev) => {
      const next = { ...prev, [title]: !prev[title] };
      try {
        localStorage.setItem("portfolio_liked_works", JSON.stringify(next));
      } catch {
        // ignore storage errors
      }
      return next;
    });
  };

  const enriched: EnrichedProject[] = useMemo(
    () =>
      projects.map((p) => {
        const meta = categoryMap[p.title] ?? { category: "Web", stack: "Full-Stack", year: "2026" };
        return {
          title: p.title,
          description: p.description,
          preview: p.preview,
          github: p.github,
          live: p.live,
          ...meta,
        };
      }),
    []
  );

  const counts = useMemo(() => {
    const map: Record<FilterKey, number> = {
      All: enriched.length,
      "AI & ML": 0,
      Flutter: 0,
      Web: 0,
      Security: 0,
    };
    enriched.forEach((p) => {
      map[p.category] += 1;
    });
    return map;
  }, [enriched]);

  const filtered = useMemo(
    () => (filter === "All" ? enriched : enriched.filter((p) => p.category === filter)),
    [enriched, filter]
  );

  const filterKeys: FilterKey[] = ["All", "AI & ML", "Flutter", "Web", "Security"];

  return (
    <div className="ash-editorial min-h-screen">
      <Navbar />

      <main id="main-content" className="pt-[clamp(112px,12vw,176px)] pb-16">
        <div className="wrap">
          {/* Page Header */}
          <div className="grid grid-cols-1 lg:grid-cols-[1fr_minmax(280px,420px)] items-end gap-8 pb-[clamp(36px,4vw,64px)]">
            <h1 className="font-semibold text-[clamp(3.2rem,2rem+10vw,14rem)] leading-[0.82] tracking-[-0.075em] text-[#0f2419]">
              Work
              <sup className="mono text-[max(13px,0.12em)] text-[#4a6b58] align-super ml-3">
                ({enriched.length})
              </sup>
            </h1>

            <div className="space-y-4">
              <p className="lead text-[#1f3d2d]">
                Every open-source build from my GitHub — spanning web apps, Flutter mobile software, local AI tools, and security utilities.
              </p>
              <Link
                href="/contact"
                className="inline-block text-sm font-semibold text-[#165036] underline underline-offset-4 decoration-[#165036]/40 hover:decoration-[#165036]"
              >
                Talk about your project
              </Link>
            </div>
          </div>

          {/* Filter & View Bar */}
          <div className="border-t-[1.5px] border-[#165036] pt-5 mb-[clamp(36px,4vw,64px)] flex flex-wrap items-center justify-between gap-4">
            <div className="flex flex-wrap items-center gap-2">
              <span className="mono text-[#4a6b58] mr-2">Filter</span>
              {filterKeys.map((key) => {
                const active = filter === key;
                return (
                  <button
                    key={key}
                    type="button"
                    aria-pressed={active}
                    onClick={() => setFilter(key)}
                    className={`h-10 px-4 rounded-full text-[13.5px] font-medium border transition-all duration-200 cursor-pointer inline-flex items-center gap-2 ${
                      active
                        ? "bg-[#165036] text-[#f9f5ed] border-[#165036]"
                        : "bg-white text-[#0f2419] border-[#165036]/15 hover:border-[#165036]/40"
                    }`}
                  >
                    <span>{key}</span>
                    <sup className={`mono text-[11px] ${active ? "text-[#fed78a]" : "text-[#4a6b58]"}`}>
                      {counts[key]}
                    </sup>
                  </button>
                );
              })}
            </div>

            <div className="inline-flex items-center rounded-full bg-white border border-[#165036]/15 p-1">
              <button
                type="button"
                onClick={() => setView("grid")}
                aria-pressed={view === "grid"}
                className={`inline-flex items-center gap-1.5 rounded-full px-3.5 py-1.5 text-xs font-semibold transition-colors cursor-pointer ${
                  view === "grid" ? "bg-[#165036] text-[#f9f5ed]" : "text-[#4a6b58] hover:text-[#165036]"
                }`}
              >
                <LayoutGrid className="w-3.5 h-3.5" />
                <span>Grid</span>
              </button>
              <button
                type="button"
                onClick={() => setView("index")}
                aria-pressed={view === "index"}
                className={`inline-flex items-center gap-1.5 rounded-full px-3.5 py-1.5 text-xs font-semibold transition-colors cursor-pointer ${
                  view === "index" ? "bg-[#165036] text-[#f9f5ed]" : "text-[#4a6b58] hover:text-[#165036]"
                }`}
              >
                <List className="w-3.5 h-3.5" />
                <span>Index</span>
              </button>
            </div>
          </div>

          {/* Grid View (Poster-style full-bleed cards) */}
          {view === "grid" ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5 sm:gap-6 pb-16">
              {filtered.map((project) => {
                const href = project.live || project.github || "#";
                return (
                  <article
                    key={project.title}
                    className="group relative aspect-[3/4.2] min-h-[380px] sm:min-h-[440px] rounded-[16px] overflow-hidden bg-[#2a2a2a] border border-[#0e0e0e]/12 shadow-sm flex flex-col justify-between p-5 sm:p-7"
                  >
                    {/* Full-bleed background image */}
                    <a
                      href={href}
                      target="_blank"
                      rel="noreferrer"
                      aria-label={`Open ${project.title}`}
                      className="absolute inset-0 z-0"
                    >
                      <img
                        src={project.preview}
                        alt={project.title}
                        style={{ width: "100%", height: "100%", objectFit: "cover" }}
                        className="block transition-transform duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-105"
                      />
                      <div
                        className="absolute inset-0 bg-gradient-to-b from-black/65 via-black/15 to-black/85 transition-opacity duration-300 group-hover:opacity-95"
                        aria-hidden="true"
                      />
                    </a>

                    {/* Top block: Bold Display Title + Mono Pronunciation/Stack */}
                    <div className="relative z-10 pointer-events-none">
                      <h2 className="text-[clamp(1.85rem,2.5vw,2.6rem)] font-bold leading-[0.98] tracking-[-0.04em] text-white transition-transform duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:translate-x-1">
                        {project.title}
                      </h2>
                      <p className="font-mono text-[11px] italic text-white/75 mt-2">
                        /{project.category.toLowerCase()}/
                      </p>
                      <p className="text-[13px] font-medium text-white/90 mt-1 max-w-[28ch]">
                        {project.stack}
                      </p>
                    </div>

                    {/* Bottom block: Description + Signature Footer */}
                    <div className="relative z-10 space-y-4">
                      <p className="text-[12.5px] leading-relaxed text-white/85 line-clamp-3 max-w-[38ch] pointer-events-none">
                        {project.description}
                      </p>

                      <div className="pt-3 border-t border-white/20 flex items-end justify-between gap-3">
                        <div className="pointer-events-none">
                          <p className="text-base font-bold tracking-[-0.03em] text-white leading-none">
                            Sangeeth.
                          </p>
                          <p className="font-mono text-[10.5px] text-white/70 mt-1">
                            {project.year} · {project.category}
                          </p>
                        </div>

                        <div className="flex items-center gap-2 shrink-0">
                          <button
                            type="button"
                            onClick={() => toggleLike(project.title)}
                            aria-label={liked[project.title] ? `Unlike ${project.title}` : `Like ${project.title}`}
                            aria-pressed={Boolean(liked[project.title])}
                            className={`h-9 w-9 rounded-full backdrop-blur-md border flex items-center justify-center transition-all cursor-pointer ${
                              liked[project.title]
                                ? "bg-[#ff4d6d]/20 border-[#ff4d6d]/60 text-[#ff4d6d] scale-105"
                                : "bg-white/15 border-white/25 text-white hover:bg-white hover:text-[#0e0e0e]"
                            }`}
                          >
                            <Heart className={`w-4 h-4 ${liked[project.title] ? "fill-current" : ""}`} />
                          </button>
                          {project.github && (
                            <a
                              href={project.github}
                              target="_blank"
                              rel="noreferrer"
                              aria-label={`${project.title} on GitHub`}
                              className="h-9 w-9 rounded-full bg-white/15 backdrop-blur-md border border-white/25 flex items-center justify-center text-white hover:bg-white hover:text-[#0e0e0e] transition-colors"
                            >
                              <Github className="w-4 h-4" />
                            </a>
                          )}
                          {project.live && project.live !== project.github && (
                            <a
                              href={project.live}
                              target="_blank"
                              rel="noreferrer"
                              aria-label={`${project.title} live preview`}
                              className="h-9 w-9 rounded-full bg-[#fed78a] text-[#165036] flex items-center justify-center hover:bg-[#fae2ae] transition-colors"
                            >
                              <ArrowUpRight className="w-4 h-4" />
                            </a>
                          )}
                        </div>
                      </div>
                    </div>
                  </article>
                );
              })}
            </div>
          ) : (
            /* Index View */
            <div className="pb-16">
              <div className="hidden md:grid grid-cols-[1.4fr_1.2fr_0.9fr_0.5fr_auto] gap-4 pb-3 border-b-[1.5px] border-[#0e0e0e] mono text-[#6e6a63]">
                <span>Project</span>
                <span>Stack</span>
                <span>Category</span>
                <span>Year</span>
                <span>Links</span>
              </div>

              <div className="group/list divide-y divide-[#0e0e0e]/12">
                {filtered.map((project) => (
                  <div
                    key={project.title}
                    className="grid grid-cols-1 md:grid-cols-[1.4fr_1.2fr_0.9fr_0.5fr_auto] gap-3 md:gap-4 items-center py-5 transition-opacity duration-200 group-hover/list:opacity-45 hover:!opacity-100 group/row"
                  >
                    <h2 className="text-xl font-semibold tracking-[-0.03em] transition-transform duration-300 group-hover/row:translate-x-2">
                      {project.title}
                    </h2>
                    <span className="text-sm text-[#2a2927]">{project.stack}</span>
                    <span className="mono text-xs text-[#6e6a63]">{project.category}</span>
                    <span className="mono text-xs text-[#6e6a63]">{project.year}</span>
                    <div className="flex items-center gap-2">
                      <button
                        type="button"
                        onClick={() => toggleLike(project.title)}
                        aria-label={liked[project.title] ? `Unlike ${project.title}` : `Like ${project.title}`}
                        aria-pressed={Boolean(liked[project.title])}
                        className={`h-7 w-7 rounded-full border flex items-center justify-center transition-colors cursor-pointer ${
                          liked[project.title]
                            ? "bg-[#ff4d6d]/15 border-[#ff4d6d]/40 text-[#ff4d6d]"
                            : "bg-white border-[#0e0e0e]/15 text-[#6e6a63] hover:text-[#0e0e0e]"
                        }`}
                      >
                        <Heart className={`w-3.5 h-3.5 ${liked[project.title] ? "fill-current" : ""}`} />
                      </button>
                      {project.github && (
                        <a
                          href={project.github}
                          target="_blank"
                          rel="noreferrer"
                          className="rounded-full bg-white border border-[#0e0e0e]/15 px-3 py-1 text-xs font-medium hover:bg-[#0e0e0e] hover:text-white transition-colors"
                        >
                          GitHub
                        </a>
                      )}
                      {project.live && project.live !== project.github && (
                        <a
                          href={project.live}
                          target="_blank"
                          rel="noreferrer"
                          className="rounded-full bg-[#ff4d1f] text-white px-3 py-1 text-xs font-medium hover:bg-[#ff6a3d] transition-colors"
                        >
                          Live ↗
                        </a>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>

        <ClosingSection />
      </main>

      <Footer />
    </div>
  );
}
