'use client';

import * as React from 'react';
import { motion } from 'motion/react';

interface ScrollRevealProps extends React.ComponentProps<typeof motion.div> {
  children: React.ReactNode;
  delay?: number;
  direction?: 'up' | 'down' | 'left' | 'right' | 'none';
  amount?: number;
}

export function ScrollReveal({ 
  children, 
  delay = 0, 
  direction = 'up',
  amount = 30,
  className,
  ...props
}: ScrollRevealProps) {
  const getInitial = () => {
    switch (direction) {
      case 'up': return { opacity: 0, y: amount };
      case 'down': return { opacity: 0, y: -amount };
      case 'left': return { opacity: 0, x: amount };
      case 'right': return { opacity: 0, x: -amount };
      case 'none': return { opacity: 0 };
    }
  };

  return (
    <motion.div
      initial={getInitial()}
      whileInView={{ opacity: 1, x: 0, y: 0 }}
      viewport={{ once: true, margin: '-50px' }}
      transition={{ duration: 0.6, delay, ease: [0.22, 1, 0.36, 1] }}
      className={className}
      {...props}
    >
      {children}
    </motion.div>
  );
}
