"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Send } from "lucide-react";
import { CurtainReveal, EDITORIAL_EASE } from "@/components/MotionPrimitives";
import type { ChoicePrompt } from "@/lib/choicesStore";

export function BirthdayChoicesSection() {
  const [prompts, setPrompts] = useState<ChoicePrompt[]>([]);
  const [loaded, setLoaded] = useState(false);
  const [submittingId, setSubmittingId] = useState<string | null>(null);
  const [textDrafts, setTextDrafts] = useState<Record<string, string>>({});

  useEffect(() => {
    fetch("/api/choices", { cache: "no-store" })
      .then((res) => res.json())
      .then((data: { prompts?: ChoicePrompt[] }) => {
        if (Array.isArray(data.prompts)) setPrompts(data.prompts);
      })
      .catch(() => {
        // Ignore transient network errors
      })
      .finally(() => setLoaded(true));
  }, []);

  const handleSubmitAnswer = async (id: string, answer: string) => {
    const clean = answer.trim();
    if (!clean || submittingId === id) return;

    setSubmittingId(id);
    try {
      const res = await fetch("/api/choices", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ action: "select", id, option: clean }),
      });
      const data = (await res.json()) as { prompts?: ChoicePrompt[] };
      if (Array.isArray(data.prompts)) {
        setPrompts(data.prompts);
      } else {
        setPrompts((prev) =>
          prev.map((p) =>
            p.id === id
              ? { ...p, selectedOption: clean, selectedAt: new Date().toISOString() }
              : p
          )
        );
      }
    } finally {
      setSubmittingId(null);
    }
  };

  // Answered questions disappear cleanly; only unanswered questions stay visible
  const unanswered = prompts.filter((p) => !p.selectedOption);

  return (
    <section
      id="birthday-choices"
      className="relative w-full py-28 md:py-36 px-6 md:px-12 bg-bg-1 border-b border-white/10"
    >
      <div className="max-w-4xl mx-auto">
        <CurtainReveal className="text-center max-w-xl mx-auto mb-14">
          <h2 className="font-display font-bold text-4xl sm:text-5xl text-fg tracking-[-0.04em]">
            Pick Your <span className="heading-baby-pink">Birthday Plans</span>
          </h2>
          <p className="mt-3 text-sm text-fg/60">
            Choose carefully — once you answer, it locks in and disappears straight to me
          </p>
        </CurtainReveal>

        {!loaded ? null : unanswered.length === 0 ? (
          <motion.div
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, ease: EDITORIAL_EASE }}
            className="atelier-card rounded-2xl p-10 text-center max-w-xl mx-auto"
          >
            <p className="font-hand font-bold text-3xl text-accent">
              Wait for more questions to be added
            </p>
            <p className="mt-2.5 text-sm text-fg/65">
              Every answer you gave has been saved safely. Check back soon for new ones.
            </p>
          </motion.div>
        ) : (
          <div className="space-y-6">
            <AnimatePresence>
              {unanswered.map((prompt) => {
                const isSubmitting = submittingId === prompt.id;
                const isText = prompt.type === "text";

                return (
                  <motion.div
                    key={prompt.id}
                    layout
                    initial={{ opacity: 0, y: 18 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{
                      opacity: 0,
                      scale: 0.96,
                      y: -14,
                      transition: { duration: 0.35, ease: EDITORIAL_EASE },
                    }}
                    transition={{ duration: 0.5, ease: EDITORIAL_EASE }}
                    className="atelier-card rounded-2xl p-6 sm:p-8"
                  >
                    <h3 className="font-display font-bold text-xl sm:text-2xl text-fg mb-5">
                      {prompt.question}
                    </h3>

                    {isText ? (
                      <form
                        onSubmit={(e) => {
                          e.preventDefault();
                          void handleSubmitAnswer(
                            prompt.id,
                            textDrafts[prompt.id] ?? ""
                          );
                        }}
                        className="flex flex-col sm:flex-row gap-3"
                      >
                        <input
                          type="text"
                          value={textDrafts[prompt.id] ?? ""}
                          onChange={(e) =>
                            setTextDrafts((prev) => ({
                              ...prev,
                              [prompt.id]: e.target.value,
                            }))
                          }
                          disabled={isSubmitting}
                          placeholder="Type your answer here..."
                          className="flex-1 rounded-xl bg-bg-0/80 border border-white/15 px-4 py-3.5 text-sm sm:text-base text-fg placeholder:text-fg/40 focus:outline-none focus:border-accent disabled:opacity-50"
                        />
                        <button
                          type="submit"
                          disabled={
                            isSubmitting || !(textDrafts[prompt.id] ?? "").trim()
                          }
                          className="atelier-btn inline-flex items-center justify-center gap-2 rounded-xl px-6 py-3.5 text-xs tracking-[0.18em] uppercase font-semibold disabled:opacity-50 cursor-pointer"
                        >
                          <Send className="w-3.5 h-3.5" />
                          <span>{isSubmitting ? "Sending..." : "Send"}</span>
                        </button>
                      </form>
                    ) : (
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                        {prompt.options.map((opt, idx) => (
                          <button
                            key={`${prompt.id}-${idx}-${opt}`}
                            type="button"
                            disabled={isSubmitting}
                            onClick={() => void handleSubmitAnswer(prompt.id, opt)}
                            className="flex items-center justify-between gap-3 rounded-xl px-5 py-3.5 text-left text-sm sm:text-base font-medium border bg-bg-0/65 text-fg/90 border-white/12 hover:border-accent/65 hover:bg-accent/12 hover:text-fg disabled:opacity-50 transition-colors cursor-pointer"
                          >
                            <span>{opt}</span>
                          </button>
                        ))}
                      </div>
                    )}
                  </motion.div>
                );
              })}
            </AnimatePresence>
          </div>
        )}
      </div>
    </section>
  );
}
