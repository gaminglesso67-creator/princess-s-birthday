"use client";

import { useState } from "react";
import { AnimatePresence, motion, useScroll, useSpring } from "framer-motion";
import { Compass, X } from "lucide-react";
import { birthdayConfig, sectionDirectory } from "@/data/birthdayConfig";

export function ScrollProgressRibbon() {
  const [drawerOpen, setDrawerOpen] = useState(false);
  const { scrollYProgress } = useScroll();
  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 160,
    damping: 28,
    restDelta: 0.001,
  });

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <>
      {/* Luminous rose-gold hairline reading progress */}
      <motion.div
        style={{ scaleX: smoothProgress }}
        className="fixed top-0 left-0 right-0 h-[2px] bg-accent origin-left z-50 pointer-events-none"
      />

      {/* Dark-glass floating navigation bar */}
      <header className="fixed top-0 left-0 right-0 z-40 pointer-events-none px-5 md:px-10 py-4 flex items-center justify-between">
        <button
          type="button"
          onClick={scrollToTop}
          className="pointer-events-auto flex items-center gap-2.5 text-xs tracking-[0.18em] uppercase text-fg/85 hover:text-fg transition-colors bg-[#121016]/75 backdrop-blur-xl border border-white/12 hover:border-accent/45 px-4 py-2 rounded-full cursor-pointer"
        >
          <span className="h-2 w-2 rounded-full bg-accent shadow-[0_0_10px_#f0a6b8]" />
          <span className="font-medium">{birthdayConfig.recipient.name}</span>
          <span className="hidden sm:inline text-fg/45 text-[11px]">
            / {birthdayConfig.recipient.dateLabel}
          </span>
        </button>

        <button
          type="button"
          onClick={() => setDrawerOpen(true)}
          className="pointer-events-auto inline-flex items-center gap-2 bg-[#121016]/75 backdrop-blur-xl border border-white/12 hover:border-accent/45 px-4 py-2 rounded-full text-[11px] tracking-[0.18em] uppercase text-fg/85 hover:text-accent transition-colors cursor-pointer"
        >
          <Compass className="w-3.5 h-3.5 text-accent" />
          <span>Index</span>
        </button>
      </header>

      {/* Slide-out Obsidian Keepsake Drawer */}
      <AnimatePresence>
        {drawerOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setDrawerOpen(false)}
            className="fixed inset-0 z-50 bg-black/70 backdrop-blur-md flex justify-end"
          >
            <motion.aside
              initial={{ x: "100%" }}
              animate={{ x: 0 }}
              exit={{ x: "100%" }}
              transition={{ type: "spring", stiffness: 280, damping: 32 }}
              onClick={(e) => e.stopPropagation()}
              className="w-full max-w-sm bg-bg-1 h-full border-l border-white/10 flex flex-col"
            >
              <div className="px-6 py-5 border-b border-white/10 flex items-center justify-between">
                <div>
                  <p className="text-[10px] tracking-[0.22em] uppercase text-accent">
                    29 December Edition
                  </p>
                  <p className="font-serif italic text-2xl text-fg">
                    {birthdayConfig.recipient.name}
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => setDrawerOpen(false)}
                  aria-label="Close index"
                  className="w-9 h-9 rounded-full border border-white/15 flex items-center justify-center text-fg/80 hover:border-accent hover:text-accent transition-colors cursor-pointer"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>

              <nav
                aria-label="All birthday rooms"
                className="flex-1 overflow-y-auto px-4 py-4 space-y-0.5"
              >
                {sectionDirectory.map((item) => (
                  <a
                    key={item.id}
                    href={`#${item.id}`}
                    onClick={() => setDrawerOpen(false)}
                    className="block px-3.5 py-2.5 rounded-lg text-sm text-fg/65 hover:text-fg hover:bg-white/[0.05] transition-colors"
                  >
                    {item.label}
                  </a>
                ))}
              </nav>
            </motion.aside>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
