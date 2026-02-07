"use client";

import { useState, useCallback, useEffect } from "react";
import { motion } from "framer-motion";
import { randomRange, clamp, randomChance, calculateSafeBounds } from "@/lib/random";

const BUTTON_SIZE = 80;
const PADDING = 24;
const MOVE_DISTANCE = 60;

function getViewportSize(): { width: number; height: number } {
  if (typeof window === "undefined") return { width: 400, height: 600 };
  // Use visualViewport for accurate mobile size (handles keyboard, browser chrome)
  const vv = window.visualViewport;
  if (vv) {
    return { width: vv.width, height: vv.height };
  }
  return {
    width: document.documentElement.clientWidth || window.innerWidth,
    height: document.documentElement.clientHeight || window.innerHeight,
  };
}

interface RunawayNoButtonProps {
  attempts: number;
  onEscape: () => void;
  scale: number;
}

export default function RunawayNoButton({
  attempts,
  onEscape,
  scale,
}: RunawayNoButtonProps) {
  const [position, setPosition] = useState({ x: 0, y: 0 });
  const [isShaking, setIsShaking] = useState(false);
  const [rotation, setRotation] = useState(0);
  const [viewport, setViewport] = useState({ width: 400, height: 600 });

  // Get viewport size and keep it updated (resize, orientation, mobile keyboard)
  useEffect(() => {
    const updateViewport = () => {
      const size = getViewportSize();
      setViewport(size);
      setPosition((prev) => {
        const bounds = calculateSafeBounds(
          size.width,
          size.height,
          BUTTON_SIZE,
          PADDING
        );
        // Random position near center on first run; on resize clamp existing position to new bounds
        const isInitial = prev.x === 0 && prev.y === 0;
        const centerX = (bounds.minX + bounds.maxX) / 2;
        const centerY = (bounds.minY + bounds.maxY) / 2;
        const offset = 60;
        return {
          x: isInitial
            ? clamp(
                centerX + randomRange(-offset, offset),
                bounds.minX,
                bounds.maxX
              )
            : clamp(prev.x, bounds.minX, bounds.maxX),
          y: isInitial
            ? clamp(
                centerY + randomRange(-offset, offset),
                bounds.minY,
                bounds.maxY
              )
            : clamp(prev.y, bounds.minY, bounds.maxY),
        };
      });
    };

    updateViewport();

    window.addEventListener("resize", updateViewport);
    window.visualViewport?.addEventListener("resize", updateViewport);
    window.visualViewport?.addEventListener("scroll", updateViewport);

    return () => {
      window.removeEventListener("resize", updateViewport);
      window.visualViewport?.removeEventListener("resize", updateViewport);
      window.visualViewport?.removeEventListener("scroll", updateViewport);
    };
  }, []);

  const moveButton = useCallback(() => {
    const bounds = calculateSafeBounds(
      viewport.width,
      viewport.height,
      BUTTON_SIZE,
      PADDING
    );

    // Small movement from current position - stays on screen
    const offsetX = randomRange(-MOVE_DISTANCE, MOVE_DISTANCE);
    const offsetY = randomRange(-MOVE_DISTANCE, MOVE_DISTANCE);
    const newX = clamp(position.x + offsetX, bounds.minX, bounds.maxX);
    const newY = clamp(position.y + offsetY, bounds.minY, bounds.maxY);

    setPosition({ x: newX, y: newY });
    setIsShaking(randomChance(0.35));
    setRotation(randomChance(0.25) ? randomRange(-15, 15) : 0);
    onEscape();
  }, [viewport.width, viewport.height, position.x, position.y, onEscape]);

  const handleMouseEnter = (e: React.MouseEvent) => {
    e.preventDefault();
    moveButton();
  };

  const handleTouchStart = (e: React.TouchEvent) => {
    e.preventDefault();
    moveButton();
  };

  const bounds = calculateSafeBounds(
    viewport.width,
    viewport.height,
    BUTTON_SIZE,
    PADDING
  );
  const safeX = clamp(position.x, bounds.minX, bounds.maxX);
  const safeY = clamp(position.y, bounds.minY, bounds.maxY);

  return (
    <motion.button
      className="fixed z-20 flex items-center justify-center rounded-2xl bg-gradient-to-br from-rose-400 to-rose-500 text-base font-semibold text-white shadow-[0_4px_20px_rgba(244,63,94,0.35)] transition-all hover:from-rose-500 hover:to-rose-600 hover:shadow-[0_6px_28px_rgba(244,63,94,0.4)] sm:text-lg"
      style={{
        position: "fixed",
        width: BUTTON_SIZE,
        height: BUTTON_SIZE,
        minWidth: "48px",
        minHeight: "48px",
        touchAction: "none",
      }}
      onMouseEnter={handleMouseEnter}
      onTouchStart={handleTouchStart}
      initial={false}
      animate={{
        left: safeX,
        top: safeY,
        scale: clamp(scale, 0.55, 1),
        rotate: rotation,
      }}
      transition={{
        type: "spring",
        stiffness: 400,
        damping: 22,
        mass: 0.8,
      }}
      whileHover={{ scale: clamp(scale, 0.55, 1) * 1.05 }}
      whileTap={{ scale: clamp(scale, 0.55, 1) * 0.95 }}
    >
      <span className={isShaking ? "animate-shake" : ""}>No</span>
    </motion.button>
  );
}
