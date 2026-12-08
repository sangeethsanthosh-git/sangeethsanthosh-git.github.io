"use client";

import { useState } from "react";
import { ArrowCircle } from "./ArrowCircle";
import { services, socials } from "@/data/portfolio";

const previewImages = [
  "/images/service2.webp",
  "/images/service1.webp",
  "/images/portfolio.webp",
  "/images/service3.webp",
  "/images/service4.webp",
];

export default function ServicesSection() {
  const [activeIndex, setActiveIndex] = useState(0);

  return (
    <section id="services" className="svc bg-[#165036] text-[#faecd2]">
      <div className="wrap">
        <div className="shead rv">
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

        <div className="ix-wrap rv">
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

          <div className="dock hidden lg:block border-[#faecd2]/20 !bg-[#2a2a2a]">
            {previewImages.map((src, index) => (
              <img
                key={src}
                src={src}
                alt={services[index]?.title || "Service preview"}
                className={`absolute inset-0 h-full w-full object-cover transition-all duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] ${
                  activeIndex === index ? "opacity-100 scale-100" : "opacity-0 scale-[1.04]"
                }`}
              />
            ))}
            <div className="absolute inset-x-0 bottom-0 p-5 bg-gradient-to-t from-black/80 via-black/30 to-transparent text-white">
              <p className="mono text-[11px] text-[#fed78a]">
                {String(activeIndex + 1).padStart(2, "0")} / 05
              </p>
              <p className="text-lg font-semibold tracking-tight mt-0.5">
                {services[activeIndex]?.title}
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
