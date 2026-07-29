import * as React from 'react';
import Image from 'next/image';
import { ScrollReveal } from './scroll-reveal';

export function BrandStory() {
  return (
    <section className="py-16 md:py-24 lg:py-32 bg-[var(--bg-color)] overflow-hidden relative">
      <div className="max-w-7xl mx-auto px-6 lg:px-8 relative z-10">
        <div className="grid lg:grid-cols-2 gap-16 lg:gap-24 items-center">
          
          <ScrollReveal direction="right" className="relative group max-w-md mx-auto w-full">
            {/* Dark Backing Card */}
            <div className="absolute inset-0 bg-[var(--bg-secondary)] rounded-[2rem] translate-x-1.5 translate-y-1.5 -z-10" />
            
            {/* Foreground Image Card */}
            <div className="relative aspect-[3/4] md:aspect-[4/5] rounded-[2rem] overflow-hidden z-10 transition-all duration-700 transform group-hover:-translate-x-2 group-hover:-translate-y-2 group-hover:shadow-2xl">
              <Image referrerPolicy="no-referrer"
                src="https://images.unsplash.com/photo-1550547660-d9450f859349?q=80&w=2000&auto=format&fit=crop"
                alt="Chef preparing spicy food"
                fill
                className="object-cover transition-transform duration-700 group-hover:scale-105"
                sizes="(max-width: 768px) 100vw, 500px"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />
              <div className="absolute bottom-10 left-10 right-10 text-white">
                <p className="font-heading font-bold text-3xl mb-2 leading-tight">ঝালবাজ অরিজিনালস</p>
                <div className="w-12 h-1 bg-[var(--accent-color)] mb-4" />
                <p className="opacity-90 font-medium tracking-wide">তৈরি হয় শতভাগ দেশি মরিচে</p>
              </div>
            </div>
            
            <div className="absolute -bottom-8 -right-8 w-48 h-48 bg-[var(--accent-color)]/10 rounded-full blur-3xl -z-20" />
          </ScrollReveal>

          <ScrollReveal direction="left" delay={0.2} className="flex flex-col justify-center">
            <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold font-heading mb-8 tracking-tight">
              শুধু ঝাল নয়,<br />
              <span className="text-[var(--accent-color)]">আসল ফ্লেভার।</span>
            </h2>
            
            <div className="space-y-4 md:space-y-6 text-base md:text-lg lg:text-xl text-[var(--text-muted)] leading-relaxed">
              <p>
                আমরা বিশ্বাস করি, ঝাল কোনো শাস্তি নয়—এটি একটি শিল্প। অনেকেই ঝাল বলতে বোঝায় শুধু জিহ্বা পোড়ানো স্বাদ, যা খাবারের আসল টেস্ট নষ্ট করে দেয়।
              </p>
              <p>
                <strong className="text-[var(--text-color)] font-bold">ঝালবাজে আমাদের ফিলোসফি পরিষ্কার:</strong> আমাদের সিগনেচার মশলা এবং স্পেশাল রেসিপিতে প্রতিটি লেভেলের ঝালের সাথেই পাবেন খাবারের আসল ফ্লেভার।
              </p>
              <p>
                আপনি হালকা ঝাল পছন্দ করুন বা আমাদের <span className="text-[var(--accent-color)] font-bold">লেভেল ৫ চ্যালেঞ্জ</span> নিতে চান, আপনার স্বাদের মুড পাল্টে দেওয়ার দায়িত্ব আমাদের।
              </p>
            </div>
            
            <div className="mt-8 md:mt-12 pt-6 md:pt-8 border-t border-[var(--border-color)] flex flex-wrap gap-8 lg:gap-12">
              <div>
                <p className="text-4xl font-heading font-bold text-[var(--text-color)] mb-1">৫টি</p>
                <p className="text-sm font-bold tracking-widest uppercase text-[var(--accent-color)]">কাস্টম স্পাইস লেভেল</p>
              </div>
              <div>
                <p className="text-4xl font-heading font-bold text-[var(--text-color)] mb-1">১০০%</p>
                <p className="text-sm font-bold tracking-widest uppercase text-[var(--accent-color)]">প্রাকৃতিক মশলা</p>
              </div>
            </div>
          </ScrollReveal>
          
        </div>
      </div>
    </section>
  );
}
