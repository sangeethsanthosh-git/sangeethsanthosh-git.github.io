import { ArrowCircle } from "./ArrowCircle";
import { education } from "@/data/portfolio";
import { Reveal } from "./MotionSystem";

export default function ResumeSection() {
  return (
    <section id="resume" className="cv bg-[#165036] text-[#faecd2] border-t border-[#faecd2]/15">
      <div className="wrap">
        <Reveal>
          <div className="shead">
            <h2 className="h2 text-[#faecd2]">My résumé</h2>
            <p className="lead text-[#faecd2]/85">
              Education, freelance engineering experience, and the core tools I ship with.
            </p>
          </div>
        </Reveal>

        <Reveal delayMs={80}>
          <div className="cv-in">
          <div className="rounded-[20px] bg-[#2a2a2a] text-[#f9f5ed] p-6 sm:p-8 flex flex-col justify-between gap-8 border border-[#faecd2]/15">
            <div className="space-y-4">
              <p className="mono text-[#fed78a]/90">Sangeeth Santhosh</p>
              <p className="text-xl sm:text-2xl font-medium leading-snug tracking-[-0.025em] text-[#f9f5ed]">
                Full-stack developer and UI builder, crafting web apps, mobile experiences, and AI tools end to end.
              </p>
            </div>

            <div className="space-y-4">
              <div className="flex flex-wrap items-center gap-4">
                <a
                  href="/pdf/Sangeeth_Santhosh_SA_Resume.pdf"
                  download
                  className="btn-pill bg-[#fed78a] text-[#165036] hover:bg-[#fae2ae]"
                >
                  <span>Download CV</span>
                  <ArrowCircle className="bg-[#165036] text-[#fed78a]" />
                </a>
                <a
                  href="/pdf/Sangeeth_Santhosh_SA_Resume.pdf"
                  target="_blank"
                  rel="noreferrer"
                  className="text-sm font-medium text-[#f9f5ed] underline underline-offset-4 decoration-[#fed78a]/50 hover:decoration-[#fed78a]"
                >
                  View in browser
                </a>
              </div>
              <p className="mono text-[11.5px] text-[#f9f5ed]/65 pt-2 border-t border-[#faecd2]/15">
                PDF · SANGEETH SANTHOSH · KERALA, INDIA
              </p>
            </div>
          </div>

          <div className="cv-list !border-t-[#faecd2]/35">
            <div className="cv-row !border-b-[#faecd2]/18">
              <span className="mono text-[#fed78a]/85">Now</span>
              <div>
                <p className="font-semibold text-base text-[#faecd2]">Freelance Full-Stack Developer</p>
                <p className="text-sm text-[#faecd2]/75 mt-0.5">
                  Building custom websites, mobile apps, and AI tools · Open to projects
                </p>
              </div>
            </div>

            {education.map((edu, idx) => (
              <div key={edu.degree} className="cv-row !border-b-[#faecd2]/18">
                <span className="mono text-[#fed78a]/85">
                  {idx === 0 ? "Education" : idx === 1 ? "Degree" : "School"}
                </span>
                <div className="flex flex-wrap items-baseline justify-between gap-2">
                  <div>
                    <p className="font-semibold text-base text-[#faecd2]">{edu.degree}</p>
                    <p className="text-sm text-[#faecd2]/75 mt-0.5">{edu.place}</p>
                  </div>
                  <span className="mono text-xs text-[#fed78a]/85">{edu.year}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
        </Reveal>
      </div>
    </section>
  );
}
