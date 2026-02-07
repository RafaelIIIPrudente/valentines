"use client";

import { motion } from "framer-motion";

interface YesRevealProps {
  onAccept: () => void;
}

export default function YesReveal({ onAccept }: YesRevealProps) {
  return (
    <motion.button
      initial={{ opacity: 0, scale: 0.5 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{
        type: "spring",
        stiffness: 200,
        damping: 20,
        delay: 1,
      }}
      className="glow-pink min-h-[48px] min-w-[120px] rounded-2xl bg-gradient-to-br from-pink-400 via-rose-500 to-fuchsia-500 px-8 py-4 text-xl font-semibold text-white shadow-xl ring-2 ring-white/40 transition-all duration-300 active:scale-[0.98] hover:scale-105 hover:from-pink-500 hover:via-rose-600 hover:to-fuchsia-600 hover:ring-white/60 focus:outline-none focus:ring-4 focus:ring-rose-300/50 sm:px-14 sm:py-5 sm:text-2xl"
      onClick={onAccept}
    >
      Yes!
    </motion.button>
  );
}
