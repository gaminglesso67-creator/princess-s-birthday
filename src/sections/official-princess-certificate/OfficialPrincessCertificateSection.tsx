"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { Award, CheckCircle2 } from "lucide-react";
import { CurtainReveal, FoilTiltSurface } from "@/components/MotionPrimitives";

export function OfficialPrincessCertificateSection() {
  const [stamped, setStamped] = useState(false);

  return (
    <section
      id="princess-certificate"
      className="relative w-full py-28 md:py-36 px-6 md:px-12 bg-bg-1 border-b border-white/10"
    >
      <div className="max-w-4xl mx-auto">
        <CurtainReveal className="text-center max-w-xl mx-auto mb-14">
          <h2 className="font-display font-medium text-4xl sm:text-5xl md:text-6xl text-fg leading-[1.06] tracking-[-0.04em]">
            Official <span className="heading-baby-pink">Princess Certificate</span>
          </h2>
        </CurtainReveal>

        <FoilTiltSurface>
          <div className="atelier-card relative rounded-2xl p-4 sm:p-6">
            <div className="border border-accent/40 rounded-xl p-6 sm:p-12 md:p-14 relative">
              <div className="border border-white/10 rounded-lg p-6 sm:p-10 text-center">
                <div className="inline-flex items-center justify-center w-12 h-12 rounded-full bg-accent/12 border border-accent/35 text-accent mb-5">
                  <Award className="w-6 h-6" />
                </div>

                <h3 className="font-display text-3xl sm:text-5xl text-fg font-medium tracking-[-0.03em]">
                  Certificate of Royalty
                </h3>

                <p className="mt-5 text-xs uppercase tracking-[0.24em] text-fg/50">
                  This formally certifies that
                </p>

                <p className="mt-3 font-serif italic text-5xl sm:text-6xl text-accent">
                  Vaishnavi
                </p>

                <p className="mt-6 max-w-xl mx-auto text-[15px] sm:text-base leading-relaxed text-fg/70 font-light">
                  is hereby recognized on her 19th birthday as an Official Princess — entitled to infinite warmth, dramatic dessert privileges, spontaneous smiles, and unconditional celebration on 29 December and every single day of the year.
                </p>

                <div className="mt-10 pt-8 border-t border-white/10 grid grid-cols-1 sm:grid-cols-3 gap-6 items-center">
                  <div>
                    <p className="font-hand text-2xl text-fg">29 December</p>
                    <p className="text-[10px] tracking-[0.22em] uppercase text-fg/45 mt-1">
                      Date of Coronation
                    </p>
                  </div>

                  <div className="relative flex flex-col items-center justify-center">
                    {stamped && (
                      <motion.span
                        initial={{ scale: 0.7, opacity: 0.85 }}
                        animate={{ scale: 1.75, opacity: 0 }}
                        transition={{ duration: 0.75, ease: [0.16, 1, 0.3, 1] }}
                        className="pointer-events-none absolute w-20 h-20 rounded-full border-2 border-accent"
                      />
                    )}
                    <button
                      type="button"
                      onClick={() => setStamped(true)}
                      className={`relative z-10 w-20 h-20 rounded-full flex flex-col items-center justify-center border-2 transition-all cursor-pointer ${
                        stamped
                          ? "bg-accent text-bg-0 border-accent shadow-[0_0_32px_rgba(240,166,184,0.55)]"
                          : "bg-surface text-accent border-accent/55 hover:bg-accent/15"
                      }`}
                    >
                      {stamped ? (
                        <>
                          <CheckCircle2 className="w-5 h-5" />
                          <span className="text-[8px] tracking-[0.16em] uppercase font-bold mt-1">
                            Claimed
                          </span>
                        </>
                      ) : (
                        <>
                          <span className="font-serif italic text-xl">V</span>
                          <span className="text-[8px] tracking-[0.14em] uppercase">
                            Stamp
                          </span>
                        </>
                      )}
                    </button>
                  </div>

                  <div>
                    <p className="font-hand text-2xl text-fg">Lifetime Validity</p>
                    <p className="text-[10px] tracking-[0.22em] uppercase text-fg/45 mt-1">
                      Non-Expiring Status
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </FoilTiltSurface>
      </div>
    </section>
  );
}
