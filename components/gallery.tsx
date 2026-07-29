import * as React from 'react';
import Image from 'next/image';
import { ScrollReveal } from './scroll-reveal';

const galleryImages = [
  { src: 'https://images.unsplash.com/photo-1561758033-d89a9ad46330?q=80&w=2000&auto=format&fit=crop', aspect: 'aspect-square' },
  { src: 'https://images.unsplash.com/photo-1555939594-58d7cb561ad1?q=80&w=1974&auto=format&fit=crop', aspect: 'aspect-[3/4]' },
  { src: 'https://images.unsplash.com/photo-1606755962773-d324e0a13086?q=80&w=1974&auto=format&fit=crop', aspect: 'aspect-[4/3]' },
  { src: 'https://images.unsplash.com/photo-1626082927389-6cd097cdc6ec?q=80&w=1965&auto=format&fit=crop', aspect: 'aspect-[3/4]' },
  { src: 'https://images.unsplash.com/photo-1564834724105-918b73d1b9e0?q=80&w=2000&auto=format&fit=crop', aspect: 'aspect-square' },
  { src: 'https://images.unsplash.com/photo-1534080564583-6be75777b70a?q=80&w=2000&auto=format&fit=crop', aspect: 'aspect-[4/3]' },
];

export function Gallery() {
  return (
    <section id="gallery" className="py-16 md:py-24 lg:py-32 bg-[var(--bg-secondary)] relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <ScrollReveal className="text-center mb-16 md:mb-20">
          <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold font-heading mb-6 tracking-tight">
            আমাদের <span className="text-[var(--accent-color)]">গ্যালারি</span>
          </h2>
          <p className="text-lg md:text-xl text-[var(--text-muted)] max-w-2xl mx-auto font-medium">
            চোখ জুড়ানো, মন মাতানো কিছু স্পাইসি মুহূর্ত।
          </p>
        </ScrollReveal>

        <div className="columns-1 sm:columns-2 lg:columns-3 gap-6 space-y-6">
          {galleryImages.map((img, index) => (
            <ScrollReveal
              key={index}
              delay={(index % 3) * 0.1}
              className={`relative rounded-3xl overflow-hidden break-inside-avoid group ${img.aspect} border border-[var(--border-color)] bg-[var(--color-charcoal-950)] shadow-2xl`}
            >
              <Image referrerPolicy="no-referrer"
                src={img.src}
                alt="Jhalbaz food gallery"
                fill
                className="w-full h-full object-cover transition-all duration-1000 group-hover:scale-110 group-hover:rotate-1"
                sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
              />
              <div className="absolute inset-0 bg-black/20 mix-blend-multiply opacity-100 group-hover:opacity-0 transition-opacity duration-700 pointer-events-none" />
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-700 pointer-events-none flex items-end p-8">
                <div className="translate-y-4 group-hover:translate-y-0 transition-transform duration-500 delay-100">
                  <span className="text-[var(--accent-color)] font-bold text-xs tracking-widest uppercase mb-2 block">Signature</span>
                  <p className="text-white font-heading text-2xl font-bold drop-shadow-md">Premium Quality</p>
                </div>
              </div>
              
              {/* Corner Vignette for editorial feel */}
              <div className="absolute inset-0 pointer-events-none shadow-[inset_0_0_50px_rgba(0,0,0,0.5)] z-10" />
            </ScrollReveal>
          ))}
        </div>
        
        <ScrollReveal delay={0.4} className="mt-16 text-center">
          <button className="bg-transparent border border-[var(--text-color)] text-[var(--text-color)] px-10 py-4 font-bold text-sm tracking-widest uppercase hover:bg-[var(--text-color)] hover:text-[var(--bg-color)] transition-all duration-500 shadow-xl">
            ইন্সটাগ্রামে ফলো করুন
          </button>
        </ScrollReveal>
      </div>
    </section>
  );
}
