import { leadershipList } from "../data/portfolioData";

// Single timeline entry alternating left (even) and right (odd) on md+ screens
function LeadershipItem({ item, index }) {
  const isEven = index % 2 === 0;

  return (
    <div
      className={`relative flex flex-col pl-12 md:items-center md:justify-between md:pl-0 ${
        isEven ? "md:flex-row" : "md:flex-row-reverse"
      }`}
    >
      {/* Red glowing dot centered on the timeline line */}
      <span
        aria-hidden="true"
        className="absolute top-6 left-4 z-10 h-4 w-4 -translate-x-1/2 rounded-full bg-[#ff2a2a] shadow-[0_0_15px_#ff2a2a] ring-4 ring-[#0a0a0a] md:left-1/2 md:top-1/2 md:-translate-y-1/2"
      />

      {/* Card column (45% width on md+) */}
      <article
        data-aos={isEven ? "fade-right" : "fade-left"}
        className={`group w-full rounded-2xl border border-white/10 bg-white/5 p-6 backdrop-blur-md transition duration-300 hover:border-red-500/40 md:w-[45%] ${
          isEven ? "md:text-right" : "md:text-left"
        }`}
      >
        {item.badge && (
          <span className="inline-block rounded-full border border-red-500/30 bg-red-500/10 px-3 py-1 text-xs font-bold uppercase tracking-wider text-red-400">
            {item.badge}
          </span>
        )}

        <h3 className="mt-3 text-xl font-black text-white transition-colors duration-200 group-hover:text-[#ff2a2a]">
          {item.title}
        </h3>

        {item.role && (
          <p className="mt-1 font-mono text-xs uppercase tracking-wider text-red-400">
            {item.role}
          </p>
        )}

        <p className="mt-3 text-sm leading-relaxed text-white/60">
          {item.description}
        </p>
      </article>

      {/* Empty spacer on the opposite side on md+ */}
      <div aria-hidden="true" className="hidden md:block md:w-[45%]" />
    </div>
  );
}

// Dark grid Leadership & Engagement timeline section
export default function Leadership() {
  if (!leadershipList?.length) return null;

  return (
    <section
      id="leadership"
      className="relative overflow-hidden bg-[#0a0a0a] bg-[linear-gradient(to_right,#8080800a_1px,transparent_1px),linear-gradient(to_bottom,#8080800a_1px,transparent_1px)] bg-[size:80px_80px] px-6 pt-24 pb-32 text-white md:px-12"
    >
      {/* Top torn-paper divider flowing from the previous #ff2a2a section */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-0 right-0 left-0 overflow-hidden leading-none"
      >
        <svg
          viewBox="0 0 1200 120"
          preserveAspectRatio="none"
          className="h-12 w-full -translate-y-[1px] rotate-180 fill-[#ff2a2a] md:h-20"
        >
          <path d="M321.39,56.44c58-10.79,114.16-30.13,172-41.86,82.39-16.72,168.19-17.73,250.45-.39C823.78,31,906.67,72,985.66,92.83c70.05,18.48,146.53,26.09,214.34,3V120H0V95.8C59.71,118.08,130.83,119.62,189.5,99.8,242.79,81.82,282.88,63.6,321.39,56.44Z" />
        </svg>
      </div>

      <div className="relative z-10 mx-auto max-w-6xl">
        {/* Centered header */}
        <div data-aos="fade-up" className="mb-16 text-center">
          <span className="inline-block rounded-full border border-white/15 bg-white/5 px-4 py-1.5 text-xs font-bold uppercase tracking-[0.2em] text-[#ff2a2a]">
            Activities
          </span>
          <h2 className="mt-4 text-4xl font-black uppercase tracking-tight text-white md:text-5xl">
            Leadership &amp; Engagement
          </h2>
          <p className="mx-auto mt-3 max-w-xl text-sm text-white/60 md:text-base">
            Community initiatives, collaborative events, and roles that shaped teamwork and communication.
          </p>
        </div>

        {/* Vertical timeline */}
        <div className="relative mx-auto max-w-5xl">
          <div
            aria-hidden="true"
            className="absolute top-0 bottom-0 left-4 w-[2px] -translate-x-1/2 bg-gradient-to-b from-[#ff2a2a] via-red-500/50 to-white/10 md:left-1/2"
          />

          <div className="space-y-10">
            {leadershipList.map((item, index) => (
              <LeadershipItem
                key={`${item.title}-${index}`}
                item={item}
                index={index}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
