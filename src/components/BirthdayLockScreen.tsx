"use client";

import { useCallback, useEffect, useState, type ReactNode } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Delete, Heart, RotateCcw } from "lucide-react";
import { EDITORIAL_EASE, SculptedEclipseGlow } from "./MotionPrimitives";

const PASSCODE = "20102026"; // 20 10 2026

type CharacterMood = "idle" | "happy" | "sad" | "celebrate";

function CuteMoodCharacter({ mood }: { mood: CharacterMood }) {
  const isHappy = mood === "happy" || mood === "celebrate";
  const isSad = mood === "sad";

  return (
    <motion.div
      animate={
        mood === "celebrate"
          ? {
              y: [0, -11, 0],
              rotate: [-5, 5, -5],
              scale: [1, 1.08, 1],
            }
          : isHappy
          ? {
              y: [0, -7, 0],
              rotate: [-3.5, 3.5, -3.5],
              scale: [1, 1.04, 1],
            }
          : isSad
          ? {
              y: [0, 3.5, 0],
              rotate: [-2.5, 2.5, -2.5],
              scale: [1, 0.98, 1],
            }
          : {
              y: [0, -5, 0],
              rotate: [-1.8, 1.8, -1.8],
              scale: [1, 1.02, 1],
            }
      }
      transition={{
        duration:
          mood === "celebrate"
            ? 0.95
            : isHappy
            ? 1.9
            : isSad
            ? 2.8
            : 3.4,
        repeat: Infinity,
        ease: "easeInOut",
      }}
      className="relative w-28 h-28 sm:w-32 sm:h-32 flex items-center justify-center select-none will-change-transform"
    >
      {/* Continuously breathing warm halo behind character */}
      <motion.div
        animate={{
          scale: isHappy ? [0.96, 1.14, 0.96] : isSad ? [0.92, 1.02, 0.92] : [0.95, 1.08, 0.95],
          opacity: isHappy ? [0.65, 1, 0.65] : isSad ? [0.45, 0.72, 0.45] : [0.55, 0.85, 0.55],
        }}
        transition={{
          duration: isHappy ? 2.2 : 3.4,
          repeat: Infinity,
          ease: "easeInOut",
        }}
        className={`pointer-events-none absolute inset-1 rounded-full blur-2xl transition-colors duration-700 ${
          isSad
            ? "bg-[#7c8fb5]/32"
            : isHappy
            ? "bg-[#f5a9bc]/46"
            : "bg-[#f3c88c]/28"
        }`}
      />

      <svg
        viewBox="0 0 120 120"
        className="relative z-10 w-full h-full drop-shadow-[0_12px_28px_rgba(0,0,0,0.45)] overflow-visible"
      >
        <defs>
          <radialGradient id="cuteFaceGrad" cx="38%" cy="32%" r="70%">
            <stop offset="0%" stopColor="#ffe7c7" />
            <stop offset="68%" stopColor="#f7cba0" />
            <stop offset="100%" stopColor="#eab086" />
          </radialGradient>
        </defs>

        {/* Tiny royal crown perched on top with gentle secondary sway */}
        <motion.g
          style={{ originX: "60px", originY: "22px" }}
          animate={
            isSad
              ? { rotate: [-4, -1, -4], y: [0, 1.2, 0] }
              : isHappy
              ? { rotate: [-4, 4, -4], y: [0, -2, 0] }
              : { rotate: [-2, 2, -2], y: [0, -1, 0] }
          }
          transition={{
            duration: isHappy ? 1.9 : 3.2,
            repeat: Infinity,
            ease: "easeInOut",
          }}
        >
          <path
            d="M42 22 L46 8 L55 16 L60 5 L65 16 L74 8 L78 22 Z"
            fill="#f3c88c"
            stroke="#d49b4b"
            strokeWidth="1.5"
            strokeLinejoin="round"
          />
          <circle cx="60" cy="6" r="2.2" fill="#f5a9bc" />
        </motion.g>

        {/* Soft plush face circle */}
        <circle
          cx="60"
          cy="66"
          r="42"
          fill="url(#cuteFaceGrad)"
          stroke="rgba(255,255,255,0.4)"
          strokeWidth="1.6"
        />

        {/* Rosy cheeks with smooth continuous blush pulse */}
        <motion.ellipse
          cx="35"
          cy="73"
          rx="8"
          ry="4.5"
          fill={isSad ? "#e09aa8" : "#f2859f"}
          animate={{
            opacity: isHappy ? [0.55, 0.78, 0.55] : isSad ? [0.2, 0.3, 0.2] : [0.36, 0.48, 0.36],
          }}
          transition={{ duration: 2.6, repeat: Infinity, ease: "easeInOut" }}
        />
        <motion.ellipse
          cx="85"
          cy="73"
          rx="8"
          ry="4.5"
          fill={isSad ? "#e09aa8" : "#f2859f"}
          animate={{
            opacity: isHappy ? [0.55, 0.78, 0.55] : isSad ? [0.2, 0.3, 0.2] : [0.36, 0.48, 0.36],
          }}
          transition={{ duration: 2.6, repeat: Infinity, ease: "easeInOut" }}
        />

        {/* Eyes with smooth crossfade and continuous living micro-motion */}
        <AnimatePresence mode="wait">
          {isHappy ? (
            <motion.g
              key="eyes-happy"
              initial={{ opacity: 0, y: 2 }}
              animate={{ opacity: 1, y: [0, -1, 0] }}
              exit={{ opacity: 0, y: -2 }}
              transition={{
                opacity: { duration: 0.25 },
                y: { duration: 1.9, repeat: Infinity, ease: "easeInOut" },
              }}
            >
              <path
                d="M36 62 Q43 52 50 62"
                fill="none"
                stroke="#2a1620"
                strokeWidth="3.6"
                strokeLinecap="round"
              />
              <path
                d="M70 62 Q77 52 84 62"
                fill="none"
                stroke="#2a1620"
                strokeWidth="3.6"
                strokeLinecap="round"
              />
            </motion.g>
          ) : isSad ? (
            <motion.g
              key="eyes-sad"
              initial={{ opacity: 0, y: -2 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 2 }}
              transition={{ duration: 0.25 }}
            >
              {/* Sad eyebrows softly pulsing */}
              <motion.g
                animate={{ y: [0, 0.8, 0] }}
                transition={{ duration: 2.6, repeat: Infinity, ease: "easeInOut" }}
              >
                <path
                  d="M35 52 Q42 50 48 46"
                  fill="none"
                  stroke="#4a2835"
                  strokeWidth="2.4"
                  strokeLinecap="round"
                />
                <path
                  d="M85 52 Q78 50 72 46"
                  fill="none"
                  stroke="#4a2835"
                  strokeWidth="2.4"
                  strokeLinecap="round"
                />
              </motion.g>
              {/* Puppy eyes */}
              <circle cx="43" cy="62" r="5.2" fill="#2a1620" />
              <circle cx="77" cy="62" r="5.2" fill="#2a1620" />
              <circle cx="41.2" cy="60" r="1.8" fill="#ffffff" />
              <circle cx="75.2" cy="60" r="1.8" fill="#ffffff" />
              {/* Continuously glistening & dripping teardrop */}
              <motion.path
                d="M83 67 C83 67 87 73 87 75.5 A4 4 0 0 1 79 75.5 C79 73 83 67 83 67 Z"
                fill="#9fd4ff"
                animate={{
                  y: [0, 8, 12],
                  opacity: [0, 0.95, 0],
                  scale: [0.85, 1, 0.8],
                }}
                transition={{
                  duration: 2.2,
                  repeat: Infinity,
                  ease: "easeInOut",
                }}
              />
            </motion.g>
          ) : (
            <motion.g
              key="eyes-idle"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.25 }}
            >
              {/* Natural smooth blinking eyes */}
              <motion.g
                style={{ originX: "60px", originY: "61px" }}
                animate={{ scaleY: [1, 1, 0.12, 1, 1] }}
                transition={{
                  duration: 4.2,
                  times: [0, 0.46, 0.5, 0.54, 1],
                  repeat: Infinity,
                  ease: "easeInOut",
                }}
              >
                <circle cx="43" cy="61" r="5" fill="#2a1620" />
                <circle cx="77" cy="61" r="5" fill="#2a1620" />
                <circle cx="41.3" cy="59.2" r="1.7" fill="#ffffff" />
                <circle cx="75.3" cy="59.2" r="1.7" fill="#ffffff" />
              </motion.g>
            </motion.g>
          )}
        </AnimatePresence>

        {/* Mouth with smooth crossfade */}
        <AnimatePresence mode="wait">
          {mood === "celebrate" ? (
            <motion.path
              key="mouth-celebrate"
              initial={{ opacity: 0, scale: 0.85 }}
              animate={{ opacity: 1, scale: [1, 1.07, 1] }}
              exit={{ opacity: 0 }}
              transition={{
                opacity: { duration: 0.2 },
                scale: { duration: 0.95, repeat: Infinity, ease: "easeInOut" },
              }}
              style={{ originX: "60px", originY: "80px" }}
              d="M45 75 Q60 92 75 75 Z"
              fill="#c95d7b"
              stroke="#2a1620"
              strokeWidth="2.6"
              strokeLinejoin="round"
            />
          ) : isHappy ? (
            <motion.path
              key="mouth-happy"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.25 }}
              d="M47 75 Q60 88 73 75"
              fill="none"
              stroke="#2a1620"
              strokeWidth="3.4"
              strokeLinecap="round"
            />
          ) : isSad ? (
            <motion.path
              key="mouth-sad"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1, y: [0, 1, 0] }}
              exit={{ opacity: 0 }}
              transition={{
                opacity: { duration: 0.25 },
                y: { duration: 2.8, repeat: Infinity, ease: "easeInOut" },
              }}
              d="M49 84 Q60 74 71 84"
              fill="none"
              stroke="#2a1620"
              strokeWidth="3.2"
              strokeLinecap="round"
            />
          ) : (
            <motion.path
              key="mouth-idle"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.25 }}
              d="M51 77 Q60 84 69 77"
              fill="none"
              stroke="#2a1620"
              strokeWidth="3"
              strokeLinecap="round"
            />
          )}
        </AnimatePresence>
      </svg>

      {/* Continuously floating hearts when happy or celebrating */}
      <AnimatePresence>
        {isHappy && (
          <motion.span
            initial={{ opacity: 0, y: 6, scale: 0.6 }}
            animate={{
              opacity: [0.75, 1, 0.75],
              y: [-4, -13, -4],
              scale: [0.92, 1.12, 0.92],
              rotate: [-6, 6, -6],
            }}
            exit={{ opacity: 0, y: -18, scale: 0.6 }}
            transition={{
              duration: 2.1,
              repeat: Infinity,
              ease: "easeInOut",
            }}
            className="absolute -right-1 top-2 text-accent"
          >
            <Heart className="w-5 h-5 fill-accent" />
          </motion.span>
        )}
      </AnimatePresence>
    </motion.div>
  );
}

interface BirthdayLockScreenProps {
  children: ReactNode;
}

export function BirthdayLockScreen({ children }: BirthdayLockScreenProps) {
  const [unlocked, setUnlocked] = useState(false);
  const [digits, setDigits] = useState("");
  const [mood, setMood] = useState<CharacterMood>("idle");
  const [wrongAttempts, setWrongAttempts] = useState(0);
  const [shaking, setShaking] = useState(false);
  const [statusText, setStatusText] = useState(
    "Enter our special date to unlock"
  );

  const handleDigit = useCallback(
    (d: string) => {
      if (unlocked || shaking || digits.length >= PASSCODE.length) return;

      const idx = digits.length;
      const next = digits + d;
      setDigits(next);

      const isDigitRight = PASSCODE[idx] === d;
      if (isDigitRight) {
        setMood("happy");
        setStatusText(
          next.length === PASSCODE.length
            ? "You got it, Princess"
            : "That digit looks right"
        );
      } else {
        setMood("sad");
        setStatusText("Hmm, that digit doesn't feel right");
      }

      if (next.length === PASSCODE.length) {
        if (next === PASSCODE) {
          setMood("celebrate");
          setStatusText("Welcome inside, Vaishnavi");
          setTimeout(() => {
            setUnlocked(true);
          }, 750);
        } else {
          setShaking(true);
          setMood("sad");
          setWrongAttempts((prev) => prev + 1);
          setStatusText("Not quite — try again, Princess");
          setTimeout(() => {
            setDigits("");
            setShaking(false);
          }, 720);
        }
      }
    },
    [digits, shaking, unlocked]
  );

  const handleBackspace = useCallback(() => {
    if (unlocked || shaking || digits.length === 0) return;
    const next = digits.slice(0, -1);
    setDigits(next);
    if (next.length === 0) {
      setMood("idle");
      setStatusText("Enter our special date to unlock");
    } else {
      const lastIdx = next.length - 1;
      const lastRight = next[lastIdx] === PASSCODE[lastIdx];
      setMood(lastRight ? "happy" : "sad");
    }
  }, [digits, shaking, unlocked]);

  const handleClear = useCallback(() => {
    if (unlocked || shaking) return;
    setDigits("");
    setMood("idle");
    setStatusText("Enter our special date to unlock");
  }, [shaking, unlocked]);

  // Desktop keyboard support
  useEffect(() => {
    if (unlocked) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key >= "0" && e.key <= "9") {
        e.preventDefault();
        handleDigit(e.key);
      } else if (e.key === "Backspace") {
        e.preventDefault();
        handleBackspace();
      } else if (e.key === "Escape") {
        e.preventDefault();
        handleClear();
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [unlocked, handleDigit, handleBackspace, handleClear]);

  const slots = Array.from({ length: 8 }, (_, i) => digits[i] ?? "");

  return (
    <>
      {unlocked && children}

      <AnimatePresence>
        {!unlocked && (
          <motion.div
            key="birthday-lock-screen"
            initial={{ opacity: 1 }}
            exit={{
              opacity: 0,
              scale: 1.04,
              transition: { duration: 0.7, ease: EDITORIAL_EASE },
            }}
            className="fixed inset-0 z-[80] bg-bg-0 text-fg flex flex-col items-center justify-center px-5 py-8 overflow-y-auto"
          >
            <SculptedEclipseGlow intensity="hero" />

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.65, ease: EDITORIAL_EASE }}
              className="atelier-card relative z-10 w-full max-w-md rounded-3xl px-6 py-8 sm:px-9 sm:py-10 flex flex-col items-center text-center backdrop-blur-xl bg-[#180e15]/92"
            >
              {/* Interactive cute face that smiles on right digits & pouts on wrong digits */}
              <CuteMoodCharacter mood={mood} />

              <h1 className="mt-3 font-display font-bold text-2xl sm:text-3xl text-fg tracking-[-0.03em]">
                For <span className="font-hand text-accent">Princess</span> Only
              </h1>
              <p className="mt-1.5 text-xs sm:text-sm text-fg/65">
                {statusText}
              </p>

              {/* Date-formatted 8-digit PIN display (DD / MM / YYYY) */}
              <motion.div
                animate={shaking ? { x: [0, -10, 10, -7, 7, 0] } : { x: 0 }}
                transition={{ duration: 0.45 }}
                className="mt-6 flex items-center justify-center gap-1.5 sm:gap-2"
                aria-label="Passcode entry"
              >
                {slots.map((char, i) => {
                  const isFilled = char !== "";
                  const isCorrect = isFilled && char === PASSCODE[i];
                  const needsGap = i === 2 || i === 4;

                  return (
                    <div
                      key={i}
                      className={`flex items-center ${needsGap ? "ml-2 sm:ml-3" : ""}`}
                    >
                      <div
                        className={`w-8 h-11 sm:w-9 sm:h-12 rounded-xl border flex items-center justify-center text-base sm:text-lg font-bold tabular-nums transition-all duration-200 ${
                          isFilled
                            ? isCorrect
                              ? "bg-accent/18 border-accent text-fg shadow-[0_0_16px_rgba(245,169,188,0.3)]"
                              : "bg-[#3d1522] border-[#ff7b93] text-[#ffb0c0]"
                            : i === digits.length
                            ? "bg-bg-0/80 border-accent/65 text-fg/40"
                            : "bg-bg-0/55 border-white/12 text-fg/30"
                        }`}
                      >
                        {isFilled ? char : "•"}
                      </div>
                    </div>
                  );
                })}
              </motion.div>

              <div className="mt-2 flex items-center justify-center gap-12 text-[10px] tracking-[0.2em] uppercase text-fg/40">
                <span>DD</span>
                <span>MM</span>
                <span>YYYY</span>
              </div>

              {/* Cute tactile keypad */}
              <div className="mt-6 grid grid-cols-3 gap-2.5 w-full max-w-[260px]">
                {["1", "2", "3", "4", "5", "6", "7", "8", "9"].map((num) => (
                  <button
                    key={num}
                    type="button"
                    onClick={() => handleDigit(num)}
                    className="h-12 rounded-2xl bg-bg-0/75 border border-white/12 hover:border-accent/60 hover:bg-accent/12 text-lg font-semibold text-fg tabular-nums transition-colors cursor-pointer"
                  >
                    {num}
                  </button>
                ))}

                <button
                  type="button"
                  onClick={handleClear}
                  aria-label="Clear passcode"
                  className="h-12 rounded-2xl bg-bg-0/55 border border-white/10 hover:border-accent/50 text-fg/65 hover:text-fg flex items-center justify-center transition-colors cursor-pointer"
                >
                  <RotateCcw className="w-4 h-4" />
                </button>

                <button
                  type="button"
                  onClick={() => handleDigit("0")}
                  className="h-12 rounded-2xl bg-bg-0/75 border border-white/12 hover:border-accent/60 hover:bg-accent/12 text-lg font-semibold text-fg tabular-nums transition-colors cursor-pointer"
                >
                  0
                </button>

                <button
                  type="button"
                  onClick={handleBackspace}
                  aria-label="Delete last digit"
                  className="h-12 rounded-2xl bg-bg-0/55 border border-white/10 hover:border-accent/50 text-fg/65 hover:text-fg flex items-center justify-center transition-colors cursor-pointer"
                >
                  <Delete className="w-4 h-4" />
                </button>
              </div>

              {/* Sweet Hint with sad emoji revealed after 3 incorrect attempts */}
              <AnimatePresence>
                {wrongAttempts >= 3 && (
                  <motion.div
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0 }}
                    transition={{ duration: 0.4, ease: EDITORIAL_EASE }}
                    className="mt-6 w-full rounded-2xl bg-[#271320] border border-accent/45 px-4 py-3 text-center"
                  >
                    <p className="text-xs sm:text-sm text-fg/85">
                      😢 Aw, here is a little hint for you:
                    </p>
                    <p className="mt-1 font-hand font-bold text-lg text-accent">
                      The first time in Osho Garden
                    </p>
                  </motion.div>
                )}
              </AnimatePresence>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
