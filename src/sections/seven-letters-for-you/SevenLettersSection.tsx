"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ChevronLeft, ChevronRight, Feather, Heart, Mail, X } from "lucide-react";
import { CurtainReveal, EDITORIAL_EASE } from "@/components/MotionPrimitives";

type LetterCategory = "Love Letter" | "Birthday Wish" | "Personal Letter";

interface KeepsakeLetter {
  id: string;
  category: LetterCategory;
  title: string;
  salutation: string;
  preview: string;
  paragraphs: string[];
  signoff: string;
}

const SEVEN_LETTERS: KeepsakeLetter[] = [
  // Four Love Letters
  {
    id: "my-favourite-person",
    category: "Love Letter",
    title: "My Favourite Person",
    salutation: "Dearest Vaishnavi,",
    preview:
      "Out of every crowded room and every ordinary afternoon, somehow it is always you I want to tell everything to first.",
    paragraphs: [
      "I do not think you realize how quietly you became the person my mind looks for first. Whenever something funny happens, whenever a day feels a little too heavy, or whenever the sky looks unusually pretty at sunset, my very first thought is always how much I want to share it with you.",
      "Being around you never feels like an effort. Even silence with you feels warm, comfortable, and completely enough. You have this rare, effortless way of turning the smallest hours into the ones I remember longest.",
      "In a world full of passing conversations and rushing days, you are my favourite place to slow down — my favourite person, without a single doubt.",
    ],
    signoff: "Always yours to lean on",
  },
  {
    id: "if-i-could-pause-time",
    category: "Love Letter",
    title: "If I Could Pause Time",
    salutation: "Hey Princess,",
    preview:
      "There are certain afternoons I would fold up and keep forever if the clock would only let me.",
    paragraphs: [
      "If someone ever handed me a button that could freeze a single afternoon in place, I would not waste it on anything grand. I would use it on the quiet moments we have already lived — walking beside you outside class, laughing over nothing in particular, or simply watching your eyes light up mid-story.",
      "Time moves way too fast when I am with you. Minutes slip by like seconds, and before I even realize it, the evening is already asking us to head home.",
      "So until someone invents a way to slow the clock down, I am going to keep memorizing every little detail of our days together — the way you laugh, the way you talk, and how peaceful the world feels whenever you are right next to me.",
    ],
    signoff: "Holding onto every minute with you",
  },
  {
    id: "the-little-things-about-you",
    category: "Love Letter",
    title: "The Little Things About You",
    salutation: "Dear Vaishnavi,",
    preview:
      "It is never just the big moments — it is the tiny, unguarded habits you do not even notice.",
    paragraphs: [
      "People always talk about grand gestures, but if I am honest, it is the smallest things about you that undo me every single time. The way your expression shifts when you are deeply focused on your notes. The way a genuine smile reaches your eyes before you even finish a sentence.",
      "I love how deeply you care about the people around you, even when you try to act tough. I love the gentle stubbornness in your voice when you are defending something you believe in, and the soft warmth you bring into a room without even trying.",
      "You probably never notice half of these little things about yourself, so let this letter remind you: someone notices every single one, and adores you for all of them.",
    ],
    signoff: "Noticing every little detail",
  },
  {
    id: "always-my-princess",
    category: "Love Letter",
    title: "Always My Princess",
    salutation: "My Dearest Princess,",
    preview:
      "Not a nickname for just one birthday — a promise of how gently I want you to always be treated.",
    paragraphs: [
      "Calling you Princess was never just a playful word to me. It is a reminder of the softness, respect, and care you deserve every single day — not only on 29 December, and not only when everything is easy.",
      "Even as you step into nineteen and grow stronger, wiser, and more independent with every passing season, I never want you to feel like you have to carry the whole world alone.",
      "No matter how many years roll by or how much life changes around us, you will always have a place where you are celebrated, protected, and treasured — always my Princess.",
    ],
    signoff: "Forever in your corner",
  },

  // Two Birthday Wishes
  {
    id: "the-world-got-you-today",
    category: "Birthday Wish",
    title: "The World Got You Today",
    salutation: "Happy 19th Birthday, Vaishnavi,",
    preview:
      "Nineteen years ago on 29 December, the world quietly became a much warmer, brighter place.",
    paragraphs: [
      "Before anything else today, I just want to celebrate the simple miracle that you exist. Nineteen years ago on this very day, the world received someone with a heart full of kindness, a mind full of quiet brilliance, and a smile that can soften the hardest evening.",
      "Thank you for being born, for growing into the wonderful person you are today, and for letting me be a part of your nineteenth chapter.",
      "May today wrap you in laughter, sweet surprises, warm hugs, and the unmistakable feeling of being deeply loved from the moment you wake up until the very last minute of 29 December.",
    ],
    signoff: "Celebrating you with all my heart",
  },
  {
    id: "a-thousand-beautiful-tomorrows",
    category: "Birthday Wish",
    title: "A Thousand Beautiful Tomorrows",
    salutation: "To Your 19th Year,",
    preview:
      "My wish for you goes far beyond today — it stretches into every quiet sunrise waiting ahead of you.",
    paragraphs: [
      "As you blow out your candles for nineteen, my wish for you is not just one happy day — it is a thousand gentle, luminous tomorrows. Mornings where you wake up excited for what lies ahead, and evenings where your heart feels light and proud of how far you have come.",
      "I wish you rooms where your voice is valued, friendships that feel like home, dreams that unfold even more beautifully than you imagined, and moments of unexpected joy that catch you completely off guard.",
      "Whatever this new year brings your way, I hope it meets you with softness, courage, and endless reasons to smile.",
    ],
    signoff: "Wishing you the brightest year ahead",
  },

  // One Personal Letter
  {
    id: "you-matter-more-than-you-know",
    category: "Personal Letter",
    title: "You Matter More Than You Know",
    salutation: "Vaishnavi, please read this slowly,",
    preview:
      "On the days you feel quiet, tired, or unsure of yourself, I want these words waiting right here for you.",
    paragraphs: [
      "This last letter is just from my heart to yours, with no occasion needed at all. There will be days in life when everything feels loud, when expectations feel heavy, or when you quietly wonder if you are doing enough. On every single one of those days, I need you to remember one unshakeable truth: you matter more than you will ever fully see.",
      "Your presence changes the temperature of a room. Your kindness lingers with people long after you have walked away. You do not have to be perfect, tireless, or endlessly strong to be worthy of love and rest — you are already more than enough simply by being you.",
      "Whenever you forget your own worth, come back to this page. Someone out here is endlessly grateful that you are in this world, cheering for you quietly and proudly, every single day.",
    ],
    signoff: "With all the sincerity in my heart",
  },
];

const FILTERS: Array<"All" | LetterCategory> = [
  "All",
  "Love Letter",
  "Birthday Wish",
  "Personal Letter",
];

export function SevenLettersSection() {
  const [activeFilter, setActiveFilter] = useState<"All" | LetterCategory>("All");
  const [selectedId, setSelectedId] = useState<string | null>(null);

  const visibleLetters =
    activeFilter === "All"
      ? SEVEN_LETTERS
      : SEVEN_LETTERS.filter((letter) => letter.category === activeFilter);

  const selectedIndex = selectedId
    ? SEVEN_LETTERS.findIndex((l) => l.id === selectedId)
    : -1;
  const selectedLetter = selectedIndex >= 0 ? SEVEN_LETTERS[selectedIndex] : null;

  const openPrev = () => {
    if (selectedIndex < 0) return;
    const prevIdx = (selectedIndex - 1 + SEVEN_LETTERS.length) % SEVEN_LETTERS.length;
    setSelectedId(SEVEN_LETTERS[prevIdx].id);
  };

  const openNext = () => {
    if (selectedIndex < 0) return;
    const nextIdx = (selectedIndex + 1) % SEVEN_LETTERS.length;
    setSelectedId(SEVEN_LETTERS[nextIdx].id);
  };

  return (
    <section
      id="seven-letters"
      className="relative w-full py-28 md:py-36 px-6 md:px-12 bg-bg-1 border-b border-white/10"
    >
      <div className="max-w-6xl mx-auto">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
          <CurtainReveal className="max-w-2xl">
            <h2 className="font-display font-bold text-4xl sm:text-5xl text-fg leading-[1.06] tracking-[-0.04em]">
              Seven Letters <span className="heading-baby-pink">For You</span>
            </h2>
            <p className="mt-3 text-sm sm:text-base text-fg/65 font-normal">
              Four love letters, two birthday wishes, and one personal letter kept just for you.
            </p>
          </CurtainReveal>

          {/* Category filter pills */}
          <div className="flex flex-wrap gap-2">
            {FILTERS.map((filter) => {
              const isActive = activeFilter === filter;
              return (
                <button
                  key={filter}
                  type="button"
                  onClick={() => setActiveFilter(filter)}
                  className={`relative px-4 py-2 rounded-full text-[11px] tracking-[0.15em] uppercase transition-colors cursor-pointer border ${
                    isActive
                      ? "border-accent/60 text-bg-0 font-semibold"
                      : "border-white/12 text-fg/65 hover:border-accent/40 hover:text-fg bg-bg-0/55"
                  }`}
                >
                  {isActive && (
                    <motion.span
                      layoutId="seven-letters-filter-pill"
                      transition={{ type: "spring", stiffness: 320, damping: 28 }}
                      className="absolute inset-0 rounded-full bg-accent"
                    />
                  )}
                  <span className="relative z-10">{filter}</span>
                </button>
              );
            })}
          </div>
        </div>

        {/* 7 Keepsake Letter Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {visibleLetters.map((letter, idx) => (
            <motion.button
              key={letter.id}
              type="button"
              onClick={() => setSelectedId(letter.id)}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.18 }}
              transition={{
                duration: 0.55,
                delay: (idx % 3) * 0.07,
                ease: EDITORIAL_EASE,
              }}
              className={`atelier-card group rounded-2xl p-7 text-left flex flex-col justify-between transition-colors cursor-pointer hover:!border-accent/55 ${
                letter.category === "Personal Letter" && activeFilter === "All"
                  ? "sm:col-span-2 lg:col-span-3"
                  : ""
              }`}
            >
              <div>
                <div className="flex items-center justify-between gap-3 mb-5">
                  <span className="inline-flex items-center gap-1.5 text-[10px] tracking-[0.2em] uppercase text-accent">
                    {letter.category === "Love Letter" ? (
                      <Heart className="w-3.5 h-3.5" />
                    ) : letter.category === "Personal Letter" ? (
                      <Feather className="w-3.5 h-3.5" />
                    ) : (
                      <Mail className="w-3.5 h-3.5" />
                    )}
                    <span>{letter.category}</span>
                  </span>
                  <span className="w-7 h-7 rounded-full bg-accent/14 border border-accent/35 text-accent font-hand font-bold text-xs flex items-center justify-center">
                    V
                  </span>
                </div>

                <h3 className="font-display font-bold text-2xl text-fg leading-snug tracking-[-0.02em] group-hover:text-accent transition-colors">
                  {letter.title}
                </h3>

                <p className="mt-3 text-sm leading-relaxed text-fg/68 font-normal max-w-2xl">
                  {letter.preview}
                </p>
              </div>

              <div className="mt-6 pt-4 border-t border-white/10 flex items-center justify-between text-[11px] tracking-[0.18em] uppercase text-fg/50 group-hover:text-accent transition-colors">
                <span>Read letter</span>
                <span>→</span>
              </div>
            </motion.button>
          ))}
        </div>
      </div>

      {/* Full Letter Reading Modal */}
      <AnimatePresence>
        {selectedLetter && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelectedId(null)}
            className="fixed inset-0 z-50 bg-black/80 backdrop-blur-md flex items-center justify-center p-4 sm:p-6 overflow-y-auto"
          >
            <motion.article
              key={selectedLetter.id}
              initial={{ opacity: 0, scale: 0.95, y: 16 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.96, y: 10 }}
              transition={{ duration: 0.35, ease: EDITORIAL_EASE }}
              onClick={(e) => e.stopPropagation()}
              className="atelier-card relative w-full max-w-2xl rounded-3xl p-7 sm:p-11 !border-accent/45 my-auto"
            >
              <button
                type="button"
                onClick={() => setSelectedId(null)}
                aria-label="Close letter"
                className="absolute top-5 right-5 w-9 h-9 rounded-full border border-white/15 flex items-center justify-center text-fg/80 hover:border-accent hover:text-accent transition-colors cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>

              <p className="text-[11px] tracking-[0.22em] uppercase text-accent">
                {selectedLetter.category}
              </p>
              <h3 className="mt-2 font-display font-bold text-3xl sm:text-4xl text-fg tracking-[-0.03em]">
                {selectedLetter.title}
              </h3>

              <div className="my-6 h-[1px] w-14 bg-accent/45" />

              <p className="font-hand font-bold text-2xl text-accent/95 mb-5">
                {selectedLetter.salutation}
              </p>

              <div className="space-y-4 text-[15px] sm:text-[16px] leading-[1.85] text-fg/82 font-normal">
                {selectedLetter.paragraphs.map((para, i) => (
                  <p key={i}>{para}</p>
                ))}
              </div>

              <div className="mt-8 pt-6 border-t border-white/10 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <p className="font-hand font-bold text-2xl text-accent">
                  {selectedLetter.signoff}
                </p>

                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={openPrev}
                    aria-label="Previous letter"
                    className="atelier-btn-ghost w-9 h-9 rounded-full flex items-center justify-center cursor-pointer"
                  >
                    <ChevronLeft className="w-4 h-4" />
                  </button>
                  <span className="text-[11px] tabular-nums tracking-[0.16em] text-fg/55 px-1">
                    {selectedIndex + 1} / {SEVEN_LETTERS.length}
                  </span>
                  <button
                    type="button"
                    onClick={openNext}
                    aria-label="Next letter"
                    className="atelier-btn-ghost w-9 h-9 rounded-full flex items-center justify-center cursor-pointer"
                  >
                    <ChevronRight className="w-4 h-4" />
                  </button>
                </div>
              </div>
            </motion.article>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
