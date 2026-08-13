'use client';

import React from 'react';
import { motion, useScroll, useSpring } from 'framer-motion';

export const ScrollProgress: React.FC = () => {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 100,
    damping: 30,
    restDelta: 0.001,
  });

  return (
    <motion.div
      aria-hidden="true"
      className="fixed top-0 left-0 right-0 h-[3px] bg-gradient-to-r from-heritage-crimson via-heritage-gold to-heritage-crimson z-[100] origin-left shadow-[0_0_10px_rgba(153,27,27,0.5)]"
      style={{ scaleX }}
    />
  );
};
