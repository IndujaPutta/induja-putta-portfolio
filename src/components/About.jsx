import { useState } from "react";
import { motion } from "framer-motion";
import QRCode from "react-qr-code";
import stackImage from "../assets/about/profile.png";
import { aboutContent, personalInfo, socialLinks } from "../data/portfolioData";

// About section with a spring-dropped lanyard ID card that flips to reveal a visiting card and QR code
export default function About() {
  const [flipped, setFlipped] = useState(false);

  return (
    <section
      id="about"
      className="relative overflow-hidden bg-[#ff2a2a] px-6 pt-20 pb-40 md:px-12"
    >
      {/* Decorative 4-point-star SVGs */}
      <svg
        aria-hidden="true"
        viewBox="0 0 24 24"
        className="pointer-events-none absolute top-10 right-8 h-8 w-8 animate-pulse fill-current text-black opacity-30 md:right-16"
      >
        <path d="M12 0l2.5 8.5L23 12l-8.5 2.5L12 23l-2.5-8.5L1 12l8.5-2.5z" />
      </svg>

      <svg
        aria-hidden="true"
        viewBox="0 0 24 24"
        style={{ animationDelay: "1s" }}
        className="pointer-events-none absolute bottom-28 left-8 h-10 w-10 animate-pulse fill-current text-black opacity-30 md:left-16"
      >
        <path d="M12 0l2.5 8.5L23 12l-8.5 2.5L12 23l-2.5-8.5L1 12l8.5-2.5z" />
      </svg>

      <div className="relative z-10 mx-auto flex max-w-6xl flex-col items-start gap-16 md:flex-row">
        {/* Left: ID badge on a lanyard animated once with Framer Motion spring */}
        <motion.div
          initial={{ y: -300, opacity: 0 }}
          whileInView={{ y: 0, opacity: 1 }}
          viewport={{ once: true, amount: 0.15 }}
          transition={{ type: "spring", stiffness: 110, damping: 9, mass: 1.1 }}
          className="relative mx-auto flex w-full shrink-0 flex-col items-center md:mx-0 md:w-[350px]"
        >
          {/* Black lanyard string */}
          <div
            aria-hidden="true"
            className="absolute -top-32 left-1/2 h-40 w-3 -translate-x-1/2 bg-black"
          />

          {/* Grey clip rectangle */}
          <div
            aria-hidden="true"
            className="absolute top-3 left-1/2 z-10 h-8 w-6 -translate-x-1/2 rounded-sm bg-gray-300 shadow-md"
          />

          {/* Flippable 3D ID card button */}
          <button
            type="button"
            aria-label="Flip ID card"
            aria-pressed={flipped}
            onClick={() => setFlipped((prev) => !prev)}
            className="relative mt-8 w-full max-w-[280px] -rotate-3 cursor-pointer transition-transform duration-500 [perspective:1200px] hover:rotate-0 focus:outline-none"
          >
            <div
              className="relative aspect-[3/4] w-full transition-transform duration-700 [transform-style:preserve-3d]"
              style={{
                transform: flipped ? "rotateY(180deg)" : "rotateY(0deg)",
              }}
            >
              {/* FRONT face */}
              <div className="absolute inset-0 flex flex-col rounded-2xl bg-gray-900 p-3 shadow-2xl [backface-visibility:hidden]">
                <div
                  aria-hidden="true"
                  className="mx-auto mb-3 h-2.5 w-14 shrink-0 rounded-full bg-black/80 ring-1 ring-white/15"
                />
                <img
                  src={stackImage}
                  alt="Induja Putta — Data Analyst, TAP Academy student"
                  className="min-h-0 w-full flex-1 rounded-xl object-cover object-top"
                />
              </div>

              {/* BACK face: Visiting card */}
              <div className="absolute inset-0 flex flex-col justify-between overflow-hidden rounded-2xl bg-gradient-to-br from-[#141414] to-[#1f1f1f] p-5 text-left text-white shadow-2xl [backface-visibility:hidden] [transform:rotateY(180deg)]">
                <div
                  aria-hidden="true"
                  className="absolute top-0 right-0 left-0 h-[6px] bg-[#ff2a2a]"
                />

                <div className="pt-1">
                  <p className="text-xl font-black tracking-tight text-white">
                    {personalInfo.brandName}
                    <span className="text-[#ff2a2a]">.</span>
                  </p>
                  {personalInfo.title && (
                    <p className="mt-0.5 text-xs uppercase tracking-widest text-red-400">
                      {personalInfo.title}
                    </p>
                  )}

                  <hr className="my-2.5 border-white/10" />

                  <div className="space-y-1.5 text-xs text-white/85">
                    {personalInfo.emails?.primary && (
                      <div className="flex items-center gap-2">
                        <svg
                          className="h-4 w-4 shrink-0 text-red-400"
                          viewBox="0 0 24 24"
                          fill="none"
                          stroke="currentColor"
                          strokeWidth="2"
                          aria-hidden="true"
                        >
                          <rect x="2" y="4" width="20" height="16" rx="2" />
                          <path d="m22 7-10 6L2 7" />
                        </svg>
                        <a
                          href={`mailto:${personalInfo.emails.primary}`}
                          onClick={(e) => e.stopPropagation()}
                          className="truncate hover:text-white hover:underline"
                        >
                          {personalInfo.emails.primary}
                        </a>
                      </div>
                    )}

                    {personalInfo.phone && (
                      <div className="flex items-center gap-2">
                        <svg
                          className="h-4 w-4 shrink-0 text-red-400"
                          viewBox="0 0 24 24"
                          fill="none"
                          stroke="currentColor"
                          strokeWidth="2"
                          aria-hidden="true"
                        >
                          <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z" />
                        </svg>
                        <a
                          href={`tel:${personalInfo.phone}`}
                          onClick={(e) => e.stopPropagation()}
                          className="hover:text-white hover:underline"
                        >
                          {personalInfo.phone}
                        </a>
                      </div>
                    )}

                    {personalInfo.location && (
                      <div className="flex items-center gap-2">
                        <svg
                          className="h-4 w-4 shrink-0 text-red-400"
                          viewBox="0 0 24 24"
                          fill="none"
                          stroke="currentColor"
                          strokeWidth="2"
                          aria-hidden="true"
                        >
                          <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z" />
                          <circle cx="12" cy="10" r="3" />
                        </svg>
                        <span>{personalInfo.location}</span>
                      </div>
                    )}

                    {socialLinks.linkedin && (
                      <div className="flex items-center gap-2">
                        <svg
                          className="h-4 w-4 shrink-0 fill-current text-red-400"
                          viewBox="0 0 24 24"
                          aria-hidden="true"
                        >
                          <path d="M19 3a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14m-.5 15.5v-5.3a3.26 3.26 0 0 0-3.26-3.26c-.85 0-1.84.52-2.28 1.3v-1.11h-2.79v8.37h2.79v-4.93c0-.77.62-1.4 1.39-1.4a1.4 1.4 0 0 1 1.4 1.4v4.93h2.75M6.88 8.56a1.68 1.68 0 0 0 1.68-1.68c0-.93-.75-1.69-1.68-1.69a1.69 1.69 0 0 0-1.69 1.69c0 .93.76 1.68 1.69 1.68m1.39 9.94v-8.37H5.5v8.37h2.77Z" />
                        </svg>
                        <a
                          href={socialLinks.linkedin}
                          target="_blank"
                          rel="noopener noreferrer"
                          onClick={(e) => e.stopPropagation()}
                          className="hover:text-white hover:underline"
                        >
                          LinkedIn
                        </a>
                      </div>
                    )}

                    {socialLinks.github && (
                      <div className="flex items-center gap-2">
                        <svg
                          className="h-4 w-4 shrink-0 fill-current text-red-400"
                          viewBox="0 0 24 24"
                          aria-hidden="true"
                        >
                          <path d="M12 .5C5.37.5 0 5.87 0 12.5c0 5.3 3.44 9.8 8.21 11.39.6.11.82-.26.82-.58 0-.29-.01-1.05-.02-2.06-3.34.73-4.04-1.61-4.04-1.61-.55-1.39-1.34-1.76-1.34-1.76-1.09-.75.08-.73.08-.73 1.21.08 1.85 1.24 1.85 1.24 1.07 1.84 2.81 1.31 3.5 1 .11-.78.42-1.31.76-1.61-2.67-.3-5.47-1.33-5.47-5.93 0-1.31.47-2.38 1.24-3.22-.12-.3-.54-1.52.12-3.18 0 0 1.01-.32 3.3 1.23a11.5 11.5 0 0 1 6.01 0c2.29-1.55 3.3-1.23 3.3-1.23.66 1.66.24 2.88.12 3.18.77.84 1.24 1.91 1.24 3.22 0 4.61-2.81 5.62-5.48 5.92.43.37.81 1.1.81 2.22 0 1.6-.01 2.9-.01 3.29 0 .32.22.7.82.58A12.01 12.01 0 0 0 24 12.5C24 5.87 18.63.5 12 .5Z" />
                        </svg>
                        <a
                          href={socialLinks.github}
                          target="_blank"
                          rel="noopener noreferrer"
                          onClick={(e) => e.stopPropagation()}
                          className="hover:text-white hover:underline"
                        >
                          GitHub
                        </a>
                      </div>
                    )}
                  </div>
                </div>

                {/* Bottom QR box */}
                <div className="mt-2 flex items-center gap-3">
                  <div className="shrink-0 rounded-lg bg-white p-2">
                    <QRCode
                      value={
                        socialLinks.linkedin ||
                        "mailto:" + personalInfo.emails.primary
                      }
                      size={76}
                    />
                  </div>
                  <span className="text-[10px] text-white/60">
                    Scan to connect
                  </span>
                </div>
              </div>
            </div>
          </button>

          <p className="mt-4 text-xs font-bold text-black/60">
            Tap the card to flip ↻
          </p>
        </motion.div>

        {/* Right: Heading and bio */}
        <div data-aos="fade-left" className="flex-1">
          <h2 className="text-4xl font-black text-black md:text-5xl">
            {aboutContent.heading}
          </h2>
          <p
            className="mt-6 text-lg font-bold leading-relaxed text-red-50"
            dangerouslySetInnerHTML={{ __html: aboutContent.bio }}
          />
        </div>
      </div>

      {/* Torn-paper SVG divider transitioning smoothly into #0a0a0a TechnicalSkills */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute right-0 bottom-0 left-0 overflow-hidden leading-none"
      >
        <svg
          viewBox="0 0 1200 120"
          preserveAspectRatio="none"
          className="h-16 w-full fill-[#0a0a0a] sm:h-24"
        >
          <path d="M321.39,56.44c58-10.79,114.16-30.13,172-41.86,82.39-16.72,168.19-17.73,250.45-.39C823.78,31,906.67,72,985.66,92.83c70.05,18.48,146.53,26.09,214.34,3V120H0V95.8C59.71,118.08,130.83,119.62,189.5,99.8,242.79,81.82,282.88,63.6,321.39,56.44Z" />
        </svg>
      </div>
    </section>
  );
}
