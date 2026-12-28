import { useEffect, useState } from "react";
import { projects, socialLinks } from "../data/portfolioData";

// Inline GitHub SVG icon
function GitHubIcon({ className = "h-4 w-4" }) {
  return (
    <svg
      className={`${className} fill-current`}
      viewBox="0 0 24 24"
      aria-hidden="true"
    >
      <path d="M12 .5C5.37.5 0 5.87 0 12.5c0 5.3 3.44 9.8 8.21 11.39.6.11.82-.26.82-.58 0-.29-.01-1.05-.02-2.06-3.34.73-4.04-1.61-4.04-1.61-.55-1.39-1.34-1.76-1.34-1.76-1.09-.75.08-.73.08-.73 1.21.08 1.85 1.24 1.85 1.24 1.07 1.84 2.81 1.31 3.5 1 .11-.78.42-1.31.76-1.61-2.67-.3-5.47-1.33-5.47-5.93 0-1.31.47-2.38 1.24-3.22-.12-.3-.54-1.52.12-3.18 0 0 1.01-.32 3.3 1.23a11.5 11.5 0 0 1 6.01 0c2.29-1.55 3.3-1.23 3.3-1.23.66 1.66.24 2.88.12 3.18.77.84 1.24 1.91 1.24 3.22 0 4.61-2.81 5.62-5.48 5.92.43.37.81 1.1.81 2.22 0 1.6-.01 2.9-.01 3.29 0 .32.22.7.82.58A12.01 12.01 0 0 0 24 12.5C24 5.87 18.63.5 12 .5Z" />
    </svg>
  );
}

// Inline external link SVG icon
function ExternalLinkIcon({ className = "h-4 w-4" }) {
  return (
    <svg
      className={className}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      aria-hidden="true"
    >
      <path
        strokeLinecap="round"
        strokeLinejoin="round"
        d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"
      />
      <polyline points="15 3 21 3 21 9" />
      <line x1="10" y1="14" x2="21" y2="3" />
    </svg>
  );
}

// Individual project card with 1px gradient border, flagship highlight, and optional dashboard previews
function ProjectCard({ project, aosDelay, onSelectScreenshot }) {
  const hasDemo =
    typeof project.links?.demo === "string" && project.links.demo.trim() !== "";

  return (
    <div
      data-aos="fade-up"
      data-aos-delay={aosDelay}
      className={`rounded-2xl p-[1px] transition-all duration-300 ${
        project.isFlagship
          ? "bg-gradient-to-r from-red-500/50 via-white/10 to-red-500/30 hover:from-red-500 hover:via-red-500/40 hover:to-red-500/70"
          : "bg-white/10 hover:bg-white/20"
      }`}
    >
      <article className="rounded-2xl bg-[#0f0f0f]/90 p-6 backdrop-blur-md md:p-8">
        {project.badge && (
          <div className="mb-4">
            <span className="inline-block rounded-full border border-red-500/25 bg-red-500/10 px-3.5 py-1 text-xs font-bold uppercase tracking-widest text-red-400">
              {project.badge}
            </span>
          </div>
        )}

        <div className="flex flex-col gap-6 md:flex-row md:items-center md:justify-between">
          <div className="max-w-3xl">
            <div className="flex items-baseline gap-4">
              <span className="font-serif text-5xl italic font-black text-white/10">
                {project.number}
              </span>
              <h3 className="text-2xl font-black tracking-tight text-white md:text-3xl">
                {project.title}
              </h3>
            </div>

            <p className="mt-4 text-sm leading-relaxed text-white/60 md:text-base">
              {project.description}
            </p>

            <div className="mt-5 flex flex-wrap gap-2">
              {project.techTags.map((tag) => (
                <span
                  key={tag}
                  className="rounded-full border border-white/10 bg-white/5 px-3.5 py-1 text-xs font-bold text-white/80 transition-colors duration-200 hover:border-red-500/40 hover:bg-[#ff2a2a] hover:text-white"
                >
                  {tag}
                </span>
              ))}
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-3 md:shrink-0">
            {project.links?.github && (
              <a
                href={project.links.github}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/5 px-5 py-2.5 text-xs font-bold text-white transition hover:border-white hover:bg-white hover:text-black"
              >
                <GitHubIcon />
                <span>GitHub</span>
              </a>
            )}

            {hasDemo ? (
              <a
                href={project.links.demo}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-full bg-[#ff2a2a] px-5 py-2.5 text-xs font-bold text-white shadow-lg shadow-[#ff2a2a]/25 transition hover:bg-[#e02222]"
              >
                <span>Live Demo</span>
                <ExternalLinkIcon />
              </a>
            ) : (
              <a
                href="#"
                onClick={(e) => e.preventDefault()}
                aria-disabled="true"
                className="inline-flex cursor-not-allowed items-center gap-2 rounded-full border border-white/10 bg-white/5 px-5 py-2.5 text-xs font-bold text-white/40"
              >
                <span>Demo Coming Soon</span>
              </a>
            )}
          </div>
        </div>

        {/* Optional interactive dashboard / project screenshots strip */}
        {project.screenshots?.length > 0 && (
          <div className="mt-7 border-t border-white/10 pt-6">
            <p className="mb-3 text-xs font-bold uppercase tracking-widest text-white/50">
              Dashboard Views (Click to Expand)
            </p>
            <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
              {project.screenshots.map((shot, idx) => (
                <button
                  key={shot.label}
                  type="button"
                  onClick={() =>
                    onSelectScreenshot({
                      title: project.title,
                      screenshots: project.screenshots,
                      index: idx,
                    })
                  }
                  className="group overflow-hidden rounded-xl border border-white/10 bg-black/50 text-left transition hover:border-red-500/60"
                >
                  <div className="aspect-video overflow-hidden bg-black">
                    <img
                      src={shot.src}
                      alt={`${project.title} — ${shot.label}`}
                      className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
                    />
                  </div>
                  <p className="truncate px-2.5 py-2 text-[11px] font-semibold text-white/75 group-hover:text-white">
                    {shot.label}
                  </p>
                </button>
              ))}
            </div>
          </div>
        )}
      </article>
    </div>
  );
}

// Featured Projects section with faint grid background and screenshot preview modal
export default function Projects() {
  const [preview, setPreview] = useState(null);

  useEffect(() => {
    if (!preview) return;
    const handleKey = (e) => {
      if (e.key === "Escape") {
        setPreview(null);
      } else if (e.key === "ArrowRight") {
        setPreview((prev) =>
          prev
            ? { ...prev, index: (prev.index + 1) % prev.screenshots.length }
            : null
        );
      } else if (e.key === "ArrowLeft") {
        setPreview((prev) =>
          prev
            ? {
                ...prev,
                index:
                  (prev.index - 1 + prev.screenshots.length) %
                  prev.screenshots.length,
              }
            : null
        );
      }
    };
    window.addEventListener("keydown", handleKey);
    return () => window.removeEventListener("keydown", handleKey);
  }, [preview]);

  const currentShot = preview ? preview.screenshots[preview.index] : null;

  return (
    <section
      id="projects"
      className="bg-[#0a0a0a] bg-[linear-gradient(to_right,#8080800a_1px,transparent_1px),linear-gradient(to_bottom,#8080800a_1px,transparent_1px)] bg-[size:80px_80px] px-6 pt-24 pb-32 text-white md:px-12"
    >
      <div className="mx-auto max-w-6xl">
        {/* Section header */}
        <div data-aos="fade-up" className="mb-14 text-center">
          <span className="inline-block rounded-full border border-white/15 bg-white/5 px-4 py-1.5 text-xs font-bold uppercase tracking-[0.2em] text-[#ff2a2a]">
            Featured Projects
          </span>
          <h2 className="mt-4 text-4xl font-black tracking-tight text-white md:text-5xl lg:text-6xl">
            Work that speaks for itself
          </h2>
          <p className="mx-auto mt-4 max-w-2xl text-sm text-white/60 md:text-base">
            Data analytics and interactive Power BI projects turning raw datasets into actionable business insights.
          </p>
        </div>

        {/* Project cards list */}
        <div className="flex flex-col gap-6 md:gap-8">
          {projects.map((project, index) => (
            <ProjectCard
              key={project.id}
              project={project}
              aosDelay={(index + 1) * 100}
              onSelectScreenshot={setPreview}
            />
          ))}
        </div>

        {/* Bottom GitHub repositories CTA */}
        {socialLinks.github && (
          <div data-aos="fade-up" className="mt-14 text-center">
            <a
              href={socialLinks.github}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2.5 rounded-full border border-white/20 bg-white/5 px-7 py-3.5 text-sm font-bold text-white transition hover:border-[#ff2a2a] hover:bg-[#ff2a2a]"
            >
              <GitHubIcon className="h-4 w-4" />
              <span>Explore All My Repositories</span>
              <span aria-hidden="true">→</span>
            </a>
          </div>
        )}
      </div>

      {/* Lightbox modal for inspecting dashboard screenshots */}
      {preview && currentShot && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={`${preview.title} — ${currentShot.label}`}
          onClick={() => setPreview(null)}
          className="fixed inset-0 z-[100] flex items-center justify-center bg-black/85 p-4 backdrop-blur-sm"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-5xl rounded-2xl border border-white/15 bg-[#111111] p-4 shadow-2xl sm:p-6"
          >
            <div className="mb-4 flex items-center justify-between gap-4">
              <div>
                <p className="text-xs font-bold uppercase tracking-wider text-[#ff2a2a]">
                  {preview.title}
                </p>
                <h3 className="text-base font-bold text-white sm:text-lg">
                  {currentShot.label}
                </h3>
              </div>

              <button
                type="button"
                aria-label="Close preview"
                onClick={() => setPreview(null)}
                className="rounded-full border border-white/20 px-3 py-1.5 text-xs font-bold text-white transition hover:border-[#ff2a2a] hover:bg-[#ff2a2a]"
              >
                ✕
              </button>
            </div>

            <div className="overflow-hidden rounded-xl border border-white/10 bg-black">
              <img
                src={currentShot.src}
                alt={`${preview.title} — ${currentShot.label}`}
                className="max-h-[72vh] w-full object-contain"
              />
            </div>

            {preview.screenshots.length > 1 && (
              <div className="mt-4 flex items-center justify-between gap-3">
                <button
                  type="button"
                  onClick={() =>
                    setPreview((prev) => ({
                      ...prev,
                      index:
                        (prev.index - 1 + prev.screenshots.length) %
                        prev.screenshots.length,
                    }))
                  }
                  className="rounded-full border border-white/20 px-4 py-1.5 text-xs font-bold text-white transition hover:border-[#ff2a2a]"
                >
                  ← Previous
                </button>
                <span className="text-xs font-medium text-white/60">
                  {preview.index + 1} / {preview.screenshots.length}
                </span>
                <button
                  type="button"
                  onClick={() =>
                    setPreview((prev) => ({
                      ...prev,
                      index: (prev.index + 1) % prev.screenshots.length,
                    }))
                  }
                  className="rounded-full border border-white/20 px-4 py-1.5 text-xs font-bold text-white transition hover:border-[#ff2a2a]"
                >
                  Next →
                </button>
              </div>
            )}
          </div>
        </div>
      )}
    </section>
  );
}
