import { technicalSkills } from "../data/portfolioData";

// Pill badge for an individual technical skill
function SkillBadge({ name }) {
  return (
    <span className="inline-flex items-center rounded-full border border-white/10 bg-white/5 px-4 py-2 text-sm font-medium text-white transition-colors duration-200 hover:bg-red-600/20">
      {name}
    </span>
  );
}

// Glassmorphic dark card grouping skills under one category
function SkillCard({ category, index }) {
  return (
    <div
      data-aos="fade-up"
      data-aos-delay={index * 100}
      className="rounded-2xl border border-white/10 bg-white/5 p-6 backdrop-blur-md transition-all duration-300 hover:scale-[1.02] hover:border-red-500/30 hover:shadow-[0_0_30px_rgba(239,68,68,0.2)]"
    >
      <h3 className="mb-4 border-b border-white/10 pb-3 text-lg font-black uppercase tracking-wide text-white">
        {category.title}
      </h3>
      <div className="flex flex-wrap gap-3">
        {category.skills.map((skill) => (
          <SkillBadge key={skill.name} name={skill.name} />
        ))}
      </div>
    </div>
  );
}

// Dark Technical Skills section rendered at #skills
export default function TechnicalSkills() {
  return (
    <section
      id="skills"
      className="relative overflow-hidden bg-[#0a0a0a] px-6 pt-24 pb-28 md:px-12"
    >
      {/* Ambient blurred red background circles */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-24 -right-24 h-96 w-96 rounded-full bg-red-600/10 blur-[120px]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-24 -left-24 h-96 w-96 rounded-full bg-red-600/10 blur-[120px]"
      />

      <div className="relative z-10 mx-auto max-w-6xl">
        {/* Centered section header */}
        <div data-aos="fade-up" className="mb-14 text-center">
          <span className="inline-block rounded-full border border-white/15 bg-white/5 px-4 py-1.5 text-xs font-bold uppercase tracking-[0.2em] text-[#ff2a2a]">
            Technical Stack
          </span>
          <h2 className="mt-4 text-4xl font-black uppercase tracking-tight text-white md:text-5xl">
            My Skillset
          </h2>
          <p className="mx-auto mt-3 max-w-xl text-sm text-white/50 md:text-base">
            Languages, analytics libraries, databases, and tools I use to explore data and deliver insights.
          </p>
        </div>

        {/* Responsive 3-column category grid */}
        <div className="grid grid-cols-1 gap-6 md:grid-cols-2 md:gap-8 lg:grid-cols-3">
          {technicalSkills.categories.map((category, index) => (
            <SkillCard
              key={category.title}
              category={category}
              index={index}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
