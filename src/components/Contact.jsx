import { useRef, useState } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import { emailjsConfig, personalInfo, socialLinks } from "../data/portfolioData";

// Contact section with scroll-parallax giant backdrop and vivid red EmailJS form card
export default function Contact() {
  const ref = useRef(null);
  const formRef = useRef(null);
  const [status, setStatus] = useState("idle");

  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"],
  });
  const y = useTransform(scrollYProgress, [0, 1], ["-20%", "30%"]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (status === "sending") return;

    setStatus("sending");

    const form = formRef.current;
    const firstName = form?.querySelector("#firstName")?.value.trim() || "";
    const lastName = form?.querySelector("#lastName")?.value.trim() || "";
    const email = form?.querySelector("#email")?.value.trim() || "";
    const message = form?.querySelector("#message")?.value.trim() || "";

    if (!firstName || !email || !message) {
      setStatus("error");
      setTimeout(() => setStatus("idle"), 3000);
      return;
    }

    const { serviceId, templateId, publicKey } = emailjsConfig;
    const isConfigured =
      Boolean(serviceId && templateId && publicKey) &&
      serviceId !== "YOUR_EMAILJS_SERVICE_ID" &&
      templateId !== "YOUR_EMAILJS_TEMPLATE_ID" &&
      publicKey !== "YOUR_EMAILJS_PUBLIC_KEY";

    if (!isConfigured) {
      const mailtoUrl = `mailto:${personalInfo.emails.primary}?subject=Portfolio Contact from ${firstName} ${lastName}&body=${encodeURIComponent(
        `From: ${firstName} ${lastName}\nEmail: ${email}\n\n${message}`
      )}`;
      window.open(mailtoUrl, "_blank");
      setStatus("success");
      form.reset();
      setTimeout(() => setStatus("idle"), 3000);
      return;
    }

    try {
      const emailjs = await import("@emailjs/browser");
      await emailjs.sendForm(serviceId, templateId, form, publicKey);
      setStatus("success");
      form.reset();
    } catch (error) {
      console.error(error);
      setStatus("error");
    }

    setTimeout(() => setStatus("idle"), 4000);
  };

  return (
    <section
      ref={ref}
      id="contact"
      className="relative flex min-h-screen w-full items-end overflow-hidden border-t border-gray-900 bg-[#0a0a0a] pt-32"
    >
      {/* Parallax giant condensed "Contact" backdrop */}
      <motion.div
        style={{ y }}
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-10 z-0 flex justify-center"
      >
        <div
          style={{ fontFamily: "'Impact','Arial Black',sans-serif" }}
          className="origin-top scale-y-[1.6] select-none text-[25vw] font-black uppercase leading-[0.75] tracking-tighter text-white"
        >
          Contact
        </div>
      </motion.div>

      {/* Right-aligned vivid red form card */}
      <div
        data-aos="fade-up"
        className="relative z-10 ml-auto w-full bg-[#ff2a2a] p-8 text-white md:w-[85%] md:p-16 lg:w-[75%]"
      >
        {/* Header row */}
        <div className="flex flex-wrap items-center justify-between gap-4">
          <p className="text-xs font-bold uppercase tracking-[0.2em] text-white/90">
            Reach Me
          </p>

          {socialLinks.instagram && (
            <a
              href={socialLinks.instagram}
              target="_blank"
              rel="noopener noreferrer"
              className="rounded-full border border-white/40 bg-white/10 px-4 py-1.5 text-xs font-bold text-white backdrop-blur-md transition hover:bg-white hover:text-[#ff2a2a]"
            >
              DM on Instagram
            </a>
          )}
        </div>

        {/* Contact form */}
        <form
          ref={formRef}
          onSubmit={handleSubmit}
          className="mt-10 flex flex-col gap-12"
        >
          <div className="grid grid-cols-1 gap-10 md:grid-cols-2 md:gap-12">
            {/* Left column: underline-only inputs */}
            <div className="flex flex-col gap-8">
              <input
                id="firstName"
                name="first_name"
                type="text"
                required
                aria-label="First Name"
                placeholder="First Name *"
                className="w-full border-b border-white/40 bg-transparent pb-3 text-lg text-white placeholder-white outline-none transition-colors focus:border-white"
              />

              <input
                id="lastName"
                name="last_name"
                type="text"
                aria-label="Last Name"
                placeholder="Last Name"
                className="w-full border-b border-white/40 bg-transparent pb-3 text-lg text-white placeholder-white outline-none transition-colors focus:border-white"
              />

              <input
                id="email"
                name="user_email"
                type="email"
                required
                aria-label="Email"
                placeholder="Email *"
                className="w-full border-b border-white/40 bg-transparent pb-3 text-lg text-white placeholder-white outline-none transition-colors focus:border-white"
              />
            </div>

            {/* Right column: message textarea */}
            <div className="flex flex-col">
              <textarea
                id="message"
                name="message"
                required
                aria-label="Message"
                placeholder="Type your message here *"
                className="h-full min-h-[120px] w-full resize-none border-b border-white/40 bg-transparent pb-3 text-lg text-white placeholder-white outline-none transition-colors focus:border-white"
              />
            </div>
          </div>

          {/* Bottom permission, inbox note, urgent mailto, and submit pill */}
          <div className="flex flex-col gap-6 border-t border-white/25 pt-8">
            <label className="flex cursor-pointer items-start gap-3 text-sm text-white/90">
              <input
                type="checkbox"
                required
                className="mt-1 h-4 w-4 shrink-0 accent-black"
              />
              <span>
                I consent to receive a reply regarding this message.
              </span>
            </label>

            <div className="flex flex-col justify-between gap-6 sm:flex-row sm:items-end">
              <div className="space-y-1 text-xs leading-relaxed text-white/85">
                <p>
                  Your message will be sent directly to my inbox. I typically
                  respond within 24-48 hours.
                </p>
                <p>
                  Urgent inquiry? Email{" "}
                  <a
                    href={`mailto:${personalInfo.emails.primary}`}
                    className="font-bold text-white underline decoration-white/60 hover:text-black"
                  >
                    {personalInfo.emails.primary}
                  </a>
                </p>
              </div>

              <button
                type="submit"
                disabled={status === "sending"}
                className={`group inline-flex shrink-0 items-center justify-center gap-2.5 self-start rounded-full border px-8 py-3.5 text-sm font-bold transition-all duration-300 sm:self-auto ${
                  status === "sending"
                    ? "cursor-not-allowed border-white/30 bg-white/20 text-white/75"
                    : status === "success"
                      ? "border-green-400 bg-green-600 text-white"
                      : status === "error"
                        ? "border-red-900 bg-red-900 text-white"
                        : "cursor-pointer border-white bg-transparent text-white hover:bg-white hover:text-[#ff2a2a]"
                }`}
              >
                {status === "sending" && (
                  <>
                    <svg
                      className="h-4 w-4 animate-spin"
                      viewBox="0 0 24 24"
                      fill="none"
                      aria-hidden="true"
                    >
                      <circle
                        className="opacity-25"
                        cx="12"
                        cy="12"
                        r="10"
                        stroke="currentColor"
                        strokeWidth="4"
                      />
                      <path
                        className="opacity-75"
                        fill="currentColor"
                        d="M4 12a8 8 0 018-8v4a4 4 0 00-4 4H4z"
                      />
                    </svg>
                    <span>Sending...</span>
                  </>
                )}

                {status === "success" && <span>Sent Successfully ✓</span>}

                {status === "error" && <span>Failed — Try Again</span>}

                {status === "idle" && (
                  <>
                    <span>Send Message</span>
                    <svg
                      className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1.5"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2.5"
                      aria-hidden="true"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        d="M5 12h14m-6-6 6 6-6 6"
                      />
                    </svg>
                  </>
                )}
              </button>
            </div>
          </div>
        </form>
      </div>
    </section>
  );
}
