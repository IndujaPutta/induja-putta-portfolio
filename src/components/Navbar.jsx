import { useEffect, useState } from "react";
import { heroContent, personalInfo } from "../data/portfolioData";

const NAV_ITEMS = [
  { label: "Home", href: "#home" },
  { label: "About", href: "#about" },
  { label: "Skills", href: "#skills" },
  { label: "Process", href: "#process" },
  { label: "Projects", href: "#projects" },
  { label: "Contact", href: "#contact" },
];

// Sticky navbar that transitions from transparent to frosted dark glass on scroll
export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-40 transition-all duration-300 ${
        scrolled
          ? "border-b border-white/10 bg-black/75 py-3.5 backdrop-blur-md"
          : "bg-transparent py-5"
      }`}
    >
      <nav
        aria-label="Primary Navigation"
        className="mx-auto flex max-w-7xl items-center justify-between px-6"
      >
        <a
          href="#home"
          className="text-xl font-black tracking-tight text-white transition-opacity hover:opacity-90"
        >
          {personalInfo.brandName}
          <span className="text-[#ff2a2a]">.</span>
        </a>

        {/* Center anchor links with animated red bottom underline */}
        <ul className="hidden items-center gap-7 md:flex">
          {NAV_ITEMS.map((item) => (
            <li key={item.href}>
              <a
                href={item.href}
                className="group relative py-1 text-sm font-medium text-neutral-200 transition-colors hover:text-white"
              >
                {item.label}
                <span className="absolute bottom-0 left-0 h-0.5 w-0 bg-[#ff2a2a] transition-all duration-300 group-hover:w-full" />
              </a>
            </li>
          ))}
        </ul>

        {/* Right frosted pill CTA + mobile toggle */}
        <div className="flex items-center gap-3">
          <a
            href={heroContent.ctaSecondary.href}
            className="hidden rounded-full border border-white/25 bg-white/10 px-5 py-2 text-xs font-semibold tracking-wide text-white backdrop-blur-md transition hover:border-[#ff2a2a] hover:bg-[#ff2a2a] sm:inline-block"
          >
            Hire Me
          </a>

          <button
            type="button"
            onClick={() => setMenuOpen((prev) => !prev)}
            aria-expanded={menuOpen}
            aria-label="Toggle navigation menu"
            className="inline-flex items-center justify-center rounded-full border border-white/25 bg-black/50 px-3.5 py-1.5 text-xs font-semibold uppercase tracking-wider text-white backdrop-blur-md transition hover:border-[#ff2a2a] md:hidden"
          >
            {menuOpen ? "Close" : "Menu"}
          </button>
        </div>
      </nav>

      {/* Mobile navigation drawer */}
      {menuOpen && (
        <div className="mt-2 border-t border-white/10 bg-black/95 px-6 py-4 backdrop-blur-md md:hidden">
          <ul className="flex flex-col gap-3">
            {NAV_ITEMS.map((item) => (
              <li key={item.href}>
                <a
                  href={item.href}
                  onClick={() => setMenuOpen(false)}
                  className="block py-1 text-sm font-medium text-neutral-200 transition-colors hover:text-[#ff2a2a]"
                >
                  {item.label}
                </a>
              </li>
            ))}
            <li>
              <a
                href={heroContent.ctaSecondary.href}
                onClick={() => setMenuOpen(false)}
                className="mt-1 inline-block rounded-full bg-[#ff2a2a] px-4 py-2 text-xs font-semibold text-white transition hover:bg-[#e02222]"
              >
                Hire Me
              </a>
            </li>
          </ul>
        </div>
      )}
    </header>
  );
}
