import {
  academy,
  footerContent,
  personalInfo,
  socialLinks,
} from "../data/portfolioData";

// Monospace dark footer with 3-column metadata, giant lowercase wordmark, and TAP Academy credit
export default function Footer() {
  return (
    <footer className="border-t border-white/10 bg-[#111111] pt-14 pb-8 font-mono text-white">
      <div className="mx-auto max-w-7xl px-6">
        {/* Top 3-column metadata */}
        <div className="grid gap-6 text-xs text-neutral-400 md:grid-cols-3">
          <div className="space-y-1">
            {footerContent.taglines.map((line) => (
              <p key={line}>{line}</p>
            ))}
          </div>

          <div className="space-y-1 md:text-center">
            <p className="text-neutral-300">{footerContent.credential}</p>
            <a
              href="#projects"
              className="inline-block text-[#ff2a2a] hover:underline"
            >
              View Work ↑
            </a>
          </div>

          <div className="space-y-1 md:text-right">
            <p>{personalInfo.location}</p>
            <p className="text-neutral-300">Available for opportunities</p>
          </div>
        </div>

        {/* Giant lowercase brand wordmark */}
        <div className="my-10 overflow-hidden text-center">
          <a
            href="#home"
            className="block font-sans text-[13vw] font-bold leading-none tracking-tighter text-[#f4f4f4] transition-opacity hover:opacity-90"
          >
            {personalInfo.brandName.toLowerCase()}
          </a>
        </div>

        {/* Bottom credit bar */}
        <div className="flex flex-col items-start justify-between gap-4 border-t border-white/10 pt-6 text-xs text-neutral-400 md:flex-row md:items-center">
          <div className="flex flex-wrap items-center gap-4">
            <p>{footerContent.copyright}</p>
            <span>·</span>
            <p>
              Trained at{" "}
              <a
                href={academy.url}
                target="_blank"
                rel="noopener noreferrer"
                className="font-semibold text-[#ff2a2a] hover:underline"
              >
                {academy.name}
              </a>
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-4">
            <a
              href={`mailto:${personalInfo.emails.primary}`}
              className="hover:text-white"
            >
              {personalInfo.emails.primary}
            </a>
            {socialLinks.linkedin && (
              <a
                href={socialLinks.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-white"
              >
                LinkedIn
              </a>
            )}
            {socialLinks.github && (
              <a
                href={socialLinks.github}
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-white"
              >
                Explore My GitHub ↗
              </a>
            )}
          </div>
        </div>
      </div>
    </footer>
  );
}
