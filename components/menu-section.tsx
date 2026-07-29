import * as React from 'react';
import Image from 'next/image';
import { menuData } from '@/lib/data';
import { Flame } from 'lucide-react';
import { ScrollReveal } from './scroll-reveal';

export function MenuSection() {
  return (
    <section id="menu" className="py-16 md:py-24 lg:py-32 bg-[var(--bg-secondary)] relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <ScrollReveal className="text-center mb-16 md:mb-20" delay={0.1}>
          <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold font-heading mb-6 tracking-tight">
            সিগনেচার <span className="text-[var(--accent-color)]">আইটেম</span>
          </h2>
          <p className="text-lg md:text-xl text-[var(--text-muted)] max-w-2xl mx-auto font-medium">
            আমাদের বেস্ট সেলিং খাবারগুলো, যা আপনার স্বাদের মুড পাল্টে দেবে।
          </p>
        </ScrollReveal>

        <div className="grid grid-cols-1 md:grid-cols-12 gap-8 md:gap-12">
          {/* Featured Item (Spans 8 columns on large screens) */}
          <ScrollReveal 
            className="md:col-span-12 bg-[var(--bg-color)] rounded-[2rem] overflow-hidden shadow-xl shadow-black/5 border border-[var(--border-color)] group"
            delay={0.2}
          >
            <div className="flex flex-col md:flex-row h-full">
              <div className="relative w-full md:w-1/2 lg:w-[55%] h-72 md:h-auto overflow-hidden">
                <Image referrerPolicy="no-referrer"
                  src={menuData[0].image}
                  alt={menuData[0].name}
                  fill
                  className="object-cover transition-transform duration-1000 group-hover:scale-105"
                  sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 55vw"
                />
                <div className="absolute top-6 left-6 bg-black/80 backdrop-blur-md px-5 py-2 rounded-full flex items-center gap-2 shadow-xl border border-white/10">
                  <Flame className="w-5 h-5 text-[var(--color-ember)] animate-pulse" />
                  <span className="text-white font-bold tracking-wide">লেভেল {menuData[0].spiceLevel}</span>
                </div>
              </div>
              <div className="p-8 md:p-12 lg:p-16 w-full md:w-1/2 lg:w-[45%] flex flex-col justify-center">
                <div className="inline-block text-sm font-bold uppercase tracking-widest text-[var(--accent-color)] mb-4 bg-[var(--accent-color)]/10 px-4 py-1.5 rounded-full w-fit">বেস্ট সেলার</div>
                <h3 className="text-3xl lg:text-4xl font-bold font-heading mb-5 leading-tight">{menuData[0].name}</h3>
                <p className="text-[var(--text-muted)] mb-10 text-lg leading-relaxed font-medium">
                  {menuData[0].description}
                </p>
                <div className="flex flex-wrap items-center justify-between gap-4 mt-auto">
                  <span className="text-3xl font-bold font-heading text-[var(--text-color)]">{menuData[0].price}</span>
                  <button className="w-full sm:w-auto bg-[var(--accent-color)] text-white px-6 py-3 lg:px-8 lg:py-3.5 rounded-full font-bold hover:bg-[var(--color-crimson)] transition-all duration-300 shadow-lg shadow-[var(--accent-color)]/20 hover:-translate-y-1">
                    অর্ডার করুন
                  </button>
                </div>
              </div>
            </div>
          </ScrollReveal>

          {/* Secondary Items */}
          <div className="md:col-span-12 grid grid-cols-1 md:grid-cols-3 gap-8">
            {menuData.slice(1).map((item, index) => (
              <ScrollReveal
                key={item.id}
                delay={0.3 + (index * 0.1)}
                className="bg-[var(--bg-color)] rounded-[2rem] overflow-hidden shadow-lg shadow-black/5 border border-[var(--border-color)] group flex flex-col hover:border-[var(--accent-color)]/30 transition-colors duration-300"
              >
                <div className="relative h-64 md:h-56 lg:h-64 overflow-hidden">
                  <Image referrerPolicy="no-referrer"
                    src={item.image}
                    alt={item.name}
                    fill
                    className="object-cover transition-transform duration-1000 group-hover:scale-110"
                    sizes="(max-width: 768px) 100vw, (max-width: 1200px) 33vw, 33vw"
                  />
                  <div className="absolute top-4 right-4 bg-black/80 backdrop-blur-md px-4 py-1.5 rounded-full flex items-center gap-1.5 shadow-xl border border-white/10">
                    <Flame className="w-4 h-4 text-[var(--color-ember)]" />
                    <span className="text-white font-bold text-xs tracking-wide">লেভেল {item.spiceLevel}</span>
                  </div>
                </div>
                <div className="p-6 md:p-8 flex flex-col flex-grow">
                  <h3 className="text-2xl font-bold font-heading mb-3">{item.name}</h3>
                  <p className="text-[var(--text-muted)] text-[15px] font-medium leading-relaxed mb-8 flex-grow">
                    {item.description}
                  </p>
                  <div className="flex flex-wrap items-center justify-between gap-4 mt-auto pt-5 border-t border-[var(--border-color)]">
                    <span className="text-2xl font-bold font-heading text-[var(--text-color)]">{item.price}</span>
                    <button className="w-full sm:w-auto text-[var(--accent-color)] font-bold hover:text-[var(--color-crimson)] transition-colors flex items-center justify-center gap-1.5 group-hover:gap-2 duration-300 bg-[var(--accent-color)]/5 px-4 py-2 rounded-full">
                      অর্ডার <span aria-hidden="true">&rarr;</span>
                    </button>
                  </div>
                </div>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
