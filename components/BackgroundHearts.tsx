"use client";

import { useState, useEffect } from "react";

interface Heart {
  id: number;
  x: number;
  y: number;
  delay: number;
  duration: number;
}

export default function BackgroundHearts() {
  const [hearts, setHearts] = useState<Heart[]>([]);

  useEffect(() => {
    const id = requestAnimationFrame(() => {
      const count = Math.floor(Math.random() * 20) + 35;
      setHearts(
        Array.from({ length: count }, (_, i) => ({
          id: i,
          x: Math.random() * 100,
          y: Math.random() * 100,
          delay: Math.random() * 5,
          duration: 8 + Math.random() * 4,
        }))
      );
    });
    return () => cancelAnimationFrame(id);
  }, []);

  if (hearts.length === 0) {
    return (
      <div
        className="pointer-events-none fixed inset-0 overflow-hidden"
        aria-hidden
      />
    );
  }

  return (
    <div
      className="pointer-events-none fixed inset-0 overflow-hidden"
      aria-hidden
    >
      {hearts.map((heart) => (
        <span
          key={heart.id}
          className="absolute animate-floating-heart text-rose-300 opacity-25"
          style={{
            left: `${heart.x}%`,
            top: `${heart.y}%`,
            fontSize: "1.5rem",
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
