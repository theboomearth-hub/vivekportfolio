"use client";

import { motion, useScroll, useSpring } from "framer-motion";

export default function ScrollProgress() {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 100,
    damping: 30,
    restDelta: 0.001,
  });

  return (
    <motion.div
      className="print-hide fixed top-0 right-[var(--ag-w)] left-[var(--sb-w)] z-60 h-0.5 origin-left bg-accent"
      style={{ scaleX }}
    />
  );
}
