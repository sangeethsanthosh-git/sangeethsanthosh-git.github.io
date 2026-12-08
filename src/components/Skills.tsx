"use client";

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

export default function Skills() {
  return (
    <section
      id="skills"
      className="ash-editorial py-[clamp(88px,9.5vw,168px)]"
    >
      <div className="wrap">
        <h2 className="stmt rv">
          A website is the first meeting with your users.{" "}
          <span className="text-[#4a6b58]">
            Here is the stack I use to make it count.
          </span>
        </h2>

        <ul
          className="plats rv"
          aria-label="Technical skills and tools"
        >
          {skillPills.map((skill) => (
            <li key={skill.name} className="plat-pill">
              <img
                src={skill.icon}
                alt=""
                width={18}
                height={18}
                className="h-[18px] w-[18px] object-contain shrink-0"
              />
              <span>{skill.name}</span>
              <span className="mono text-[11.5px] italic text-[#4a6b58]">
                {skill.meta}
              </span>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
