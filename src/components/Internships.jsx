import { internshipsList } from "../data/portfolioData";

// Individual dark glassmorphic internship card
function InternshipCard({ intern, index }) {
  return (
    <article
      data-aos="fade-up"
      data-aos-delay={index * 150}
      className="flex flex-col justify-between rounded-3xl border border-white/10 bg-black/20 p-8 backdrop-blur-md transition-transform duration-300 hover:scale-[1.02]"
    >
      <div>
        <div className="flex flex-wrap items-center justify-between gap-2">
          <span className="font-mono text-xs uppercase tracking-wider text-white/40">
            {intern.duration}
          </span>
          <span className="rounded-full border border-white/20 bg-white/10 px-3 py-1 text-[11px] font-bold uppercase tracking-wider text-white">
            Internship
          </span>
        </div>

        <h3 className="mt-5 text-2xl font-black tracking-tight text-white">
          {intern.role}
        </h3>
        <p className="mt-1 text-sm font-bold uppercase tracking-wider text-red-200">
          {intern.organization}
        </p>

        {intern.skills?.length > 0 && (
          <div className="mt-6">
            <p className="text-xs font-bold uppercase tracking-wider text-white/80">
              Skills Gained:
            </p>
            <ul className="mt-2.5 list-disc space-y-1.5 pl-5 text-sm text-red-50">
              {intern.skills.map((skill) => (
                <li key={skill}>{skill}</li>
              ))}
            </ul>
          </div>
        )}
      </div>

      {intern.tech?.length > 0 && (
        <div className="mt-6 border-t border-white/10 pt-5">
          <p className="text-xs font-bold uppercase tracking-wider text-white/80">
            Technologies:
          </p>
          <div className="mt-3 flex flex-wrap gap-2">
            {intern.tech.map((item) => (
              <span
                key={item}
                className="rounded-full border border-white/15 bg-black/30 px-3 py-1 font-mono text-xs text-white"
              >
                {item}
              </span>
            ))}
          </div>
        </div>
      )}
    </article>
  );
}

// Vivid red Work Experience section with torn-paper top divider flowing from #projects
export default function Internships() {
  if (!internshipsList?.length) return null;

  return (
    <section
      id="experience"
      className="relative overflow-hidden bg-[#ff2a2a] px-6 pt-24 pb-32 md:px-12"
    >
      {/* Top torn-paper SVG divider matching the previous #0a0a0a section */}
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

      {/* Decorative pulsing black star bottom-left */}
      <svg
        aria-hidden="true"
        viewBox="0 0 24 24"
        className="pointer-events-none absolute bottom-12 left-8 h-10 w-10 animate-pulse fill-current text-black opacity-20 md:left-16"
      >
        <path d="M12 0l2.5 8.5L23 12l-8.5 2.5L12 23l-2.5-8.5L1 12l8.5-2.5z" />
      </svg>

      <div className="relative z-10 mx-auto max-w-6xl">
        {/* Centered header */}
        <div data-aos="fade-up" className="mb-14 text-center">
          <h2 className="text-4xl font-black uppercase tracking-tight text-black md:text-5xl">
            Work Experience
          </h2>
          <p className="mx-auto mt-3 max-w-xl text-sm font-medium text-red-100 md:text-base">
            Hands-on training and real-world analytical experience applying data tools and workflows.
          </p>
        </div>

        {/* Cards grid */}
        <div className="grid grid-cols-1 gap-6 md:gap-8 lg:grid-cols-3">
          {internshipsList.map((intern, index) => (
            <InternshipCard
              key={`${intern.organization}-${intern.role}`}
              intern={intern}
              index={index}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
