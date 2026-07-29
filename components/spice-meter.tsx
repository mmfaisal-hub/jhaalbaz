'use client';

import * as React from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Flame } from 'lucide-react';
import { spiceLevels } from '@/lib/data';

interface Particle {
  id: number;
  x: number;
  yStart: number;
  scale: number;
  duration: number;
  delay: number;
  drift: number;
}

const HEAT_CONFIG = {
  1: {
    flameScale: 0.7,
    glowRadius: '20%',
    glowOpacity: 0.15,
    rings: 1,
    emberCount: 2,
    pulseSpeed: 3,
    ambientGlow: 0.05,
    coreColor: '#f97316', // orange-500
    outerColor: '#c2410c', // orange-700
  },
  2: {
    flameScale: 0.85,
    glowRadius: '30%',
    glowOpacity: 0.3,
    rings: 2,
    emberCount: 4,
    pulseSpeed: 2.5,
    ambientGlow: 0.1,
    coreColor: '#ea580c', // orange-600
    outerColor: '#b91c1c', // red-700
  },
  3: {
    flameScale: 1.0,
    glowRadius: '45%',
    glowOpacity: 0.5,
    rings: 2,
    emberCount: 7,
    pulseSpeed: 2,
    ambientGlow: 0.2,
    coreColor: '#ef4444', // red-500
    outerColor: '#991b1b', // red-800
  },
  4: {
    flameScale: 1.25,
    glowRadius: '60%',
    glowOpacity: 0.7,
    rings: 3,
    emberCount: 12,
    pulseSpeed: 1.5,
    ambientGlow: 0.35,
    coreColor: '#f87171', // red-400 (hot core)
    outerColor: '#7f1d1d', // red-900
  },
  5: {
    flameScale: 1.6,
    glowRadius: '85%',
    glowOpacity: 1,
    rings: 4,
    emberCount: 25,
    pulseSpeed: 1.0,
    ambientGlow: 0.65,
    coreColor: '#fca5a5', // lighter red core (extreme heat)
    outerColor: '#dc2626', // red-600 outer
  }
} as const;

export function SpiceMeter() {
  const [activeLevel, setActiveLevel] = React.useState<1|2|3|4|5>(3);
  const [particles, setParticles] = React.useState<Particle[]>([]);
  const [isMounted, setIsMounted] = React.useState(false);
  
  const config = HEAT_CONFIG[activeLevel];

  React.useEffect(() => {
    const timer = setTimeout(() => {
      const newParticles = Array.from({ length: 25 }).map((_, i) => ({
        id: i,
        x: 20 + Math.random() * 60,
        yStart: 80 + Math.random() * 20,
        scale: 0.5 + Math.random() * 2,
        duration: 1 + Math.random() * 2.5,
        delay: Math.random() * 2,
        drift: (Math.random() - 0.5) * 40
      }));
      setParticles(newParticles);
      setIsMounted(true);
    }, 0);
    return () => clearTimeout(timer);
  }, []);

  return (
    <section id="spice-meter" className="py-16 md:py-24 lg:py-32 bg-[var(--bg-color)] transition-colors duration-700 relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-6 lg:px-8 relative z-10">
        <div className="grid lg:grid-cols-2 gap-16 lg:gap-24 items-center">
          
          {/* LEFT: SELECTOR */}
          <div>
            <motion.h2 
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="text-4xl md:text-5xl lg:text-6xl font-bold font-heading mb-6"
            >
              ঝালবাজ <span className="transition-colors duration-700 text-[var(--accent-color)]">স্পাইস মিটার</span>
            </motion.h2>
            
            <motion.p
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.1 }}
              className="text-lg md:text-xl text-[var(--text-muted)] mb-10"
            >
              আপনার সাহসের লেভেল অনুযায়ী বেছে নিন ঝালের তীব্রতা।
            </motion.p>
            
            <div className="space-y-4">
              {spiceLevels.map((spice, index) => {
                const isActive = activeLevel === spice.level;
                
                return (
                  <motion.div
                    key={spice.level}
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.5, delay: index * 0.1 }}
                    onClick={() => setActiveLevel(spice.level as 1|2|3|4|5)}
                    className={`cursor-pointer border-2 rounded-2xl p-4 sm:p-5 flex flex-col sm:flex-row items-start sm:items-center gap-2 sm:gap-4 transition-all duration-300 ${
                      isActive 
                        ? 'border-[var(--accent-color)] bg-[var(--accent-color)]/5 scale-[1.02]' 
                        : 'border-[var(--color-charcoal-800)]/10 dark:border-white/10 hover:border-[var(--accent-color)]/50'
                    }`}
                  >
                    <div className="flex gap-1">
                      {Array.from({ length: 5 }).map((_, i) => (
                        <Flame 
                          key={i} 
                          className={`w-6 h-6 transition-colors duration-300 ${
                            i < spice.level 
                              ? 'fill-[var(--accent-color)] text-[var(--accent-color)]' 
                              : 'text-[var(--border-color)]'
                          }`} 
                        />
                      ))}
                    </div>
                    <div>
                      <h4 className={`text-xl font-bold font-heading transition-colors duration-300 ${isActive ? 'text-[var(--accent-color)]' : ''}`}>
                        Level {spice.level}: {spice.name}
                      </h4>
                      <AnimatePresence>
                        {isActive && (
                          <motion.p 
                            initial={{ opacity: 0, height: 0 }}
                            animate={{ opacity: 1, height: 'auto' }}
                            exit={{ opacity: 0, height: 0 }}
                            className="text-[var(--text-color)]/70 text-sm mt-1 overflow-hidden"
                          >
                            {spice.description}
                          </motion.p>
                        )}
                      </AnimatePresence>
                    </div>
                  </motion.div>
                );
              })}
            </div>
          </div>

          {/* RIGHT: HEAT VISUALIZATION */}
          <motion.div 
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            className="relative h-[400px] md:h-[550px] flex items-center justify-center rounded-3xl overflow-hidden bg-[var(--color-charcoal-950)] shadow-2xl border border-white/10 group"
          >
            {/* 1. Deep Ambient Background */}
            <div 
              className="absolute inset-0 transition-colors duration-1000 ease-out z-0"
              style={{
                background: `radial-gradient(circle at center, ${config.outerColor} ${config.ambientGlow * 100}%, transparent 100%)`,
                opacity: 0.4
              }}
            />

            {/* 2. Core Radial Glow */}
            <div 
              className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 rounded-full blur-[40px] transition-all duration-1000 ease-out z-0 pointer-events-none"
              style={{
                width: config.glowRadius,
                height: config.glowRadius,
                backgroundColor: config.coreColor,
                opacity: config.glowOpacity
              }}
            />

            {/* 3. Heat Rings */}
            <div className="absolute inset-0 flex items-center justify-center pointer-events-none z-0">
              {Array.from({ length: 4 }).map((_, i) => (
                <motion.div
                  key={`ring-${i}`}
                  className="absolute rounded-full border border-white/20 transition-all duration-1000"
                  style={{
                    width: `${(i + 2) * 20}%`,
                    height: `${(i + 2) * 20}%`,
                    borderColor: config.coreColor,
                    opacity: i < config.rings ? 0.2 + (0.1 * i) : 0
                  }}
                  animate={{
                    scale: [1, 1.02, 1],
                  }}
                  transition={{
                    duration: config.pulseSpeed * (1 + i * 0.2),
                    repeat: Infinity,
                    ease: "easeInOut"
                  }}
                />
              ))}
            </div>

            {/* 4. Embers / Sparks */}
            <div className="absolute inset-0 pointer-events-none z-10 overflow-hidden">
              {isMounted && particles.slice(0, config.emberCount).map((p) => (
                <motion.div
                  key={p.id}
                  className="absolute w-1.5 h-1.5 rounded-full"
                  style={{
                    left: `${p.x}%`,
                    top: `${p.yStart}%`,
                    scale: p.scale,
                    backgroundColor: config.coreColor,
                    boxShadow: `0 0 8px 2px ${config.coreColor}`
                  }}
                  animate={{
                    y: [0, -300],
                    x: [0, p.drift],
                    opacity: [0, 0.8, 0],
                  }}
                  transition={{
                    duration: p.duration * (2 / config.pulseSpeed),
                    repeat: Infinity,
                    delay: p.delay,
                    ease: "easeOut"
                  }}
                />
              ))}
            </div>

            {/* 5. Central Flame Component */}
            <div className="relative z-20 flex flex-col items-center justify-center mt-[-40px]">
              <motion.div
                animate={{
                  scale: [config.flameScale, config.flameScale * 1.03, config.flameScale],
                  y: [0, -2, 0]
                }}
                transition={{
                  duration: config.pulseSpeed,
                  repeat: Infinity,
                  ease: "easeInOut"
                }}
                className="relative flex items-center justify-center"
              >
                {/* Outer Flame */}
                <Flame 
                  className="w-32 h-32 md:w-40 md:h-40 transition-colors duration-1000" 
                  style={{ 
                    color: config.outerColor,
                    filter: `drop-shadow(0 0 20px ${config.outerColor})`
                  }} 
                  fill="currentColor"
                />
                {/* Inner Bright Flame */}
                <div className="absolute inset-0 flex items-center justify-center mt-6">
                  <Flame 
                    className="w-16 h-16 md:w-20 md:h-20 transition-all duration-1000" 
                    style={{ 
                      color: config.coreColor,
                      opacity: config.flameScale > 0.8 ? 1 : 0.3
                    }} 
                    fill="currentColor"
                  />
                </div>
              </motion.div>
            </div>

            {/* 6. Label Card */}
            <div className="absolute bottom-10 left-1/2 -translate-x-1/2 z-30">
              <AnimatePresence mode="wait">
                <motion.div
                  key={`label-${activeLevel}`}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                  transition={{ duration: 0.3 }}
                  className={`flex flex-col items-center bg-[var(--color-charcoal-950)]/80 px-10 py-4 rounded-2xl border ${activeLevel === 5 ? 'border-[var(--accent-color)] shadow-[0_0_30px_rgba(217,37,37,0.5)]' : 'border-white/10 shadow-xl'} backdrop-blur-md transition-all duration-500`}
                >
                  <span className={`font-bold tracking-[0.2em] text-xs uppercase mb-1 ${activeLevel === 5 ? 'text-[var(--accent-color)] animate-pulse' : 'text-gray-400'}`}>
                    Level {activeLevel}
                  </span>
                  <h3 className={`text-2xl md:text-3xl font-bold font-heading ${activeLevel === 5 ? 'text-white drop-shadow-[0_0_10px_rgba(217,37,37,0.8)]' : 'text-white'}`}>
                    {spiceLevels[activeLevel - 1].name}
                  </h3>
                </motion.div>
              </AnimatePresence>
            </div>

          </motion.div>
        </div>
      </div>
    </section>
  );
}
