"use client";

import { useEffect, useMemo, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowUp, Check, Feather, Heart, Lock, Send } from "lucide-react";
import { sectionDirectory } from "@/data/birthdayConfig";
import {
  CurtainReveal,
  EDITORIAL_EASE,
  SculptedEclipseGlow,
} from "@/components/MotionPrimitives";

const FEELINGS = [
  "Overwhelmed with love",
  "Smiling nonstop",
  "Teary-eyed",
  "Speechless",
  "Feeling truly special",
];

// All chapters before this final letter that she should explore to unseal it
const REQUIRED_CHAPTERS = sectionDirectory.filter(
  (s) => s.id !== "her-letter-back"
);

export function HerLetterBackSection() {
  const [visitedIds, setVisitedIds] = useState<string[]>([]);
  const [feeling, setFeeling] = useState<string>(FEELINGS[0]);
  const [message, setMessage] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [error, setError] = useState("");

  // Observe every section in the website so exploring them smoothly unlocks this final letter.
  // Uses a low threshold (0.01) + scroll-position check so tall mobile sections (like the Memory Museum)
  // always register as visited even when taller than the viewport.
  useEffect(() => {
    const ids = REQUIRED_CHAPTERS.map((s) => s.id);
    const elements = ids
      .map((id) => document.getElementById(id))
      .filter((el): el is HTMLElement => el !== null);

    if (elements.length === 0) return;

    const markSeen = (newlySeen: string[]) => {
      if (newlySeen.length === 0) return;
      setVisitedIds((prev) => {
        const set = new Set(prev);
        let changed = false;
        for (const id of newlySeen) {
          if (!set.has(id)) {
            set.add(id);
            changed = true;
          }
        }
        return changed ? Array.from(set) : prev;
      });
    };

    const observer = new IntersectionObserver(
      (entries) => {
        const newlySeen: string[] = [];
        for (const entry of entries) {
          if (entry.isIntersecting && entry.target.id) {
            newlySeen.push(entry.target.id);
          }
        }
        markSeen(newlySeen);
      },
      { threshold: 0.01 }
    );

    elements.forEach((el) => observer.observe(el));

    // Scroll fallback: any section scrolled into or above the viewport counts as visited
    const checkScrolledSections = () => {
      const triggerY = window.innerHeight * 0.88;
      const seen: string[] = [];
      for (const el of elements) {
        const rect = el.getBoundingClientRect();
        if (rect.top <= triggerY && rect.bottom >= 0) {
          seen.push(el.id);
        }
      }
      markSeen(seen);
    };

    checkScrolledSections();
    window.addEventListener("scroll", checkScrolledSections, { passive: true });
    window.addEventListener("resize", checkScrolledSections, { passive: true });

    return () => {
      observer.disconnect();
      window.removeEventListener("scroll", checkScrolledSections);
      window.removeEventListener("resize", checkScrolledSections);
    };
  }, []);

  const totalRequired = REQUIRED_CHAPTERS.length;
  const visitedSet = useMemo(() => new Set(visitedIds), [visitedIds]);
  const visitedCount = visitedSet.size;
  const isUnsealed = visitedCount >= totalRequired;
  const progressPct = Math.min(
    100,
    Math.round((visitedCount / Math.max(1, totalRequired)) * 100)
  );

  const remainingChapters = useMemo(
    () => REQUIRED_CHAPTERS.filter((c) => !visitedSet.has(c.id)),
    [visitedSet]
  );

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const clean = message.trim();
    if (!clean || submitting) return;

    setSubmitting(true);
    setError("");
    try {
      const res = await fetch("/api/her-letter", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ action: "save", feeling, message: clean }),
      });
      if (!res.ok) {
        const data = (await res.json()) as { error?: string };
        setError(data.error ?? "Could not send right now. Please try again.");
      } else {
        setSubmitted(true);
      }
    } catch {
      setError("Could not send right now. Please try again.");
    } finally {
      setSubmitting(false);
    }
  };

  const backToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <section
      id="her-letter-back"
      className="relative w-full min-h-[100svh] pt-28 pb-12 px-6 md:px-12 bg-bg-1 text-fg flex flex-col justify-between overflow-hidden"
    >
      <SculptedEclipseGlow intensity="finale" />

      <div className="relative z-10 max-w-3xl mx-auto my-auto w-full">
        <CurtainReveal className="text-center max-w-xl mx-auto mb-12">
          <h2 className="font-display font-bold text-4xl sm:text-5xl text-fg leading-[1.06] tracking-[-0.04em]">
            Your Letter <span className="heading-baby-pink">Back to Me</span>
          </h2>
          <p className="mt-3 text-sm sm:text-base text-fg/65 font-normal">
            {isUnsealed
              ? "You explored every single corner — now this page is yours to write how you felt."
              : "This final envelope stays sealed until you have checked every chapter of your birthday keepsake."}
          </p>
        </CurtainReveal>

        <AnimatePresence mode="wait">
          {!isUnsealed ? (
            <motion.div
              key="sealed-envelope"
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.96, y: -12 }}
              transition={{ duration: 0.5, ease: EDITORIAL_EASE }}
              className="atelier-card rounded-3xl p-8 sm:p-12 text-center !border-accent/35"
            >
              {/* Wax seal lock emblem */}
              <div className="mx-auto w-16 h-16 rounded-full bg-accent/15 border border-accent/45 flex items-center justify-center text-accent shadow-[0_0_32px_rgba(251,194,215,0.22)]">
                <Lock className="w-6 h-6" />
              </div>

              <p className="mt-6 font-hand font-bold text-3xl text-fg">
                Sealed Until You Have Seen Everything
              </p>
              <p className="mt-2 text-sm text-fg/65 max-w-md mx-auto">
                Take your time with every surprise above. The moment you have visited every chapter, this wax seal will break open for you.
              </p>

              {/* Progress bar */}
              <div className="mt-7 max-w-md mx-auto">
                <div className="flex items-center justify-between text-[11px] tracking-[0.18em] uppercase text-fg/60 mb-2">
                  <span>Journey explored</span>
                  <span className="tabular-nums text-accent font-semibold">
                    {visitedCount} / {totalRequired} ({progressPct}%)
                  </span>
                </div>
                <div className="h-2 w-full rounded-full bg-white/10 overflow-hidden">
                  <motion.div
                    animate={{ width: `${progressPct}%` }}
                    transition={{ duration: 0.5, ease: EDITORIAL_EASE }}
                    className="h-full rounded-full bg-gradient-to-r from-accent-deep via-accent to-[#fbc2d7]"
                  />
                </div>
              </div>

              {/* Quick jump pills for any unvisited chapters */}
              {remainingChapters.length > 0 && (
                <div className="mt-8 pt-6 border-t border-white/10">
                  <p className="text-[11px] tracking-[0.18em] uppercase text-fg/45 mb-3">
                    Still waiting for you ({remainingChapters.length})
                  </p>
                  <div className="flex flex-wrap justify-center gap-2 max-h-40 overflow-y-auto px-1">
                    {remainingChapters.map((chapter) => (
                      <a
                        key={chapter.id}
                        href={`#${chapter.id}`}
                        className="rounded-full px-3.5 py-1.5 text-xs bg-bg-0/75 border border-white/12 text-fg/75 hover:border-accent/60 hover:text-accent transition-colors"
                      >
                        {chapter.label}
                      </a>
                    ))}
                  </div>
                </div>
              )}
            </motion.div>
          ) : submitted ? (
            <motion.div
              key="letter-sent"
              initial={{ opacity: 0, scale: 0.96, y: 14 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              transition={{ duration: 0.65, ease: EDITORIAL_EASE }}
              className="atelier-card rounded-3xl p-8 sm:p-12 text-center !border-accent/45"
            >
              <div className="mx-auto w-14 h-14 rounded-full bg-accent/18 border border-accent/50 flex items-center justify-center text-accent">
                <Heart className="w-6 h-6 fill-accent" />
              </div>

              <p className="mt-5 text-[11px] tracking-[0.22em] uppercase text-accent">
                Sealed &amp; Delivered
              </p>
              <h3 className="mt-2 font-hand font-bold text-3xl sm:text-4xl text-fg">
                Thank you for writing to me, Princess
              </h3>
              <p className="mt-3 text-sm text-fg/65 max-w-md mx-auto">
                Your words have been saved safely so I can read and treasure them forever.
              </p>

              <div className="mt-7 rounded-2xl bg-bg-0/70 border border-white/10 p-6 text-left max-w-xl mx-auto">
                <p className="text-[11px] tracking-[0.18em] uppercase text-accent mb-2">
                  Feeling: {feeling}
                </p>
                <p className="text-sm sm:text-base leading-relaxed text-fg/85 whitespace-pre-wrap">
                  {message}
                </p>
              </div>
            </motion.div>
          ) : (
            <motion.form
              key="unsealed-letter-form"
              onSubmit={handleSubmit}
              initial={{
                opacity: 0,
                clipPath: "inset(10% 4% 10% 4% round 24px)",
                scale: 0.97,
              }}
              animate={{
                opacity: 1,
                clipPath: "inset(0% 0% 0% 0% round 24px)",
                scale: 1,
              }}
              transition={{ duration: 0.75, ease: EDITORIAL_EASE }}
              className="atelier-card rounded-3xl p-7 sm:p-11 !border-accent/45 space-y-6"
            >
              <div className="flex items-center justify-between border-b border-white/10 pb-5">
                <div>
                  <span className="inline-flex items-center gap-1.5 text-[11px] tracking-[0.2em] uppercase text-accent">
                    <Check className="w-3.5 h-3.5" />
                    <span>All {totalRequired} Chapters Explored · Unsealed</span>
                  </span>
                  <p className="mt-1 font-hand font-bold text-2xl sm:text-3xl text-fg">
                    Tell me how this made you feel, Vaishnavi
                  </p>
                </div>
                <Feather className="w-5 h-5 text-accent/80 shrink-0" />
              </div>

              {/* How she feels pills */}
              <div>
                <p className="text-xs tracking-[0.16em] uppercase text-fg/55 mb-2.5">
                  How are you feeling right now?
                </p>
                <div className="flex flex-wrap gap-2">
                  {FEELINGS.map((item) => {
                    const active = feeling === item;
                    return (
                      <button
                        key={item}
                        type="button"
                        onClick={() => setFeeling(item)}
                        className={`rounded-full px-4 py-2 text-xs border transition-colors cursor-pointer ${
                          active
                            ? "bg-accent text-bg-0 border-accent font-semibold"
                            : "bg-bg-0/65 border-white/12 text-fg/75 hover:border-accent/55 hover:text-fg"
                        }`}
                      >
                        {item}
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Letter textarea (automatically gets tactile typing sound!) */}
              <div>
                <label
                  htmlFor="her-letter-textarea"
                  className="block text-xs tracking-[0.16em] uppercase text-fg/55 mb-2.5"
                >
                  Your experience &amp; feelings
                </label>
                <textarea
                  id="her-letter-textarea"
                  rows={6}
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder="Write anything in your heart — your favorite part of the website, what made you smile, or whatever you want to tell me..."
                  className="w-full rounded-2xl bg-bg-0/82 border border-white/15 px-5 py-4 text-sm sm:text-base leading-relaxed text-fg placeholder:text-fg/40 focus:outline-none focus:border-accent resize-y"
                />
              </div>

              {error && <p className="text-xs text-[#ff8aa1]">{error}</p>}

              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pt-2">
                <p className="text-xs text-fg/50">
                  Your letter goes straight to me — no one else can read it.
                </p>
                <button
                  type="submit"
                  disabled={submitting || !message.trim()}
                  className="atelier-btn inline-flex items-center justify-center gap-2.5 rounded-full px-7 py-3.5 text-xs tracking-[0.18em] uppercase font-semibold disabled:opacity-50 cursor-pointer"
                >
                  <Send className="w-3.5 h-3.5" />
                  <span>{submitting ? "Sealing..." : "Seal & Send Letter"}</span>
                </button>
              </div>
            </motion.form>
          )}
        </AnimatePresence>
      </div>

      {/* Quiet Footer at the very end of the website */}
      <footer className="relative z-10 mt-20 pt-8 border-t border-white/10 max-w-5xl mx-auto w-full flex flex-col sm:flex-row items-center justify-between gap-4 text-[11px] tracking-[0.2em] uppercase text-fg/45">
        <span>For Vaishnavi · Turning 19 · 29 December</span>
        <button
          type="button"
          onClick={backToTop}
          className="inline-flex items-center gap-2 text-accent hover:text-fg transition-colors cursor-pointer"
        >
          <ArrowUp className="w-3.5 h-3.5" />
          <span>Back to top</span>
        </button>
      </footer>
    </section>
  );
}
