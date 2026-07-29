import * as React from 'react';
import { Quote, Star } from 'lucide-react';
import { reviewsData } from '@/lib/data';
import { ScrollReveal } from './scroll-reveal';

export function Testimonials() {
  return (
    <section className="py-16 md:py-24 lg:py-32 bg-[var(--bg-secondary)] relative overflow-hidden">
      <div className="absolute top-0 right-0 w-64 h-64 bg-[var(--color-crimson)]/5 rounded-full blur-[100px] pointer-events-none" />
      
      <div className="max-w-7xl mx-auto px-6 lg:px-8 relative z-10">
        <ScrollReveal className="text-center mb-16 md:mb-24">
          <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold font-heading mb-6 tracking-tight">
            কাস্টমার <span className="text-[var(--accent-color)]">রিভিউ</span>
          </h2>
          <p className="text-lg md:text-xl text-[var(--text-muted)] max-w-2xl mx-auto font-medium">
            (ডেমো রিভিউ / Placeholder Content)
          </p>
        </ScrollReveal>

        <div className="grid md:grid-cols-3 gap-8">
          {reviewsData.map((review, index) => (
            <ScrollReveal
              key={review.id}
              delay={index * 0.1}
              className="bg-[var(--bg-color)] p-8 md:p-12 relative border-l-4 border-[var(--accent-color)] shadow-[5px_5px_0px_rgba(0,0,0,0.1)] dark:shadow-[5px_5px_0px_rgba(255,255,255,0.05)] group hover:-translate-y-2 hover:shadow-[10px_10px_0px_rgba(217,37,37,0.3)] transition-all duration-500"
            >
              <Quote className="absolute top-8 right-8 w-16 h-16 text-[var(--accent-color)]/10 group-hover:text-[var(--accent-color)]/20 transition-colors duration-500 rotate-180" />
              
              <div className="mb-6 flex">
                {Array.from({ length: review.rating }).map((_, i) => (
                  <Star key={i} className="w-5 h-5 text-amber-500 fill-amber-500" />
                ))}
              </div>
              
              <p className="text-xl md:text-2xl leading-relaxed mb-10 text-[var(--text-color)] font-heading font-semibold tracking-tight">&quot;{review.review}&quot;</p>
              
              <div className="mt-auto pt-6 border-t-2 border-[var(--color-charcoal-800)]/10 dark:border-white/10">
                <h4 className="font-bold font-heading text-xl uppercase tracking-widest text-[var(--accent-color)]">{review.name}</h4>
                <p className="text-sm text-[var(--text-muted)] font-medium mt-1">Food Critic (Demo)</p>
              </div>
            </ScrollReveal>
          ))}
        </div>
      </div>
    </section>
  );
}
