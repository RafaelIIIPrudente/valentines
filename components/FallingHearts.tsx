"use client";

import { useMemo } from "react";
import { randomRange } from "@/lib/random";

export default function FallingHearts() {
  const hearts = useMemo(() => {
    const count = randomRange(40, 70);
    return Array.from({ length: count }, (_, i) => ({
      id: i,
      x: Math.random() * 100,
      size: randomRange(1, 2),
      delay: Math.random() * 2,
      duration: randomRange(3, 5),
    }));
  }, []);

  return (
    <div
      className="pointer-events-none fixed inset-0 z-10 overflow-hidden"
      aria-hidden
    >
      {hearts.map((heart) => (
        <span
          key={heart.id}
          className="absolute animate-falling-heart text-red-500"
          style={{
            left: `${heart.x}%`,
            top: "-2rem",
            fontSize: `${heart.size}rem`,
            animationDelay: `${heart.delay}s`,
            animationDuration: `${heart.duration}s`,
          }}
        >
          ❤️
        </span>
      ))}
    </div>
  );
}
