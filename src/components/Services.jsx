import { useRef, useState } from "react";
import {
  motion,
  useMotionValueEvent,
  useScroll,
  useSpring,
} from "framer-motion";
import { skillsContent } from "../data/portfolioData";

const DESKTOP_PATH =
  "M 650,200 C 400,300 200,400 300,600 C 400,800 750,750 700,950 C 650,1150 400,1150 300,1200";
const MOBILE_PATH = "M 2,0 L 2,100";

const CARD_LAYOUTS = [
  {
    className: "md:top-[10px] md:right-[5%] lg:right-[10%] rotate-2 md:rotate-6",
    aosType: "fade-left",
    aosDelay: 100,
  },
  {
    className:
      "md:top-[450px] md:left-[5%] lg:left-[10%] -rotate-2 md:-rotate-6",
    aosType: "fade-right",
    aosDelay: 200,
  },
  {
    className: "md:top-[700px] md:right-[5%] lg:right-[15%] rotate-1 md:rotate-3",
    aosType: "fade-left",
    aosDelay: 300,
  },
  {
    className:
      "md:top-[1050px] md:left-[15%] lg:left-[25%] -rotate-1 md:-rotate-3",
    aosType: "fade-right",
    aosDelay: 400,
  },
];

// Hanging-tag process card that highlights vivid red once the scroll line reaches it
function TagCard({
  number,
  title,
  text,
  className = "",
  aosDelay,
  aosType,
  pathLength,
  containerRef,
}) {
  const cardRef = useRef(null);
  const [isActive, setIsActive] = useState(false);

  useMotionValueEvent(pathLength, "change", (latest) => {
    if (!cardRef.current || !containerRef.current) return;
    const containerRect = containerRef.current.getBoundingClientRect();
    const cardRect = cardRef.current.getBoundingClientRect();
    const cardTopRelative = cardRect.top - containerRect.top;
    setIsActive(latest * containerRect.height >= cardTopRelative + 50);
  });

  return (
    <div
      ref={cardRef}
      data-aos={aosType}
      data-aos-delay={aosDelay}
      className={`md:absolute ${className}`}
    >
      <article
        className={`w-72 rounded-[2rem] border p-2 transition-colors duration-700 sm:w-80 ${
          isActive
            ? "border-[#ff2a2a] bg-[#ff2a2a] text-white shadow-[0_25px_60px_rgba(255,42,42,0.35)]"
            : "border-gray-200 bg-white text-black shadow-xl"
        }`}
      >
        {/* Top punched hole circle */}
        <div
          aria-hidden="true"
          className={`mx-auto mt-2 h-4 w-4 rounded-full border shadow-inner transition-colors duration-700 ${
            isActive
              ? "border-red-900/40 bg-white/90"
              : "border-gray-300 bg-gray-100"
          }`}
        />

        {/* Inner rounded panel */}
        <div
          className={`mt-8 min-h-[220px] rounded-[1.5rem] p-8 transition-colors duration-700 ${
            isActive ? "bg-red-700/50 text-white" : "bg-[#f4f4f4] text-gray-900"
          }`}
        >
          <span
            className={`block font-serif text-4xl italic font-black transition-colors duration-700 ${
              isActive ? "text-white/90" : "text-[#ff2a2a]"
            }`}
          >
            {number}
          </span>

          <h3
            className={`mt-3 text-2xl font-black tracking-tight transition-colors duration-700 ${
              isActive ? "text-white" : "text-gray-900"
            }`}
          >
            {title}
          </h3>

          <p
            className={`mt-2.5 text-sm leading-relaxed transition-colors duration-700 ${
              isActive ? "text-white/90" : "text-gray-600"
            }`}
          >
            {text}
          </p>
        </div>
      </article>
    </div>
  );
}

// White grid Process / Services section driven by Framer Motion scroll progress
export default function Services() {
  const containerRef = useRef(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start center", "end center"],
  });
  const pathLength = useSpring(scrollYProgress, {
    stiffness: 60,
    damping: 20,
    restDelta: 0.001,
  });

  return (
    <section
      id="process"
      ref={containerRef}
      className="relative overflow-hidden bg-white bg-[linear-gradient(to_right,#8080800a_1px,transparent_1px),linear-gradient(to_bottom,#8080800a_1px,transparent_1px)] bg-[size:80px_80px] px-6 pt-24 pb-32 text-black md:px-12"
    >
      {/* Top torn-paper SVG divider flowing from #0a0a0a TechnicalSkills */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-0 right-0 left-0 overflow-hidden leading-none"
      >
        <svg
          viewBox="0 0 1200 120"
          preserveAspectRatio="none"
          className="h-12 w-full -translate-y-[1px] rotate-180 fill-[#0a0a0a] md:h-20"
        >
          <path d="M321.39,56.44c58-10.79,114.16-30.13,172-41.86,82.39-16.72,168.19-17.73,250.45-.39C823.78,31,906.67,72,985.66,92.83c70.05,18.48,146.53,26.09,214.34,3V120H0V95.8C59.71,118.08,130.83,119.62,189.5,99.8,242.79,81.82,282.88,63.6,321.39,56.44Z" />
        </svg>
      </div>

      <div className="relative mx-auto max-w-6xl md:h-[1350px]">
        {/* Header block */}
        <div
          data-aos="fade-up"
          className="relative z-20 mb-12 md:absolute md:top-10 md:left-0 md:mb-0 md:w-[450px]"
        >
          <span className="inline-block rounded-full border border-red-500/20 bg-red-500/10 px-4 py-1.5 text-xs font-bold uppercase tracking-[0.2em] text-[#ff2a2a]">
            {skillsContent.badge}
          </span>

          <div className="relative mt-4 inline-block">
            <h2 className="pr-8 text-4xl font-black leading-[1.1] tracking-tight text-black md:text-5xl lg:text-6xl">
              {skillsContent.heading}
            </h2>

            {/* Small hand-drawn arrow SVG at bottom right of heading */}
            <svg
              aria-hidden="true"
              viewBox="0 0 20 20"
              fill="none"
              className="absolute right-0 -bottom-2 h-6 w-6 text-[#ff2a2a]"
            >
              <path
                d="M4 4 Q 10 10 15 15 M 15 15 L 10 15 M 15 15 L 15 10"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          </div>

          <p className="mt-4 text-base text-gray-600">
            {skillsContent.description}
          </p>
        </div>

        {/* Desktop three-layer scroll-masked SVG path */}
        <svg
          aria-hidden="true"
          viewBox="0 0 1000 1350"
          preserveAspectRatio="none"
          fill="none"
          className="pointer-events-none absolute top-0 left-0 z-0 hidden h-[1350px] w-full md:block"
        >
          <defs>
            <mask id="path-mask">
              <motion.path
                d={DESKTOP_PATH}
                stroke="white"
                strokeWidth="20"
                fill="none"
                style={{ pathLength }}
              />
            </mask>
          </defs>

          <path
            d={DESKTOP_PATH}
            stroke="#cbd5e1"
            strokeWidth="2"
            strokeDasharray="8 10"
            fill="none"
          />

          <path
            d={DESKTOP_PATH}
            stroke="black"
            strokeWidth="2"
            strokeDasharray="8 10"
            fill="none"
            mask="url(#path-mask)"
          />
        </svg>

        {/* Mobile three-layer straight vertical SVG path */}
        <div className="relative">
          <svg
            aria-hidden="true"
            viewBox="0 0 4 100"
            preserveAspectRatio="none"
            fill="none"
            className="pointer-events-none absolute top-0 left-[50%] z-0 h-[100%] w-4 -translate-x-1/2 md:hidden"
          >
            <defs>
              <mask id="path-mask-mobile">
                <motion.path
                  d={MOBILE_PATH}
                  stroke="white"
                  strokeWidth="20"
                  vectorEffect="non-scaling-stroke"
                  fill="none"
                  style={{ pathLength }}
                />
              </mask>
            </defs>

            <path
              d={MOBILE_PATH}
              stroke="#cbd5e1"
              strokeWidth="2"
              strokeDasharray="4 6"
              vectorEffect="non-scaling-stroke"
              fill="none"
            />

            <path
              d={MOBILE_PATH}
              stroke="black"
              strokeWidth="2"
              strokeDasharray="4 6"
              vectorEffect="non-scaling-stroke"
              fill="none"
              mask="url(#path-mask-mobile)"
            />
          </svg>

          {/* Hanging TagCards */}
          <div className="relative z-10 flex flex-col items-center gap-8 md:block md:gap-12">
            {skillsContent.cards.map((card, index) => {
              const layout = CARD_LAYOUTS[index % CARD_LAYOUTS.length];
              return (
                <TagCard
                  key={card.number}
                  number={card.number}
                  title={card.title}
                  text={card.text}
                  className={layout.className}
                  aosDelay={layout.aosDelay}
                  aosType={layout.aosType}
                  pathLength={pathLength}
                  containerRef={containerRef}
                />
              );
            })}
          </div>
        </div>

        {/* Hand-written Caveat end note */}
        {skillsContent.endText && (
          <p className="hidden rotate-6 font-['Caveat',cursive] text-3xl text-gray-600 md:absolute md:top-[1250px] md:left-[60%] md:block">
            {skillsContent.endText}
          </p>
        )}
      </div>

      {/* Bottom torn-paper SVG divider flowing into #0a0a0a Projects */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute right-0 bottom-0 left-0 overflow-hidden leading-none"
      >
        <svg
          viewBox="0 0 1200 120"
          preserveAspectRatio="none"
          className="h-12 w-full fill-[#0a0a0a] md:h-20"
        >
          <path d="M321.39,56.44c58-10.79,114.16-30.13,172-41.86,82.39-16.72,168.19-17.73,250.45-.39C823.78,31,906.67,72,985.66,92.83c70.05,18.48,146.53,26.09,214.34,3V120H0V95.8C59.71,118.08,130.83,119.62,189.5,99.8,242.79,81.82,282.88,63.6,321.39,56.44Z" />
        </svg>
      </div>
    </section>
  );
}
