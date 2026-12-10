"use client";

import { useState } from "react";
import Image from "next/image";
import { ArrowCircle } from "./ArrowCircle";
import { services, socials } from "@/data/portfolio";
import { Reveal } from "./MotionSystem";

const serviceArtwork = [
  "/images/services/web-development.svg",
  "/images/services/ui-design.svg",
  "/images/services/seo.svg",
  "/images/services/branding.svg",
  "/images/services/performance.svg",
];

function ServiceVisual({ index }: { index: number }) {
  return (
    <div className="relative flex min-h-0 flex-1 items-center justify-center overflow-hidden">
      {serviceArtwork.map((src, artworkIndex) => (
        <Image
          key={src}
          src={src}
          alt=""
          aria-hidden="true"
          width={480}
          height={600}
          sizes="(min-width: 1024px) 28vw, 80vw"
          className={`absolute h-full w-full object-contain transition-[opacity,transform] duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] motion-reduce:transition-none ${
            index === artworkIndex ? "scale-100 opacity-100" : "scale-[0.97] opacity-0"
          }`}
        />
      ))}
    </div>
  );
}

export default function ServicesSection() {
  const [activeIndex, setActiveIndex] = useState(0);

  return (
    <section id="services" className="svc bg-[#165036] text-[#faecd2]">
      <div className="wrap">
        <Reveal>
          <div className="shead">
            <h2 className="h2 text-[#faecd2]">Five things I do well</h2>
            <div className="space-y-3 lg:text-right">
              <p className="lead text-[#faecd2]/85">
                One person from the first call to launch day and after: design, build and support.
              </p>
              <a
                href={socials.emailHref}
                className="inline-block text-sm font-medium text-[#fed78a] underline underline-offset-4 decoration-[#fed78a]/50 hover:decoration-[#fed78a]"
              >
                Discuss a project
              </a>
            </div>
          </div>
        </Reveal>

        <Reveal delayMs={80}>
          <div className="ix-wrap">
          <div className="ix">
            {services.map((service, index) => {
              const num = String(index + 1).padStart(2, "0");
              const isActive = activeIndex === index;

              return (
                <div
                  key={service.title}
                  className={`ix-r ${isActive ? "is-active" : ""}`}
                  onMouseEnter={() => setActiveIndex(index)}
                  onFocus={() => setActiveIndex(index)}
                  onClick={() => setActiveIndex(index)}
                  tabIndex={0}
                  role="button"
                  aria-pressed={isActive}
                >
                  <span className={`mono ${isActive ? "text-[#fed78a]" : "text-[#fed78a]/75"}`}>{num}</span>
                  <div className="min-w-0">
                    <h3 className={`text-[clamp(1.15rem,2vw,1.85rem)] font-semibold tracking-[-0.03em] ${isActive ? "text-white" : "text-[#faecd2]"}`}>
                      {service.title}
                    </h3>
                    <p className="md:hidden text-xs text-[#faecd2]/75 leading-relaxed mt-1">
                      {service.description}
                    </p>
                  </div>
                  <p className="ix-desc hidden md:block text-sm text-[#faecd2]/75 leading-relaxed">
                    {service.description}
                  </p>
                  <ArrowCircle className="bg-[#faecd2] text-[#165036]" />
                </div>
              );
            })}
          </div>

          <div className="dock flex flex-col justify-between border-[#faecd2]/20 !bg-[#2a2a2a] p-4 sm:p-5">
            <div className="flex items-center justify-between">
              <span className="mono text-[11px] text-[#fed78a]">
                {String(activeIndex + 1).padStart(2, "0")} / 05
              </span>
              <span className="mono text-[11px] text-[#faecd2]/60 uppercase">
                SERVICE
              </span>
            </div>

            <div className="flex-1 flex items-center justify-center">
              <ServiceVisual index={activeIndex} />
            </div>

            <div className="pt-4 border-t border-[#faecd2]/15">
              <p className="text-xl font-semibold tracking-tight text-[#faecd2]">
                {services[activeIndex]?.title}
              </p>
              <p className="text-xs text-[#faecd2]/75 mt-1 leading-relaxed">
                {services[activeIndex]?.description}
              </p>
            </div>
          </div>
        </div>
        </Reveal>
      </div>
    </section>
  );
}
