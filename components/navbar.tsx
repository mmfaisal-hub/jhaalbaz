'use client';

import * as React from 'react';
import Link from 'next/link';
import { motion, useScroll, useMotionValueEvent } from 'motion/react';
import { Flame, Menu, X } from 'lucide-react';
import { ThemeToggle } from './theme-toggle';

const navLinks = [
  { name: 'মেনু', href: '#menu' },
  { name: 'স্পাইস লেভেল', href: '#spice-meter' },
  { name: 'চ্যালেঞ্জ', href: '#challenge' },
  { name: 'গ্যালারি', href: '#gallery' },
  { name: 'যোগাযোগ', href: '#location' },
];

export function Navbar() {
  const [isScrolled, setIsScrolled] = React.useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = React.useState(false);
  const { scrollY } = useScroll();

  useMotionValueEvent(scrollY, 'change', (latest) => {
    setIsScrolled(latest > 50);
  });

  return (
    <motion.nav
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
        isScrolled
          ? 'bg-[var(--color-charcoal-950)]/80 backdrop-blur-lg shadow-[0_4px_30px_rgba(0,0,0,0.1)] py-4 border-b border-white/5'
          : 'bg-gradient-to-b from-black/80 via-black/40 to-transparent py-6'
      }`}
    >
      <div className="max-w-7xl mx-auto px-6 lg:px-8 flex items-center justify-between">
        <Link href="/" className="flex items-center gap-2 group">
          <Flame className="w-8 h-8 text-[var(--accent-color)] group-hover:scale-110 transition-transform" />
          <span className={`text-2xl font-bold font-heading tracking-tight ${isScrolled ? 'text-white' : 'text-white'}`}>
            ঝাল<span className="text-[var(--accent-color)]">বাজ</span>
          </span>
        </Link>

        {/* Desktop Nav */}
        <div className="hidden md:flex items-center gap-8">
          <ul className="flex items-center gap-6">
            {navLinks.map((link) => (
              <li key={link.name}>
                <Link
                  href={link.href}
                  className={`text-sm font-bold tracking-wide hover:text-[var(--accent-color)] transition-colors relative group text-white`}
                >
                  {link.name}
                  <span className="absolute -bottom-1.5 left-0 w-0 h-[2px] bg-[var(--accent-color)] transition-all duration-300 group-hover:w-full" />
                </Link>
              </li>
            ))}
          </ul>
          <div className="flex items-center gap-4">
            <ThemeToggle />
            <Link
              href="#order"
              className="bg-[var(--accent-color)] text-white px-6 py-2.5 rounded-full font-bold hover:bg-[var(--color-crimson)] transition-colors hover:scale-105 active:scale-95 shadow-lg shadow-[var(--accent-color)]/20"
            >
              অর্ডার করুন
            </Link>
          </div>
        </div>

        {/* Mobile Nav Toggle */}
        <div className="flex items-center gap-4 md:hidden">
          <ThemeToggle />
          <button
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            className="text-white hover:text-[var(--accent-color)] transition-colors"
            aria-label="Toggle menu"
          >
            {isMobileMenuOpen ? <X className="w-7 h-7" /> : <Menu className="w-7 h-7" />}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      {isMobileMenuOpen && (
        <motion.div
          initial={{ opacity: 0, height: 0 }}
          animate={{ opacity: 1, height: 'auto' }}
          exit={{ opacity: 0, height: 0 }}
          className="md:hidden bg-[var(--color-charcoal-950)] border-t border-white/10 shadow-2xl"
        >
          <ul className="flex flex-col px-6 py-6 gap-5">
            {navLinks.map((link) => (
              <li key={link.name}>
                <Link
                  href={link.href}
                  onClick={() => setIsMobileMenuOpen(false)}
                  className="block text-lg font-bold hover:text-[var(--accent-color)] transition-colors text-white"
                >
                  {link.name}
                </Link>
              </li>
            ))}
            <li className="pt-2">
              <Link
                href="#order"
                onClick={() => setIsMobileMenuOpen(false)}
                className="block text-center w-full bg-[var(--accent-color)] text-white px-6 py-4 rounded-full font-bold hover:bg-[var(--color-crimson)] transition-colors shadow-lg"
              >
                অর্ডার করুন
              </Link>
            </li>
          </ul>
        </motion.div>
      )}
    </motion.nav>
  );
}
