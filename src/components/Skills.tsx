"use client";

import { useEffect, useRef, useState } from "react";

const skillPills = [
  { name: "Next.js", meta: "App Router", icon: "/skills/nextjs.png" },
  { name: "React.js", meta: "Frontend", icon: "/skills/react.png" },
  { name: "TypeScript", meta: "Type-safe", icon: "/skills/typescript.png" },
  { name: "Tailwind CSS", meta: "UI Systems", icon: "/skills/tailwind.png" },
  { name: "Framer Motion", meta: "Motion", icon: "/skills/framer.png" },
  { name: "JavaScript", meta: "ES2025", icon: "/skills/javascript.png" },
  { name: "Python", meta: "AI & Scripts", icon: "/skills/python.png" },
  { name: "Django", meta: "Backend", icon: "/skills/django.png" },
  { name: "Node.js", meta: "Runtime", icon: "/skills/nodejs.png" },
  { name: "Flutter", meta: "Mobile", icon: "/skills/flutter.svg" },
  { name: "PostgreSQL", meta: "Database", icon: "/skills/postgresql.png" },
  { name: "MySQL", meta: "Relational", icon: "/skills/mysql.png" },
  { name: "Figma", meta: "UI Design", icon: "/skills/figma.png" },
  { name: "Git & GitHub", meta: "Workflow", icon: "/skills/github.png" },
];

const headlineLines = [
  { text: "A website is the first", muted: false, delay: 0 },
  { text: "meeting with your users.", muted: false, delay: 110 },
  { text: "Here is the stack I use", muted: true, delay: 220 },
  { text: "to make it count.", muted: true, delay: 330 },
];

export default function Skills() {
  const sectionRef = useRef<HTMLElement>(null);
  const [ready, setReady] = useState(false);
  const [shown, setShown] = useState(false);

  useEffect(() => {
    const el = sectionRef.current;
    if (!el) return;

    if (
      window.matchMedia("(prefers-reduced-motion: reduce)").matches ||
      !("IntersectionObserver" in window)
    ) {
      setShown(true);
      return;
    }

    setReady(true);

    // If already comfortably visible on initial load, animate in after first paint
    const rect = el.getBoundingClientRect();
    if (rect.top < window.innerHeight * 0.82 && rect.bottom > 0) {
      const id = requestAnimationFrame(() => {
        requestAnimationFrame(() => setShown(true));
      });
      return () => cancelAnimationFrame(id);
    }

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            setShown(true);
            observer.disconnect();
            break;
          }
        }
      },
      { rootMargin: "0px 0px -18% 0px", threshold: 0.2 }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return (
    <section
      ref={sectionRef}
      id="skills"
      data-shown={shown ? "true" : "false"}
      className={`ash-editorial py-[clamp(88px,9.5vw,168px)] ${ready ? "skills-animating" : ""}`}
    >
      <div className="wrap">
        <h2 className="stmt">
          {headlineLines.map((line) => (
            <span key={line.text} className="stmt-mask">
              <span
                style={{ "--line-delay": `${line.delay}ms` } as React.CSSProperties}
                className={`stmt-line ${line.muted ? "stmt-muted text-[#4a6b58]" : ""}`}
              >
                {line.text}
              </span>
            </span>
          ))}
        </h2>

        <ul className="plats" aria-label="Technical skills and tools">
          {skillPills.map((skill, idx) => (
            <li
              key={skill.name}
              style={
                {
                  "--i": idx,
                  "--pill-delay": `${340 + idx * 45}ms`,
                } as React.CSSProperties
              }
              className="plat-pill"
            >
              <img
                src={skill.icon}
                alt=""
                width={18}
                height={18}
                className="h-[18px] w-[18px] object-contain shrink-0"
              />
              <span className="truncate">{skill.name}</span>
              <span className="mono hidden sm:inline text-[11.5px] italic text-[#4a6b58]">
                {skill.meta}
              </span>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
