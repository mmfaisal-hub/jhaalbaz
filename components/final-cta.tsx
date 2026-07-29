import * as React from 'react';
import Link from 'next/link';
import { ScrollReveal } from './scroll-reveal';

export function FinalCTA() {
  return (
    <section id="order" className="py-16 md:py-24 lg:py-32 bg-[var(--accent-color)] text-white relative overflow-hidden text-center">
      <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/cubes.png')] opacity-10 mix-blend-overlay pointer-events-none" />
      <div className="absolute inset-0 bg-gradient-to-t from-[var(--color-crimson)]/50 to-transparent pointer-events-none" />
      
      <div className="max-w-4xl mx-auto px-6 lg:px-8 relative z-10">
        <ScrollReveal>
          <h2 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold font-heading mb-6 tracking-tighter drop-shadow-2xl leading-[1.1]">
            ঝাল সামলাতে পারবেন তো?
          </h2>
          <p className="text-xl md:text-2xl mb-12 opacity-90 font-medium max-w-2xl mx-auto drop-shadow-md">
            আপনার পছন্দের ঝাল লেভেল বেছে নিন এবং স্বাদ নিন সেরা স্পাইসি খাবারের।
          </p>
          
          <div className="flex flex-col sm:flex-row flex-wrap justify-center gap-4 sm:gap-6">
            <button className="bg-white text-[var(--accent-color)] px-10 py-5 rounded-full font-bold text-xl hover:bg-gray-100 transition-all hover:scale-105 active:scale-95 shadow-2xl w-full sm:w-auto">
              এখনই অর্ডার করুন
            </button>
            <Link href="#menu" className="bg-transparent border border-white text-white px-10 py-5 rounded-full font-bold text-xl hover:bg-white/10 transition-all hover:scale-105 active:scale-95 shadow-lg w-full sm:w-auto">
              মেনু দেখুন
            </Link>
          </div>
        </ScrollReveal>
      </div>
    </section>
  );
}
