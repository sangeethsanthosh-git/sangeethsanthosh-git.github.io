"use client";

import { useState } from "react";
import { Check } from "lucide-react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { ArrowCircle } from "@/components/ArrowCircle";
import { services } from "@/data/portfolio";

const scopes = ["Landing / Portfolio", "Full-Stack Web App", "Mobile App (Flutter)", "E-commerce Store", "AI / Automation Tool", "UI/UX Redesign"];
const timelines = ["ASAP (1–2 weeks)", "2–4 weeks", "1–2 months", "Flexible"];

const nextSteps = [
  {
    timing: "Within one working day",
    title: "A reply from me",
    desc: "I read every message personally and follow up by email with initial thoughts or quick questions.",
  },
  {
    timing: "The same week",
    title: "A short call",
    desc: "A focused 20-minute chat to align on goals, features, and the cleanest way to ship.",
  },
  {
    timing: "After the call",
    title: "A clear plan & quote",
    desc: "You get a straightforward breakdown of timeline, milestones, and deliverables before we start.",
  },
];

export default function ContactPage() {
  const [step, setStep] = useState(1);
  const [selectedServices, setSelectedServices] = useState<string[]>(["Web Development"]);
  const [selectedScope, setSelectedScope] = useState("Full-Stack Web App");
  const [selectedTimeline, setSelectedTimeline] = useState("2–4 weeks");
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [notes, setNotes] = useState("");

  const toggleService = (title: string) => {
    setSelectedServices((prev) =>
      prev.includes(title) ? prev.filter((s) => s !== title) : [...prev, title]
    );
  };

  const handleSubmit = () => {
    const subject = encodeURIComponent(`Project Enquiry from ${name || "Portfolio Visitor"}`);
    const body = encodeURIComponent(
      `Name: ${name || "N/A"}\nEmail: ${email || "N/A"}\nServices: ${selectedServices.join(", ") || "N/A"}\nScope: ${selectedScope}\nTimeline: ${selectedTimeline}\n\nNotes:\n${notes || "N/A"}`
    );
    window.location.href = `mailto:sangeethsanthoshsaa@gmail.com?subject=${subject}&body=${body}`;
  };

  const progressPct = (step / 4) * 100;

  return (
    <div className="ash-editorial min-h-screen">
      <Navbar />

      <main id="main-content" className="pt-[clamp(112px,12vw,176px)]">
        {/* Contact Hero + 4-Step Enquiry Card */}
        <section className="pb-[clamp(64px,8vw,120px)]">
          <div className="wrap">
            <div className="grid grid-cols-1 lg:grid-cols-[1fr_1.22fr] gap-12 lg:gap-20">
              {/* Left Column */}
              <div className="flex flex-col justify-between gap-12">
                <div className="space-y-5">
                  <h1 className="font-semibold text-[clamp(2.35rem,1rem+4vw,6.2rem)] leading-[0.9] tracking-[-0.065em] text-[#0f2419]">
                    Tell me about the project
                  </h1>
                  <p className="lead text-[#1f3d2d]">
                    Four short steps, about two minutes. I read every enquiry myself and reply within one working day.
                  </p>
                </div>

                <div className="space-y-8">
                  <div>
                    <p className="mono text-[#4a6b58] mb-1">Email</p>
                    <a
                      href="mailto:sangeethsanthoshsaa@gmail.com?subject=Hi%20Sangeeth"
                      className="text-[clamp(1.05rem,0.75rem+1.6vw,2.2rem)] font-semibold tracking-[-0.03em] text-[#165036] underline underline-offset-8 decoration-[#165036]/30 hover:decoration-[#165036] transition-colors"
                    >
                      sangeethsanthoshsaa@gmail.com
                    </a>
                  </div>

                  <dl className="grid grid-cols-1 sm:grid-cols-2 gap-x-7">
                    <div className="border-t border-[#0e0e0e]/12 py-4">
                      <dt className="mono text-[#6e6a63]">Where</dt>
                      <dd className="text-sm font-medium text-[#0e0e0e] mt-1">
                        Kerala, India · Working with clients worldwide
                      </dd>
                    </div>
                    <div className="border-t border-[#0e0e0e]/12 py-4">
                      <dt className="mono text-[#6e6a63]">Reply</dt>
                      <dd className="text-sm font-medium text-[#0e0e0e] mt-1">
                        By email, within one working day
                      </dd>
                    </div>
                    <div className="border-t border-[#0e0e0e]/12 py-4 sm:col-span-2">
                      <dt className="mono text-[#6e6a63]">Now</dt>
                      <dd className="text-sm font-medium text-[#0e0e0e] mt-1 inline-flex items-center gap-2">
                        <span className="pulse-dot bg-[#22c55e]" aria-hidden="true" />
                        <span>Available for freelance &amp; collaborations</span>
                      </dd>
                    </div>
                  </dl>
                </div>
              </div>

              {/* Right Column: 4-Step Enquiry Card */}
              <div className="rounded-[20px] bg-white border border-[#0e0e0e]/12 overflow-hidden flex flex-col justify-between">
                {/* Stepper Header */}
                <div className="p-6 sm:p-8 pb-5 border-b border-[#0e0e0e]/10 space-y-5">
                  <div className="grid grid-cols-4 gap-2 text-xs">
                    {["Services", "Scope", "Details", "Review"].map((label, idx) => {
                      const num = idx + 1;
                      const isActive = step === num;
                      const isDone = step > num;
                      return (
                        <button
                          key={label}
                          type="button"
                          onClick={() => setStep(num)}
                          className="text-left cursor-pointer group"
                        >
                          <span
                            className={`mono block text-[11px] ${
                              isActive
                                ? "text-[#ff4d1f] font-semibold"
                                : isDone
                                ? "text-[#0e0e0e]"
                                : "text-[#6e6a63]"
                            }`}
                          >
                            0{num}
                          </span>
                          <span
                            className={`font-medium ${
                              isActive || isDone ? "text-[#0e0e0e]" : "text-[#6e6a63]"
                            }`}
                          >
                            {label}
                          </span>
                        </button>
                      );
                    })}
                  </div>

                  <div className="relative h-[2px] w-full bg-[#165036]/15 rounded-full">
                    <div
                      className="h-full bg-[#165036] transition-all duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] relative"
                      style={{ width: `${progressPct}%` }}
                    >
                      <span className="absolute right-0 top-1/2 -translate-y-1/2 h-2.5 w-2.5 rounded-full bg-[#fed78a] ring-2 ring-[#165036]" />
                    </div>
                  </div>
                </div>

                {/* Stepper Body */}
                <div className="p-6 sm:p-8 flex-1">
                  {step === 1 && (
                    <div className="space-y-6">
                      <div>
                        <h2 className="text-2xl font-semibold tracking-[-0.03em]">
                          What do you need?
                        </h2>
                        <p className="text-sm text-[#6e6a63] mt-1">Choose as many as apply.</p>
                      </div>

                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                        {services.map((svc, idx) => {
                          const checked = selectedServices.includes(svc.title);
                          const isLast = idx === services.length - 1;
                          return (
                            <button
                              key={svc.title}
                              type="button"
                              aria-pressed={checked}
                              onClick={() => toggleService(svc.title)}
                              className={`rounded-xl p-4 text-left border transition-all duration-200 cursor-pointer flex items-start justify-between gap-3 ${
                                isLast ? "sm:col-span-2" : ""
                              } ${
                                checked
                                  ? "bg-[#165036] text-[#f9f5ed] border-[#165036]"
                                  : "bg-[#f9f5ed] text-[#0f2419] border-transparent hover:border-[#165036]/25"
                              }`}
                            >
                              <div>
                                <p className="font-semibold text-sm">{svc.title}</p>
                                <p className={`text-xs mt-1 ${checked ? "text-[#f9f5ed]/75" : "text-[#4a6b58]"}`}>
                                  {svc.description}
                                </p>
                              </div>
                              <span
                                className={`h-5 w-5 rounded-full shrink-0 flex items-center justify-center border ${
                                  checked
                                    ? "bg-[#fed78a] border-[#fed78a] text-[#165036]"
                                    : "border-[#165036]/25 bg-white"
                                }`}
                              >
                                {checked && <Check className="w-3 h-3" />}
                              </span>
                            </button>
                          );
                        })}
                      </div>
                    </div>
                  )}

                  {step === 2 && (
                    <div className="space-y-6">
                      <div>
                        <h2 className="text-2xl font-semibold tracking-[-0.03em]">
                          Project scope &amp; timeline
                        </h2>
                        <p className="text-sm text-[#6e6a63] mt-1">
                          Pick the closest match — we can refine it together.
                        </p>
                      </div>

                      <div className="space-y-3">
                        <p className="mono text-[#6e6a63]">PROJECT TYPE</p>
                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                          {scopes.map((sc) => {
                            const active = selectedScope === sc;
                            return (
                              <button
                                key={sc}
                                type="button"
                                onClick={() => setSelectedScope(sc)}
                                className={`rounded-xl px-4 py-3 text-left text-sm font-medium border transition-colors cursor-pointer ${
                                  active
                                    ? "bg-[#0e0e0e] text-white border-[#0e0e0e]"
                                    : "bg-[#f4f2ee] text-[#0e0e0e] border-transparent hover:border-[#0e0e0e]/20"
                                }`}
                              >
                                {sc}
                              </button>
                            );
                          })}
                        </div>
                      </div>

                      <div className="space-y-3 pt-2">
                        <p className="mono text-[#6e6a63]">TARGET TIMELINE</p>
                        <div className="flex flex-wrap gap-2">
                          {timelines.map((tl) => {
                            const active = selectedTimeline === tl;
                            return (
                              <button
                                key={tl}
                                type="button"
                                onClick={() => setSelectedTimeline(tl)}
                                className={`rounded-full px-4 py-2 text-xs font-semibold border transition-colors cursor-pointer ${
                                  active
                                    ? "bg-[#0e0e0e] text-white border-[#0e0e0e]"
                                    : "bg-[#f4f2ee] text-[#0e0e0e] border-transparent hover:border-[#0e0e0e]/20"
                                }`}
                              >
                                {tl}
                              </button>
                            );
                          })}
                        </div>
                      </div>
                    </div>
                  )}

                  {step === 3 && (
                    <div className="space-y-6">
                      <div>
                        <h2 className="text-2xl font-semibold tracking-[-0.03em]">
                          Your details
                        </h2>
                        <p className="text-sm text-[#6e6a63] mt-1">
                          Tell me who you are and a few lines about what we&apos;re building.
                        </p>
                      </div>

                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                        <label className="block space-y-1.5">
                          <span className="mono text-[#6e6a63]">YOUR NAME</span>
                          <input
                            type="text"
                            value={name}
                            onChange={(e) => setName(e.target.value)}
                            placeholder="Alex Rivera"
                            className="w-full h-[52px] rounded-xl bg-[#f4f2ee] px-4 text-sm text-[#0e0e0e] placeholder:text-[#6e6a63] border border-transparent focus:border-[#0e0e0e]/30 focus:outline-none"
                          />
                        </label>

                        <label className="block space-y-1.5">
                          <span className="mono text-[#6e6a63]">EMAIL ADDRESS</span>
                          <input
                            type="email"
                            value={email}
                            onChange={(e) => setEmail(e.target.value)}
                            placeholder="alex@company.com"
                            className="w-full h-[52px] rounded-xl bg-[#f4f2ee] px-4 text-sm text-[#0e0e0e] placeholder:text-[#6e6a63] border border-transparent focus:border-[#0e0e0e]/30 focus:outline-none"
                          />
                        </label>

                        <label className="block space-y-1.5 sm:col-span-2">
                          <span className="mono text-[#6e6a63]">PROJECT BRIEF</span>
                          <textarea
                            value={notes}
                            onChange={(e) => setNotes(e.target.value)}
                            placeholder="What are you building, and what does success look like?"
                            rows={4}
                            className="w-full rounded-xl bg-[#f4f2ee] p-4 text-sm text-[#0e0e0e] placeholder:text-[#6e6a63] border border-transparent focus:border-[#0e0e0e]/30 focus:outline-none resize-y"
                          />
                        </label>
                      </div>
                    </div>
                  )}

                  {step === 4 && (
                    <div className="space-y-6">
                      <div>
                        <h2 className="text-2xl font-semibold tracking-[-0.03em]">
                          Review &amp; send
                        </h2>
                        <p className="text-sm text-[#6e6a63] mt-1">
                          Clicking send opens your email client pre-filled with your brief.
                        </p>
                      </div>

                      <dl className="border-t-[1.5px] border-[#0e0e0e] divide-y divide-[#0e0e0e]/12 text-sm">
                        <div className="py-3 flex justify-between gap-4">
                          <dt className="mono text-[#6e6a63]">Services</dt>
                          <dd className="font-medium text-right">{selectedServices.join(", ") || "Not specified"}</dd>
                        </div>
                        <div className="py-3 flex justify-between gap-4">
                          <dt className="mono text-[#6e6a63]">Scope</dt>
                          <dd className="font-medium text-right">{selectedScope}</dd>
                        </div>
                        <div className="py-3 flex justify-between gap-4">
                          <dt className="mono text-[#6e6a63]">Timeline</dt>
                          <dd className="font-medium text-right">{selectedTimeline}</dd>
                        </div>
                        <div className="py-3 flex justify-between gap-4">
                          <dt className="mono text-[#6e6a63]">From</dt>
                          <dd className="font-medium text-right">{name || "Visitor"} ({email || "No email entered"})</dd>
                        </div>
                      </dl>
                    </div>
                  )}
                </div>

                {/* Stepper Footer */}
                <div className="px-6 sm:px-8 py-5 border-t border-[#0e0e0e]/10 flex items-center justify-between gap-4">
                  <button
                    type="button"
                    disabled={step === 1}
                    onClick={() => setStep((s) => Math.max(1, s - 1))}
                    className={`text-sm font-medium transition-opacity cursor-pointer ${
                      step === 1 ? "opacity-0 pointer-events-none" : "text-[#6e6a63] hover:text-[#0e0e0e]"
                    }`}
                  >
                    ← Back
                  </button>

                  <span className="mono text-xs text-[#6e6a63]">Step {step} of 4</span>

                  {step < 4 ? (
                    <button
                      type="button"
                      onClick={() => setStep((s) => Math.min(4, s + 1))}
                      className="btn-pill bg-[#2a2a2a] text-[#f9f5ed] hover:bg-[#165036]"
                    >
                      <span>Continue</span>
                      <ArrowCircle className="bg-[#fed78a] text-[#165036]" />
                    </button>
                  ) : (
                    <button
                      type="button"
                      onClick={handleSubmit}
                      className="btn-pill acc"
                    >
                      <span>Send enquiry</span>
                      <ArrowCircle className="bg-[#fed78a] text-[#165036]" />
                    </button>
                  )}
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* What Happens Next */}
        <section className="pb-[clamp(64px,8vw,120px)]">
          <div className="wrap">
            <div className="grid grid-cols-1 lg:grid-cols-2 items-center gap-10 lg:gap-24">
              <div className="rounded-[20px] overflow-hidden border border-[#0e0e0e]/10 bg-[#ece9e3] aspect-[4/4.2]">
                <img
                  src="/images/service2.webp"
                  alt="Project planning and design"
                  className="h-full w-full object-cover"
                />
              </div>

              <div className="space-y-8">
                <h2 className="h2">What happens next</h2>

                <div className="relative pl-8 space-y-8">
                  <div className="absolute left-[7px] top-2 bottom-2 w-[2px] bg-[#165036]/25" aria-hidden="true">
                    <div className="w-full h-1/2 bg-[#165036]" />
                  </div>

                  {nextSteps.map((item) => (
                    <div key={item.title} className="relative">
                      <span
                        className="absolute -left-8 top-1.5 h-4 w-4 rounded-full bg-[#165036] ring-4 ring-[#f9f5ed]"
                        aria-hidden="true"
                      />
                      <p className="mono text-[#6e6a63]">{item.timing}</p>
                      <h3 className="text-xl font-semibold tracking-[-0.02em] mt-1">{item.title}</h3>
                      <p className="text-sm text-[#2a2927] leading-relaxed mt-1.5 max-w-[44ch]">
                        {item.desc}
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}
