import { ArrowCircle } from "./ArrowCircle";
import { socials } from "@/data/portfolio";
import { Reveal } from "./MotionSystem";

export default function ClosingSection() {
  return (
    <section id="contact" className="closing bg-[#faecd2] border-t border-[#165036]/15">
      <div className="wrap">
        <Reveal>
          <div className="rounded-[20px] bg-[#2a2a2a] text-[#f9f5ed] p-7 sm:p-12 lg:p-14 min-h-[380px] lg:min-h-[480px] flex flex-col justify-between gap-10 border border-[#faecd2]/15">
          <h2 className="h2 max-w-[16ch] text-[#f9f5ed]">
            Your next website starts with{" "}
            <span className="text-[#fed78a]">one short email.</span>
          </h2>

          <div className="space-y-5">
            <a href={socials.emailHref} className="btn-pill bg-[#fed78a] text-[#165036] hover:bg-[#fae2ae]">
              <span>Write to me</span>
              <ArrowCircle className="bg-[#165036] text-[#fed78a]" />
            </a>

            <div className="flex flex-wrap items-center justify-between gap-3 pt-4 border-t border-white/12 text-xs">
              <span className="inline-flex items-center gap-2 text-[#f9f5ed]/85">
                <span className="pulse-dot bg-[#22c55e]" aria-hidden="true" />
                Available for freelance &amp; collaborations
              </span>
              <span className="mono text-[#fed78a]/85">sangeethsanthoshsaa@gmail.com</span>
            </div>
          </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
