"use client";

import { useEffect, useState } from "react";
import { motion, useMotionValue, useSpring } from "framer-motion";

export default function CustomCursor() {
  const [mounted, setMounted] = useState(false);
  const [hidden, setHidden] = useState(true);
  const [hovered, setHovered] = useState(false);

  const cursorX = useMotionValue(-100);
  const cursorY = useMotionValue(-100);

  const springConfig = { damping: 25, stiffness: 200, mass: 0.6 };
  const cursorXSpring = useSpring(cursorX, springConfig);
  const cursorYSpring = useSpring(cursorY, springConfig);

  useEffect(() => {
    setMounted(true);

    const moveCursor = (e: MouseEvent) => {
      cursorX.set(e.clientX - 16);
      cursorY.set(e.clientY - 16);
      if (hidden) setHidden(false);
    };

    const handleMouseLeave = () => setHidden(true);
    const handleMouseEnter = () => setHidden(false);

    window.addEventListener("mousemove", moveCursor);
    document.addEventListener("mouseleave", handleMouseLeave);
    document.addEventListener("mouseenter", handleMouseEnter);

    const handleMouseOver = (e: MouseEvent) => {
      const target = e.target as HTMLElement;
      if (!target) return;
      const isInteractive = 
        target.tagName === "BUTTON" || 
        target.tagName === "A" || 
        target.closest("button") || 
        target.closest("a") ||
        target.classList.contains("interactive");
      
      setHovered(!!isInteractive);
    };

    window.addEventListener("mouseover", handleMouseOver);

    return () => {
      window.removeEventListener("mousemove", moveCursor);
      document.removeEventListener("mouseleave", handleMouseLeave);
      document.removeEventListener("mouseenter", handleMouseEnter);
      window.removeEventListener("mouseover", handleMouseOver);
    };
  }, [cursorX, cursorY, hidden]);

  if (!mounted) return null;

  return (
    <>
      {/* Cursor Glow Ring */}
      <motion.div
        className="pointer-events-none fixed left-0 top-0 z-[999] hidden h-8 w-8 rounded-full border border-purple-500/40 bg-purple-500/5 mix-blend-screen md:block"
        style={{
          x: cursorXSpring,
          y: cursorYSpring,
        }}
        animate={{
          scale: hovered ? 1.8 : 1,
          backgroundColor: hovered ? "rgba(6, 182, 212, 0.15)" : "rgba(168, 85, 247, 0.05)",
          borderColor: hovered ? "rgba(6, 182, 212, 0.6)" : "rgba(168, 85, 247, 0.4)",
          boxShadow: hovered ? "0 0 15px rgba(6, 182, 212, 0.4)" : "0 0 0px rgba(0,0,0,0)",
        }}
        transition={{ type: "tween", ease: "backOut", duration: 0.2 }}
      />
      {/* Center dot */}
      <motion.div
        className="pointer-events-none fixed left-0 top-0 z-[999] hidden h-2 w-2 rounded-full bg-cyan-400 md:block"
        style={{
          x: cursorX,
          y: cursorY,
          transform: "translate(12px, 12px)", // Center aligned with the 32x32 glow ring (16px - 4px = 12px)
        }}
        animate={{
          scale: hovered ? 0.6 : 1,
          backgroundColor: hovered ? "#a855f7" : "#06b6d4",
        }}
      />
    </>
  );
}
