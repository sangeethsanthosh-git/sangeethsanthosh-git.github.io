import { ArrowCircle } from "./ArrowCircle";
import { socials } from "@/data/portfolio";

export default function Footer() {
  return (
    <footer className="ft">
      <div className="wrap">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 pb-12">
          <div className="lg:col-span-6 space-y-3">
            <p className="mono text-white/55">SAY HELLO</p>
            <a
              href={socials.emailHref}
              className="ft-big inline-flex flex-wrap items-center gap-3 sm:gap-4 text-[clamp(1.15rem,2.4vw,2.2rem)] font-semibold tracking-[-0.035em] text-[#f9f5ed] hover:text-[#fed78a] transition-colors break-all sm:break-normal"
            >
              <span>sangeethsanthoshsaa@gmail.com</span>
              <ArrowCircle className="bg-[#fed78a] text-[#165036]" />
            </a>
            <div className="pt-2 space-y-1 text-sm">
              <p className="inline-flex items-center gap-2 text-white/90 font-medium">
                <span className="pulse-dot bg-[#22c55e]" aria-hidden="true" />
                Available for freelance &amp; collaborations
              </p>
              <p className="text-white/55">Working with clients worldwide</p>
            </div>
          </div>

          <div className="lg:col-span-6 grid grid-cols-2 gap-8 sm:justify-items-end">
            <div className="space-y-3">
              <p className="mono text-white/50">SITE</p>
              <ul className="space-y-2 text-sm text-white/85">
                <li><a href="/works" className="hover:text-white">Work</a></li>
                <li><a href="/#services" className="hover:text-white">Services</a></li>
                <li><a href="/about" className="hover:text-white">About</a></li>
                <li><a href="/contact" className="hover:text-white">Contact</a></li>
              </ul>
            </div>

            <div className="space-y-3">
              <p className="mono text-white/50">CONNECT</p>
              <ul className="flex flex-wrap items-center gap-2.5 pt-1">
                {socials.links
                  .filter((l) => l.label !== "Email")
                  .map((link) => (
                    <li key={link.label}>
                      <a
                        href={link.href}
                        target="_blank"
                        rel="noreferrer"
                        aria-label={link.label}
                        title={link.label}
                        className="inline-flex items-center justify-center p-1 transition-all duration-200 hover:-translate-y-0.5 hover:opacity-80"
                      >
                        <img
                          src={link.icon}
                          alt=""
                          width={22}
                          height={22}
                          className="h-[22px] w-[22px] object-contain"
                        />
                      </a>
                    </li>
                  ))}
              </ul>
            </div>
          </div>
        </div>

        <div className="ft-word" aria-hidden="true">
          Sangeeth
        </div>

        <div className="border-t border-white/15 py-6 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-white/60 text-center sm:text-left">
          <p>© {new Date().getFullYear()} Sangeeth Santhosh. Full-Stack Developer &amp; Creative Technologist.</p>
          <a href="#top" className="hover:text-white transition-colors">
            Back to top ↑
          </a>
        </div>
      </div>
    </footer>
  );
}
