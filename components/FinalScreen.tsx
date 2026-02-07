"use client";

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

const PHOTO_ROTATIONS = [-6, 4, -4, 6, -3, 5];

interface FinalScreenProps {
  onReplay: () => void;
}

export default function FinalScreen({ onReplay }: FinalScreenProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay: 0.4 }}
      className="flex flex-col items-center gap-6 text-center sm:gap-8"
    >
      <div className="flex flex-col items-center gap-4">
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
          transition={{ delay: 0.6 }}
          className="min-h-[48px] min-w-[120px] rounded-2xl border border-rose-200/60 bg-rose-50 px-6 py-3 font-medium text-rose-800 transition-all active:scale-95 hover:bg-rose-100 hover:border-rose-300/80 sm:px-8"
          onClick={onReplay}
        >
          Replay
        </motion.button>
      </div>

      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.7 }}
        className="mt-4 grid w-full max-w-sm grid-cols-3 gap-3 sm:max-w-md sm:gap-4"
      >
        {PHOTOS.map((src, i) => (
          <motion.div
            key={src}
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.8 + i * 0.06, type: "spring", stiffness: 200 }}
            className="relative aspect-square overflow-hidden rounded-xl shadow-[0_8px_24px_rgba(0,0,0,0.1)] ring-2 ring-white/90 sm:rounded-2xl"
            style={{ rotate: PHOTO_ROTATIONS[i % PHOTO_ROTATIONS.length] }}
          >
            <Image
              src={src}
              alt={`Memory ${i + 1}`}
              fill
              sizes="(max-width: 640px) 33vw, 180px"
              className="object-cover"
            />
          </motion.div>
        ))}
      </motion.div>
    </motion.div>
  );
}
