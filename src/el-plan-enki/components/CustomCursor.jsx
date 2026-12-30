import React, { useEffect, useState } from "react";
import { motion, useSpring } from "motion/react";

export function CustomCursor({ cursorState = "default" }) {
  const [visible, setVisible] = useState(false);
  const [isTouchDevice] = useState(() => {
    if (typeof window === "undefined") return false;
    return window.matchMedia("(pointer: coarse)").matches || "ontouchstart" in window;
  });

  // Smooth springs for cursor position
  const cursorX = useSpring(0, { damping: 25, stiffness: 350 });
  const cursorY = useSpring(0, { damping: 25, stiffness: 350 });
  const ringX = useSpring(0, { damping: 18, stiffness: 180 });
  const ringY = useSpring(0, { damping: 18, stiffness: 180 });

  useEffect(() => {
    if (isTouchDevice) return;

    const handleMouseMove = (e) => {
      cursorX.set(e.clientX);
      cursorY.set(e.clientY);
      ringX.set(e.clientX);
      ringY.set(e.clientY);
      if (!visible) setVisible(true);
    };

    const handleMouseLeave = () => setVisible(false);
    const handleMouseEnter = () => setVisible(true);

    window.addEventListener("mousemove", handleMouseMove);
    document.addEventListener("mouseleave", handleMouseLeave);
    document.addEventListener("mouseenter", handleMouseEnter);

    return () => {
      window.removeEventListener("mousemove", handleMouseMove);
      document.removeEventListener("mouseleave", handleMouseLeave);
      document.removeEventListener("mouseenter", handleMouseEnter);
    };
  }, [cursorX, cursorY, ringX, ringY, visible, isTouchDevice]);

  if (isTouchDevice || !visible) return null;

  const getLabel = () => {
    switch (cursorState) {
      case "inspect":
        return "INSPECT FILE";
      case "enter":
        return "ACCESS";
      case "evidence":
        return "EXAMINE";
      case "close":
        return "DISMISS";
      case "audio":
        return "AUDIO";
      default:
        return null;
    }
  };

  const label = getLabel();
  const isEnlarged = Boolean(label);

  return (
    <div className="fixed inset-0 pointer-events-none z-[9999] overflow-hidden">
      {/* Central Crosshair Dot */}
      <motion.div
        className="fixed top-0 left-0 w-2 h-2 -ml-1 -mt-1 rounded-full bg-[#A71920] shadow-[0_0_8px_#ff3b45]"
        style={{ x: cursorX, y: cursorY }}
      />

      {/* Reticle Ring with dynamic text badge */}
      <motion.div
        className={`fixed top-0 left-0 flex items-center justify-center transition-all duration-200 ${
          isEnlarged
            ? "w-28 h-28 -ml-14 -mt-14 border border-[#A71920]/80 bg-[#101010]/90 backdrop-blur-sm rounded-full shadow-[0_0_20px_rgba(167,25,32,0.4)]"
            : "w-8 h-8 -ml-4 -mt-4 border border-[#A71920]/50 rounded-full"
        }`}
        style={{ x: ringX, y: ringY }}
      >
        {isEnlarged && (
          <div className="flex flex-col items-center justify-center text-center px-1">
            <span className="text-[9px] font-mono font-bold tracking-widest text-[#A71920] uppercase">
              {label}
            </span>
            <div className="w-4 h-[1px] bg-[#A71920]/60 my-0.5" />
            <span className="text-[7px] font-mono text-zinc-400">
              ENKI // 001
            </span>
          </div>
        )}
      </motion.div>
    </div>
  );
}
