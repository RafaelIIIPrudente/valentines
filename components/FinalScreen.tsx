"use client";

import { useState, useEffect } from "react";
import { createPortal } from "react-dom";
import Image from "next/image";
import { motion } from "framer-motion";

const PHOTOS = [
  "/images/1.jpg",
  "/images/2.jpg",
  "/images/3.jpg",
  "/images/4.jpg",
  "/images/5.jpg",
  "/images/6.jpg",
];

const SCATTER_POSITIONS = [
  { left: "2%", top: "5%", size: 220, rotate: -12 },
  { right: "2%", top: "8%", size: 200, rotate: 10 },
  { left: "1%", bottom: "25%", size: 215, rotate: -8 },
  { right: "1%", bottom: "30%", size: 185, rotate: 6 },
  { left: "8%", top: "55%", size: 210, rotate: 5 },
  { right: "5%", top: "60%", size: 225, rotate: -10 },
];

interface FinalScreenProps {
  onReplay: () => void;
}

export default function FinalScreen({ onReplay }: FinalScreenProps) {
  const [mounted, setMounted] = useState(false);
  useEffect(() => {
    const id = requestAnimationFrame(() => {
      setMounted(true);
    });
    return () => cancelAnimationFrame(id);
  }, []);
  const photosElement = (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ delay: 0.2 }}
      className="fixed inset-0 pointer-events-none"
      style={{ zIndex: 5 }}
      aria-hidden
    >
        {PHOTOS.map((src, i) => {
          const pos = SCATTER_POSITIONS[i % SCATTER_POSITIONS.length];
          const { size = 75, rotate = 0, ...position } = pos;
          return (
            <motion.div
              key={src}
              initial={{ opacity: 0, scale: 0.5, rotate: rotate - 20 }}
              animate={{ opacity: 1, scale: 1, rotate }}
              transition={{
                delay: 0.3 + i * 0.08,
                duration: 0.5,
                type: "spring",
                stiffness: 200,
              }}
              className="absolute overflow-hidden rounded-xl shadow-[0_8px_30px_rgba(0,0,0,0.12)] ring-2 ring-white/90 sm:rounded-2xl"
              style={{
                width: `clamp(72px, 24vw, ${size}px)`,
                height: `clamp(72px, 24vw, ${size}px)`,
                minWidth: 72,
                minHeight: 72,
                ...position,
              }}
            >
              <Image
                src={src}
                alt={`Memory ${i + 1}`}
                fill
                sizes="240px"
                className="object-cover"
              />
            </motion.div>
          );
        })}
    </motion.div>
  );

  return (
    <>
      {mounted && createPortal(photosElement, document.body)}

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, delay: 0.4 }}
        className="relative flex flex-col items-center gap-4 text-center sm:gap-6"
        style={{ zIndex: 10 }}
      >
        <h2 className="font-display text-2xl font-normal leading-tight text-rose-900 drop-shadow-sm sm:text-4xl sm:leading-normal md:text-5xl">
          Yay, Chlaidee Jireh! Happy Valentine&apos;s Day ❤️
        </h2>
        <p className="text-base font-medium text-rose-700 sm:text-xl">See you on Feb 14 🥰</p>
        <p className="text-sm text-rose-600/80">
          Screenshot this moment to remember!
        </p>
        <motion.button
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.7 }}
          className="min-h-[48px] min-w-[120px] rounded-2xl border border-rose-200/60 bg-rose-50 px-6 py-3 font-medium text-rose-800 transition-all active:scale-95 hover:bg-rose-100 hover:border-rose-300/80 sm:px-8"
          onClick={onReplay}
        >
          Replay
        </motion.button>
      </motion.div>
    </>
  );
}
