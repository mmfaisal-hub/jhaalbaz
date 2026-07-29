import * as React from 'react';
import Image from 'next/image';
import { hallOfFlameData } from '@/lib/data';
import { Flame, Timer } from 'lucide-react';
import { ScrollReveal } from './scroll-reveal';

export function HallOfFlame() {
  return (
    <section className="py-24 md:py-32 bg-black text-white relative overflow-hidden">
      {/* Texture background */}
      <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/black-scales.png')] opacity-20 pointer-events-none" />
      <div className="absolute inset-0 bg-gradient-to-b from-black via-black/80 to-[var(--color-charcoal-950)] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 lg:px-8 relative z-10">
        <ScrollReveal className="text-center mb-16 md:mb-24">
          <h2 className="text-5xl md:text-7xl font-bold font-heading mb-6 tracking-tighter uppercase drop-shadow-[0_0_15px_rgba(217,37,37,0.5)]">
            Hall of <span className="text-[var(--accent-color)]">Flame</span>
          </h2>
          <p className="text-lg md:text-xl text-gray-400 max-w-2xl mx-auto font-medium">
            লেভেল ৫ চ্যালেঞ্জ জয় করে যারা নিজেদের নাম লিখিয়েছেন ইতিহাসের পাতায়।
          </p>
        </ScrollReveal>

        {hallOfFlameData.length > 0 ? (
          <div className="grid md:grid-cols-3 gap-8 lg:gap-12">
            {hallOfFlameData.map((winner, index) => (
            <ScrollReveal
              key={winner.id}
              delay={index * 0.1}
              className="bg-[var(--color-charcoal-900)] border-2 border-white/5 rounded-3xl p-8 relative overflow-hidden group shadow-2xl transition-all duration-500 hover:border-[var(--accent-color)] hover:shadow-[0_0_30px_rgba(217,37,37,0.2)] hover:-translate-y-2"
            >
              <div className="absolute top-0 right-0 w-32 h-32 bg-[var(--accent-color)]/20 rounded-bl-full -z-0 transition-transform group-hover:scale-[2] duration-700 ease-out" />
              <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-transparent opacity-50 z-0" />
              
              <div className="relative z-10 flex flex-col items-center text-center">
                <div className="w-32 h-32 rounded-full overflow-hidden mb-6 border-4 border-[var(--color-charcoal-950)] ring-4 ring-[var(--accent-color)] relative shadow-[0_0_20px_rgba(217,37,37,0.4)] group-hover:shadow-[0_0_40px_rgba(217,37,37,0.8)] transition-all duration-500 group-hover:ring-[var(--color-ember)]">
                  <Image referrerPolicy="no-referrer"
                    src={winner.image}
                    alt={winner.name}
                    fill
                    className="object-cover transition-transform duration-700 group-hover:scale-110"
                    sizes="128px"
                  />
                  <div className="absolute inset-0 bg-red-500/20 mix-blend-color-burn opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                </div>
                
                <h3 className="text-3xl font-bold font-heading mb-1 text-white group-hover:text-[var(--accent-color)] transition-colors duration-300">{winner.name}</h3>
                <div className="flex items-center gap-2 mb-6">
                  <span className="text-[var(--color-ember)] font-bold text-xs uppercase tracking-widest bg-[var(--color-ember)]/10 px-3 py-1 rounded-full border border-[var(--color-ember)]/20">{winner.challenge}</span>
                </div>
                
                <div className="flex items-center justify-between w-full border-t border-white/10 pt-5 mt-auto">
                  <div className="flex flex-col items-start gap-1">
                    <span className="text-xs text-gray-400 uppercase tracking-wider">Level</span>
                    <div className="flex items-center gap-1.5">
                      <Flame className="w-5 h-5 text-[var(--accent-color)]" />
                      <span className="font-bold text-lg text-white">{winner.spiceLevel}</span>
                    </div>
                  </div>
                  <div className="w-px h-8 bg-white/10" />
                  <div className="flex flex-col items-end gap-1">
                    <span className="text-xs text-gray-400 uppercase tracking-wider">Time</span>
                    <div className="flex items-center gap-1.5">
                      <Timer className="w-5 h-5 text-gray-400" />
                      <span className="font-bold text-lg text-white">{winner.time}</span>
                    </div>
                  </div>
                </div>
              </div>
            </ScrollReveal>
          ))}
          </div>
        ) : (
          <ScrollReveal delay={0.2} className="flex justify-center">
            <div className="max-w-3xl w-full bg-[var(--color-charcoal-900)]/50 backdrop-blur-sm border border-white/10 rounded-[2rem] p-10 md:p-16 text-center relative overflow-hidden group hover:border-[var(--accent-color)]/50 transition-colors duration-500 shadow-2xl">
              <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,var(--color-chilli),transparent_70%)] opacity-0 group-hover:opacity-[0.08] transition-opacity duration-700 pointer-events-none" />
              <div className="w-24 h-24 mx-auto bg-[var(--color-charcoal-950)] rounded-full flex items-center justify-center mb-8 border border-white/10 shadow-[0_0_30px_rgba(0,0,0,0.5)] group-hover:border-[var(--accent-color)]/30 group-hover:shadow-[0_0_40px_rgba(217,37,37,0.3)] transition-all duration-500">
                <Flame className="w-12 h-12 text-[var(--accent-color)] opacity-70 group-hover:opacity-100 transition-opacity duration-500" />
              </div>
              <h3 className="text-3xl md:text-5xl font-bold font-heading mb-6 text-white drop-shadow-sm">
                প্রথম Hall of Flame legend কি আপনি?
              </h3>
              <p className="text-gray-400 text-lg md:text-xl mb-12 max-w-xl mx-auto leading-relaxed">
                লেভেল ৫ চ্যালেঞ্জ বোর্ড এখনো ফাঁকা। চ্যালেঞ্জটি নিন, জয় করুন, আর আপনার নাম খোদাই করে রাখুন এখানে।
              </p>
              <button className="bg-transparent border-2 border-[var(--accent-color)] text-white px-10 py-4 rounded-full font-bold hover:bg-[var(--accent-color)] transition-all shadow-[0_0_20px_rgba(217,37,37,0.2)] hover:shadow-[0_0_30px_rgba(217,37,37,0.4)] hover:scale-105 active:scale-95">
                চ্যালেঞ্জ নিতে চাই
              </button>
            </div>
          </ScrollReveal>
        )}
      </div>
    </section>
  );
}
