'use client';

import * as React from 'react';
import { motion } from 'motion/react';

export function HeroTextContainer({ children, className }: { children: React.ReactNode; className?: string }) {
  return (
    <motion.div
      initial={{ opacity: 0, x: -50 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ duration: 0.8, ease: 'easeOut', staggerChildren: 0.2 }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

export function HeroImageContainer({ children, className }: { children: React.ReactNode; className?: string }) {
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.8, rotate: -2 }}
      animate={{ opacity: 1, scale: 1, rotate: 0 }}
      transition={{ duration: 1, ease: 'easeOut', delay: 0.3 }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

export function HeroFloatingElement({ children, className, delay, duration }: { children: React.ReactNode; className?: string; delay: number; duration: number }) {
  return (
    <motion.div
      animate={{ y: [0, -15, 0], rotate: [0, 5, 0] }}
      transition={{ repeat: Infinity, duration, ease: "easeInOut", delay }}
      className={className}
    >
      {children}
    </motion.div>
  );
}
