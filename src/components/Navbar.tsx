"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { ChevronDown } from "lucide-react";
import { ArrowCircle } from "./ArrowCircle";
import { navigation, services } from "@/data/portfolio";

const servicePreviews = [
  "/images/service2.webp",
  "/images/service1.webp",
  "/images/portfolio.webp",
  "/images/service3.webp",
  "/images/service4.webp",
];

function getHref(id: string) {
  if (id === "work") return "/works";
  if (id === "about") return "/about";
  if (id === "contact") return "/contact";
  return `/#${id}`;
}

export default function Navbar() {
  const pathname = usePathname();
  const isHome = pathname === "/";
  const [activeId, setActiveId] = useState<string>("about");
  const [servicesOpen, setServicesOpen] = useState(false);
  const [activeServiceIdx, setActiveServiceIdx] = useState(0);
  const ddRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!isHome) return;
    let frame: number | undefined;
    const updateActive = () => {
      frame = undefined;
      if (window.scrollY < 120) {
        setActiveId("");
        return;
      }
      const marker = window.scrollY + 180;
      const current = [...navigation].reverse().find(({ id }) => {
        const el = document.getElementById(id);
        return el ? el.offsetTop <= marker : false;
      });
      if (current) setActiveId(current.id);
    };
    const onScroll = () => {
      if (frame === undefined) frame = requestAnimationFrame(updateActive);
    };
    updateActive();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      if (frame !== undefined) cancelAnimationFrame(frame);
      window.removeEventListener("scroll", onScroll);
    };
  }, [isHome]);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setServicesOpen(false);
    };
    const onClickOutside = (e: MouseEvent) => {
      if (ddRef.current && !ddRef.current.contains(e.target as Node)) {
        setServicesOpen(false);
      }
    };
    document.addEventListener("keydown", onKeyDown);
    document.addEventListener("mousedown", onClickOutside);
    return () => {
      document.removeEventListener("keydown", onKeyDown);
      document.removeEventListener("mousedown", onClickOutside);
    };
  }, []);

  return (
    <>
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-[200] focus:rounded-full focus:bg-[#0e0e0e] focus:px-4 focus:py-2 focus:text-sm focus:font-medium focus:text-white focus:outline-2 focus:outline-[#ff4d1f]"
      >
        Skip to content
      </a>

      <header className="ash-hd" aria-label="Site header">
        <div className="mx-auto w-full max-w-[1760px] px-[clamp(16px,2.2vw,32px)] flex items-center justify-between gap-4">
          <Link
            href="/"
            className="inline-flex items-center gap-2 font-semibold text-[15px] tracking-[-0.03em] h-[44px] px-4 rounded-full bg-[#faecd2c2] text-[#165036] border border-[#16503624] backdrop-blur-[16px] transition-colors duration-200 hover:bg-[#faecd2]"
          >
            <span>Sangeeth</span>
          </Link>

          <nav className="hidden lg:flex" aria-label="Primary">
            <ul className="ash-hd-nav">
              {navigation.map(({ id, label }) => {
                if (id === "services") {
                  return (
                    <li key={id}>
                      <div
                        ref={ddRef}
                        className={`dd ${servicesOpen ? "open" : ""}`}
                        onMouseEnter={() => setServicesOpen(true)}
                        onMouseLeave={() => setServicesOpen(false)}
                      >
                        <button
                          type="button"
                          aria-expanded={servicesOpen}
                          aria-controls="dd-services"
                          onClick={() => setServicesOpen((prev) => !prev)}
                        >
                          <span>{label}</span>
                          <ChevronDown
                            className={`h-3.5 w-3.5 transition-transform duration-300 ${
                              servicesOpen ? "rotate-180" : ""
                            }`}
                            aria-hidden="true"
                          />
                        </button>

                        <div id="dd-services" className="dd-panel">
                          <div className="grid grid-cols-[1.15fr_0.85fr] gap-3">
                            <div className="space-y-0.5">
                              {services.map((svc, idx) => {
                                const isActive = activeServiceIdx === idx;
                                return (
                                  <Link
                                    key={svc.title}
                                    href="/#services"
                                    onMouseEnter={() => setActiveServiceIdx(idx)}
                                    onFocus={() => setActiveServiceIdx(idx)}
                                    onClick={() => setServicesOpen(false)}
                                    className={`dd-row ${isActive ? "is-active" : ""}`}
                                  >
                                    <span className="font-mono text-[11px] text-[#6e6a63]">
                                      {String(idx + 1).padStart(2, "0")}
                                    </span>
                                    <div>
                                      <p className="text-[14px] font-semibold tracking-[-0.02em] text-[#0e0e0e]">
                                        {svc.title}
                                      </p>
                                      <p className="text-[12px] leading-snug text-[#6e6a63] line-clamp-2 mt-0.5">
                                        {svc.description}
                                      </p>
                                    </div>
                                    <span className="dd-row-ar" aria-hidden="true">
                                      <svg viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.8" className="w-3.5 h-3.5">
                                        <path d="M3 8h10M9 4l4 4-4 4" strokeLinecap="round" strokeLinejoin="round" />
                                      </svg>
                                    </span>
                                  </Link>
                                );
                              })}
                            </div>

                            <div className="flex flex-col justify-between gap-3">
                              <div className="relative flex-1 min-h-[210px] rounded-2xl overflow-hidden bg-[#ece9e3] border border-[#0e0e0e]/10">
                                {servicePreviews.map((src, idx) => (
                                  <img
                                    key={src}
                                    src={src}
                                    alt={services[idx]?.title || "Service preview"}
                                    className={`absolute inset-0 h-full w-full object-cover transition-all duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] ${
                                      activeServiceIdx === idx
                                        ? "opacity-100 scale-100"
                                        : "opacity-0 scale-105"
                                    }`}
                                  />
                                ))}
                              </div>

                              <div className="flex items-center justify-between gap-2 pt-1 ash-editorial !bg-transparent">
                                <Link
                                  href="/#services"
                                  onClick={() => setServicesOpen(false)}
                                  className="text-xs font-semibold text-[#165036] underline underline-offset-4 decoration-[#165036]/40 hover:decoration-[#165036]"
                                >
                                  All services
                                </Link>
                                <Link
                                  href="/contact"
                                  onClick={() => setServicesOpen(false)}
                                  className="btn-pill acc !py-[4px] !pl-3.5 !pr-[4px] !text-xs"
                                >
                                  <span>Start a project</span>
                                  <ArrowCircle className="bg-[#fed78a] text-[#165036] !w-[26px] !h-[26px]" />
                                </Link>
                              </div>
                            </div>
                          </div>
                        </div>
                      </div>
                    </li>
                  );
                }

                const href = getHref(id);
                const isCurrent =
                  (id === "work" && pathname === "/works") ||
                  (id === "about" && pathname === "/about") ||
                  (id === "contact" && pathname === "/contact") ||
                  (isHome && activeId === id);

                return (
                  <li key={id}>
                    <Link
                      href={href}
                      aria-current={isCurrent ? "page" : undefined}
                    >
                      {label}
                    </Link>
                  </li>
                );
              })}
            </ul>
          </nav>

          <div className="flex items-center gap-2 ash-editorial !bg-transparent">
            <Link
              href="/contact"
              className="btn-pill btn-pill-desktop acc hidden lg:inline-flex !py-[5px] !pl-4 !pr-[5px] !text-[13.5px] whitespace-nowrap"
            >
              <span>Start a project</span>
              <ArrowCircle className="bg-[#fed78a] text-[#165036] !w-[30px] !h-[30px]" />
            </Link>

            <button
              type="button"
              popoverTarget="mobile-site-menu"
              popoverTargetAction="toggle"
              aria-controls="mobile-site-menu"
              className="lg:hidden inline-flex items-center gap-2 rounded-full bg-[#faecd2c2] px-4 py-2 text-sm font-medium text-[#165036] border border-[#16503624] backdrop-blur-md cursor-pointer"
            >
              <span>Menu</span>
            </button>

            <ul
              id="mobile-site-menu"
              popover="auto"
              className="lg:hidden fixed inset-auto top-18 right-4 w-[min(85dvw,20rem)] max-h-[calc(100dvh-6rem)] overflow-auto rounded-2xl border border-[#16503624] bg-[#f9f5ed] p-3 text-[#0f2419] shadow-2xl"
            >
              {navigation.map(({ id, label }) => (
                <li key={id}>
                  <Link
                    href={getHref(id)}
                    onClick={() => {
                      const el = document.getElementById("mobile-site-menu") as (HTMLElement & { hidePopover?: () => void }) | null;
                      el?.hidePopover?.();
                    }}
                    className="block rounded-xl px-4 py-2.5 text-sm font-medium text-[#0f2419] hover:bg-[#faecd2]"
                  >
                    {label}
                  </Link>
                </li>
              ))}
              <li className="mt-2 pt-2 border-t border-[#16503624]">
                <Link
                  href="/contact"
                  className="btn-pill acc w-full justify-between !py-1.5 !pl-4 !pr-1.5 !text-sm"
                >
                  <span>Start a project</span>
                  <ArrowCircle className="bg-[#fed78a] text-[#165036]" />
                </Link>
              </li>
            </ul>
          </div>
        </div>
      </header>
    </>
  );
}
