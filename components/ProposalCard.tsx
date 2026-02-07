"use client";

import { useState, useCallback } from "react";
import { motion, AnimatePresence } from "framer-motion";
import confetti from "canvas-confetti";
import RunawayNoButton from "./RunawayNoButton";
import FallingHearts from "./FallingHearts";
import YesReveal from "./YesReveal";
import FinalScreen from "@/components/FinalScreen";

type Phase = "tease" | "reveal" | "final";

export default function ProposalCard() {
  const [phase, setPhase] = useState<Phase>("tease");
  const [attempts, setAttempts] = useState(0);
  const [buttonScale, setButtonScale] = useState(1);

  const handleEscape = useCallback(() => {
    setAttempts((prev) => {
      const next = prev + 1;
      if (next >= 10) {
        setPhase("reveal");
      } else {
        setButtonScale((s) => Math.max(0.55, s - 0.06));
      }
      return next;
    });
  }, []);

  const handleAccept = useCallback(() => {
    confetti({
      particleCount: 100,
      spread: 70,
      origin: { y: 0.6 },
    });
    setPhase("final");
  }, []);

  const handleReplay = useCallback(() => {
    setPhase("tease");
    setAttempts(0);
    setButtonScale(1);
  }, []);

  return (
    <motion.div
      initial={{ opacity: 0, y: 24 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6, ease: [0.25, 0.46, 0.45, 0.94] }}
      className="relative z-10 w-full max-w-md rounded-2xl border border-white/60 bg-white/70 p-5 shadow-[0_8px_32px_rgba(244,114,182,0.15)] backdrop-blur-xl sm:rounded-[2rem] sm:p-8 md:p-10 lg:p-12"
    >
      <AnimatePresence mode="wait">
        {phase === "tease" && (
          <motion.div
            key="tease"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="flex flex-col items-center gap-4 sm:gap-6"
          >
            <h1 className="text-center font-display text-2xl font-normal leading-tight tracking-wide text-rose-900 sm:text-4xl sm:leading-normal md:text-5xl">
              Chlaidee Jireh, will you be my Valentine?
            </h1>
            <p className="text-center text-base font-medium tracking-wide text-rose-700/80 sm:text-lg">
              Try clicking the No button...
            </p>
            {attempts > 0 && (
              <p className="text-sm font-medium text-rose-600/70">Attempts: {attempts}/10</p>
            )}
            <motion.div
              className="relative h-20 w-full"
              aria-hidden
              exit={{ scale: 0, opacity: 0, transition: { duration: 0.3 } }}
            >
              <RunawayNoButton
                attempts={attempts}
                onEscape={handleEscape}
                scale={buttonScale}
              />
            </motion.div>
          </motion.div>
        )}

        {phase === "reveal" && (
          <motion.div
            key="reveal"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="flex flex-col items-center gap-4 sm:gap-6"
          >
            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.3 }}
              className="text-center font-display text-xl text-rose-800 sm:text-2xl"
            >
              Hmm… looks like you can&apos;t say no 😊
            </motion.p>
            <FallingHearts />
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 1 }}
              className="flex flex-col items-center gap-4"
            >
              <YesReveal onAccept={handleAccept} />
            </motion.div>
          </motion.div>
        )}

        {phase === "final" && (
          <motion.div
            key="final"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
          >
            <FinalScreen onReplay={handleReplay} />
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  );
}
