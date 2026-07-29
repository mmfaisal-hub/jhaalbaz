import * as React from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { HeroTextContainer, HeroImageContainer, HeroFloatingElement } from './hero-animations';
import nagaBurger from "../assets/naga-burger.png";

export function Hero() {
  return (
    <section className="relative min-h-[100svh] flex items-center justify-center overflow-hidden pt-28 pb-20 md:pt-32 md:pb-24 bg-[var(--color-charcoal-950)] text-white">
      
      {/* Background elements - Very dark subtle restaurant atmosphere */}
      <div className="absolute inset-0 z-0 pointer-events-none overflow-hidden bg-[var(--color-charcoal-950)]">
        <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-[var(--color-crimson)]/10 rounded-full blur-[120px] mix-blend-screen" />
        <div className="absolute bottom-1/4 right-1/4 w-64 h-64 bg-[var(--color-ember)]/10 rounded-full blur-[100px] mix-blend-screen" />
        <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1555396273-367ea4eb4db5?q=80&w=2574&auto=format&fit=crop')] bg-cover bg-center opacity-[0.06] mix-blend-overlay grayscale-[0.5]" />
        <div className="absolute inset-0 bg-gradient-to-t from-[var(--color-charcoal-950)] via-[var(--color-charcoal-950)]/90 to-[var(--color-charcoal-950)]/60" />
      </div>

      <div className="max-w-7xl mx-auto px-6 lg:px-8 relative z-10 grid lg:grid-cols-12 gap-16 md:gap-12 lg:gap-16 xl:gap-20 items-center w-full h-full">
        
        {/* Text Section - Stacked and bold */}
        <HeroTextContainer className="lg:col-span-7 flex flex-col justify-center text-center lg:text-left pt-4 md:pt-8 lg:pt-0 mb-6 lg:mb-0">
          <h1 className="text-4xl sm:text-[4rem] md:text-[4.5rem] lg:text-[4.5rem] xl:text-[5rem] font-bold font-heading leading-[1.1] mb-8 tracking-tight text-white drop-shadow-xl">
            <span className="block mb-2 lg:mb-4">ঝাল খেতে <span className="text-[var(--accent-color)] drop-shadow-[0_0_15px_rgba(217,37,37,0.3)]">সাহস</span> লাগে।</span>
            <span className="block mb-2 lg:mb-4">ঝালবাজ হতে</span>
            <span className="block">আরও <span className="text-[var(--color-ember)] relative inline-block whitespace-nowrap">
              বেশি
              <svg className="absolute -bottom-2 md:-bottom-3 left-0 w-full h-2 md:h-3 text-[var(--accent-color)]/80" viewBox="0 0 100 10" preserveAspectRatio="none">
                <path d="M0 5 Q 50 10 100 5" stroke="currentColor" strokeWidth="3" fill="none" />
              </svg>
            </span>।</span>
          </h1>
          
          <p className="text-lg md:text-xl lg:text-2xl text-gray-300 mt-4 mb-10 font-medium leading-relaxed max-w-xl mx-auto lg:mx-0">
            যাদের কাছে ঝাল শুধু স্বাদ না, একটা নেশা — তাদের জন্য ঝালবাজ।
          </p>
          
          <div className="flex flex-col sm:flex-row flex-wrap gap-4 md:gap-5 justify-center lg:justify-start w-full sm:w-auto">
            <Link
              href="#menu"
              className="bg-[var(--accent-color)] text-white px-8 md:px-10 py-4 md:py-5 rounded-full font-bold text-lg md:text-xl hover:bg-[var(--color-crimson)] transition-all hover:-translate-y-1 active:scale-95 shadow-[0_10px_30px_rgba(217,37,37,0.3)] border border-white/10 w-full sm:w-auto"
            >
              মেনু দেখুন
            </Link>
            <Link
              href="#challenge"
              className="bg-transparent border border-white/30 text-white px-8 md:px-10 py-4 md:py-5 rounded-full font-bold text-lg md:text-xl hover:border-white hover:bg-white/10 transition-all hover:-translate-y-1 active:scale-95 backdrop-blur-sm w-full sm:w-auto"
            >
              ঝাল চ্যালেঞ্জ নিন
            </Link>
          </div>
        </HeroTextContainer>

        {/* Image Section - Contained portrait */}
        <HeroImageContainer className="lg:col-span-5 relative w-full flex items-center justify-center">
          <div className="relative w-full aspect-[4/5] max-w-[440px] xl:max-w-[480px] group mx-auto">
            {/* Subtle premium glow */}
            <div className="absolute inset-0 bg-gradient-to-tr from-[var(--color-crimson)] to-transparent rounded-[2rem] transform rotate-2 scale-[1.02] opacity-20 group-hover:rotate-3 group-hover:opacity-30 transition-all duration-700 blur-lg" />
            <div className="absolute inset-0 bg-black/20 rounded-[2rem] transform -rotate-1 z-0 border border-white/10 shadow-2xl backdrop-blur-sm" />
            
            <div className="relative w-full h-full rounded-[2rem] overflow-hidden border border-white/5 shadow-2xl z-10 transform transition-transform duration-700 group-hover:scale-[1.01]">
              <Image 
                src={nagaBurger}
                alt="Signature Naga spicy beef burger"
                fill
                className="object-cover object-center"
                priority
                sizes="(max-width: 1024px) 100vw, 500px"
              />
              {/* Subtle inner shadow for depth */}
              <div className="absolute inset-0 rounded-[2rem] ring-1 ring-inset ring-white/10 pointer-events-none" />
              <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-transparent pointer-events-none" />
            </div>
          </div>
        </HeroImageContainer>
        
      </div>
    </section>
  );
}
