import { leadershipList, softSkillsList } from "../data/portfolioData";

// Individual soft skill card with centered layout and hover tint
function SoftSkillCard({ skill, index }) {
  return (
    <article
      data-aos="fade-up"
      data-aos-delay={index * 100}
      className="group flex min-h-[220px] flex-col items-center justify-center rounded-3xl border border-gray-200 bg-[#f8f8f8] p-6 text-center transition-all duration-300 hover:scale-[1.03] hover:border-red-500/30 hover:bg-white hover:shadow-[0_15px_35px_rgba(255,42,42,0.12)]"
    >
      <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-white text-2xl shadow-sm transition-all duration-300 group-hover:scale-110 group-hover:bg-red-500/10">
        <span aria-hidden="true">{skill.icon}</span>
      </div>

      <h3 className="mt-4 text-base font-black uppercase tracking-wide text-gray-900">
        {skill.name}
      </h3>

      <p className="mt-2 text-sm leading-relaxed text-gray-500">{skill.desc}</p>
    </article>
  );
}

// White grid Professional Soft Skills section with top torn-paper divider
export default function SoftSkills() {
  if (!softSkillsList?.length) return null;

  const hasLeadership = Boolean(leadershipList?.length);

  return (
    <section
      id="competencies"
      className="relative overflow-hidden bg-white bg-[linear-gradient(to_right,#80808006_1px,transparent_1px),linear-gradient(to_bottom,#80808006_1px,transparent_1px)] bg-[size:60px_60px] px-6 pt-24 pb-32 text-gray-900 md:px-12"
    >
      {/* Top torn-paper SVG divider matching whichever section sits directly above */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-0 right-0 left-0 overflow-hidden leading-none"
      >
        <svg
          viewBox="0 0 1200 120"
          preserveAspectRatio="none"
          className={`h-12 w-full -translate-y-[1px] rotate-180 md:h-20 ${
            hasLeadership ? "fill-[#0a0a0a]" : "fill-[#ff2a2a]"
          }`}
        >
          <path d="M321.39,56.44c58-10.79,114.16-30.13,172-41.86,82.39-16.72,168.19-17.73,250.45-.39C823.78,31,906.67,72,985.66,92.83c70.05,18.48,146.53,26.09,214.34,3V120H0V95.8C59.71,118.08,130.83,119.62,189.5,99.8,242.79,81.82,282.88,63.6,321.39,56.44Z" />
        </svg>
      </div>

      <div className="relative z-10 mx-auto max-w-6xl">
        {/* Centered header */}
        <div data-aos="fade-up" className="mb-14 text-center">
          <span className="inline-block rounded-full border border-red-500/20 bg-red-500/10 px-4 py-1.5 text-xs font-bold uppercase tracking-[0.2em] text-[#ff2a2a]">
            Core Competencies
          </span>
          <h2 className="mt-4 text-4xl font-black uppercase tracking-tight text-gray-900 md:text-5xl">
            Professional Soft Skills
          </h2>
          <p className="mx-auto mt-3 max-w-xl text-sm text-gray-500 md:text-base">
            Essential interpersonal and problem-solving strengths that drive collaborative analytical work.
          </p>
        </div>

        {/* 4-column card grid */}
        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {softSkillsList.map((skill, index) => (
            <SoftSkillCard key={skill.name} skill={skill} index={index} />
          ))}
        </div>
      </div>
    </section>
  );
}
