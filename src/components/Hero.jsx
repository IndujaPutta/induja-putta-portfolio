import { useEffect, useRef, useState } from "react";
import AOS from "aos";
import "aos/dist/aos.css";
import heroVideo from "../assets/hero/hero.mp4";
import heroPoster from "../assets/about/profile.png";
import { heroContent, socialLinks } from "../data/portfolioData";

// Shared inline SVG social icons for both desktop floating rail and mobile inline row
function SocialIcons({ className = "" }) {
  return (
    <>
      {socialLinks.github && (
        <a
          href={socialLinks.github}
          target="_blank"
          rel="noopener noreferrer"
          aria-label="GitHub"
          className={`text-white/60 transition-all duration-200 hover:scale-125 hover:text-white ${className}`}
        >
          <svg className="h-5 w-5 fill-current" viewBox="0 0 24 24" aria-hidden="true">
            <path d="M12 .5C5.37.5 0 5.87 0 12.5c0 5.3 3.44 9.8 8.21 11.39.6.11.82-.26.82-.58 0-.29-.01-1.05-.02-2.06-3.34.73-4.04-1.61-4.04-1.61-.55-1.39-1.34-1.76-1.34-1.76-1.09-.75.08-.73.08-.73 1.21.08 1.85 1.24 1.85 1.24 1.07 1.84 2.81 1.31 3.5 1 .11-.78.42-1.31.76-1.61-2.67-.3-5.47-1.33-5.47-5.93 0-1.31.47-2.38 1.24-3.22-.12-.3-.54-1.52.12-3.18 0 0 1.01-.32 3.3 1.23a11.5 11.5 0 0 1 6.01 0c2.29-1.55 3.3-1.23 3.3-1.23.66 1.66.24 2.88.12 3.18.77.84 1.24 1.91 1.24 3.22 0 4.61-2.81 5.62-5.48 5.92.43.37.81 1.1.81 2.22 0 1.6-.01 2.9-.01 3.29 0 .32.22.7.82.58A12.01 12.01 0 0 0 24 12.5C24 5.87 18.63.5 12 .5Z" />
          </svg>
        </a>
      )}

      {socialLinks.linkedin && (
        <a
          href={socialLinks.linkedin}
          target="_blank"
          rel="noopener noreferrer"
          aria-label="LinkedIn"
          className={`text-white/60 transition-all duration-200 hover:scale-125 hover:text-white ${className}`}
        >
          <svg className="h-5 w-5 fill-current" viewBox="0 0 24 24" aria-hidden="true">
            <path d="M19 3a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14m-.5 15.5v-5.3a3.26 3.26 0 0 0-3.26-3.26c-.85 0-1.84.52-2.28 1.3v-1.11h-2.79v8.37h2.79v-4.93c0-.77.62-1.4 1.39-1.4a1.4 1.4 0 0 1 1.4 1.4v4.93h2.75M6.88 8.56a1.68 1.68 0 0 0 1.68-1.68c0-.93-.75-1.69-1.68-1.69a1.69 1.69 0 0 0-1.69 1.69c0 .93.76 1.68 1.69 1.68m1.39 9.94v-8.37H5.5v8.37h2.77Z" />
          </svg>
        </a>
      )}

      {socialLinks.instagram && (
        <a
          href={socialLinks.instagram}
          target="_blank"
          rel="noopener noreferrer"
          aria-label="Instagram"
          className={`text-white/60 transition-all duration-200 hover:scale-125 hover:text-white ${className}`}
        >
          <svg className="h-5 w-5 fill-current" viewBox="0 0 24 24" aria-hidden="true">
            <path d="M7.8 2h8.4C19.4 2 22 4.6 22 7.8v8.4a5.8 5.8 0 0 1-5.8 5.8H7.8C4.6 22 2 19.4 2 16.2V7.8A5.8 5.8 0 0 1 7.8 2m-.2 2A3.6 3.6 0 0 0 4 7.6v8.8C4 18.39 5.61 20 7.6 20h8.8a3.6 3.6 0 0 0 3.6-3.6V7.6C20 5.61 18.39 4 16.4 4H7.6m9.65 1.5a1.25 1.25 0 0 1 1.25 1.25A1.25 1.25 0 0 1 17.25 8 1.25 1.25 0 0 1 16 6.75a1.25 1.25 0 0 1 1.25-1.25M12 7a5 5 0 0 1 5 5 5 5 0 0 1-5 5 5 5 0 0 1-5-5 5 5 0 0 1 5-5m0 2a3 3 0 0 0-3 3 3 3 0 0 0 3 3 3 3 0 0 0 3-3 3 3 0 0 0-3-3Z" />
          </svg>
        </a>
      )}
    </>
  );
}

// Hero section matching the red backdrop portrait/video and Play Reel toggle
export default function Hero() {
  const videoRef = useRef(null);
  const [isPlaying, setIsPlaying] = useState(false);

  useEffect(() => {
    AOS.init({ duration: 1000, once: true, easing: "ease-out" });

    const handleLoad = () => {
      AOS.refresh();
    };
    window.addEventListener("load", handleLoad);

    return () => {
      window.removeEventListener("load", handleLoad);
    };
  }, []);

  const toggleVideo = (e) => {
    e.stopPropagation();
    const video = videoRef.current;
    if (!video) return;

    if (video.paused) {
      video.play();
      setIsPlaying(true);
    } else {
      video.pause();
      setIsPlaying(false);
    }
  };

  return (
    <section
      id="home"
      className="relative h-screen w-full overflow-hidden bg-[#ff2a2a]"
    >
      {/* Background video fitted with object-contain so portrait/face is never zoom-cropped */}
      <video
        ref={videoRef}
        playsInline
        poster={heroPoster}
        onEnded={() => setIsPlaying(false)}
        className="absolute inset-0 z-0 h-full w-full object-contain object-top md:object-right"
      >
        <source src={heroVideo} type="video/mp4" />
      </video>

      {/* Left-to-right readability overlay */}
      <div className="pointer-events-none absolute inset-0 z-10 bg-gradient-to-r from-black/45 via-black/10 to-transparent" />

      {/* Left floating social bar on desktop */}
      <div className="fixed left-6 top-1/2 z-50 hidden -translate-y-1/2 flex-col items-center gap-5 mix-blend-difference lg:flex">
        <SocialIcons />
      </div>

      {/* Main content container */}
      <div className="absolute inset-0 z-20 mx-auto flex max-w-7xl flex-col items-start justify-end gap-8 px-6 pb-20 md:flex-row md:items-end md:justify-between md:px-12 md:pb-[8%]">
        {/* Left block */}
        <div className="max-w-2xl">
          {/* Mobile/tablet inline social icons */}
          <div
            data-aos="fade-up"
            data-aos-delay="100"
            className="mb-4 flex items-center gap-5 lg:hidden"
          >
            <SocialIcons />
          </div>

          <h1
            data-aos="fade-up"
            className="text-3xl font-bold tracking-tight text-white md:text-5xl"
          >
            {heroContent.greeting}, <br />
            <span className="text-transparent [-webkit-text-stroke:1.5px_white]">
              {heroContent.titleHighlight}
            </span>
          </h1>

          <p
            data-aos="fade-up"
            data-aos-delay="200"
            className="mt-4 max-w-md text-sm font-semibold text-white md:text-lg"
          >
            {heroContent.subtitle}
          </p>

          <div
            data-aos="fade-up"
            data-aos-delay="400"
            className="mt-6 flex flex-wrap items-center gap-3"
          >
            <a
              href={heroContent.ctaPrimary.href}
              className="rounded-full bg-white px-6 py-3 text-sm font-semibold text-black transition-transform duration-200 hover:scale-105"
            >
              {heroContent.ctaPrimary.text}
            </a>

            <a
              href={heroContent.ctaSecondary.href}
              className="rounded-full border border-white bg-black/40 px-6 py-3 text-sm font-semibold text-white backdrop-blur-md transition-transform duration-200 hover:scale-105"
            >
              {heroContent.ctaSecondary.text}
            </a>

            {heroContent.ctaResume && heroContent.ctaResume.href && (
              <a
                href={heroContent.ctaResume.href}
                download
                target={
                  heroContent.ctaResume.href.startsWith("http")
                    ? "_blank"
                    : undefined
                }
                rel={
                  heroContent.ctaResume.href.startsWith("http")
                    ? "noopener noreferrer"
                    : undefined
                }
                className="inline-flex items-center gap-2 rounded-full border border-white/50 bg-transparent px-6 py-3 text-sm font-semibold text-white transition-transform duration-200 hover:scale-105 hover:bg-white/10"
              >
                <svg
                  className="h-4 w-4"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  aria-hidden="true"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"
                  />
                  <polyline points="14 2 14 8 20 8" />
                  <line x1="12" y1="18" x2="12" y2="12" />
                  <polyline points="9 15 12 18 15 15" />
                </svg>
                {heroContent.ctaResume.text}
              </a>
            )}
          </div>
        </div>

        {/* Right block: Play Reel toggle */}
        <div
          data-aos="zoom-in"
          data-aos-delay="600"
          className="flex flex-col items-center self-end"
        >
          <button
            type="button"
            onClick={toggleVideo}
            aria-pressed={isPlaying}
            aria-label={isPlaying ? "Pause Reel" : "Play Reel"}
            className="flex h-12 w-12 items-center justify-center rounded-full border border-white/30 bg-black/20 text-white backdrop-blur-md transition-all duration-300 hover:scale-110 hover:bg-[#ff2a2a] hover:shadow-[0_0_25px_rgba(255,42,42,0.8)] md:h-20 md:w-20"
          >
            {isPlaying ? (
              <svg className="h-5 w-5 fill-current md:h-7 md:w-7" viewBox="0 0 24 24" aria-hidden="true">
                <rect x="6" y="4" width="4" height="16" rx="1" />
                <rect x="14" y="4" width="4" height="16" rx="1" />
              </svg>
            ) : (
              <svg
                className="ml-1 h-5 w-5 fill-current md:h-7 md:w-7"
                viewBox="0 0 24 24"
                aria-hidden="true"
              >
                <polygon points="6 4 20 12 6 20 6 4" />
              </svg>
            )}
          </button>
          <span className="mt-2 text-xs font-semibold uppercase tracking-widest text-white">
            {isPlaying ? "Pause" : "Play Reel"}
          </span>
        </div>
      </div>

      {/* Bottom-centre bouncing down-arrow scroll indicator */}
      <div className="pointer-events-none absolute bottom-6 left-1/2 z-20 hidden -translate-x-1/2 animate-bounce md:block">
        <svg
          className="h-6 w-6 text-white"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          aria-hidden="true"
        >
          <path strokeLinecap="round" strokeLinejoin="round" d="M19 9l-7 7-7-7" />
        </svg>
      </div>
    </section>
  );
}
