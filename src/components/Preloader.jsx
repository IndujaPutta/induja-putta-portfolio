import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { personalInfo } from "../data/portfolioData";

// Full-screen red shutter preloader with animated water-fill brand reveal
export default function Preloader() {
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => setIsLoading(false), 2200);
    return () => clearTimeout(timer);
  }, []);

  return (
    <AnimatePresence>
      {isLoading && (
        <motion.div
          key="preloader"
          initial={{ y: 0 }}
          exit={{ y: "-100%" }}
          transition={{ duration: 1.2, ease: [0.76, 0, 0.24, 1] }}
          className="fixed inset-0 z-[100000] flex h-screen w-full items-center justify-center bg-[#ff2a2a] px-6"
        >
          <motion.div
            exit={{ opacity: 0, scale: 0.95, y: -20 }}
            transition={{ duration: 0.4 }}
            className="relative text-5xl font-black tracking-tighter md:text-7xl"
          >
            {/* Background muted layer */}
            <span className="select-none text-red-900/30">
              {personalInfo.brandName}.
            </span>

            {/* Animated water-fill white layer with black period */}
            <motion.span
              aria-hidden="true"
              initial={{ clipPath: "inset(100% 0 0 0)" }}
              animate={{ clipPath: "inset(0% 0 0 0)" }}
              transition={{ duration: 1.6, ease: "easeInOut", delay: 0.2 }}
              className="absolute inset-0 select-none text-white"
            >
              {personalInfo.brandName}
              <span className="text-black">.</span>
            </motion.span>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
