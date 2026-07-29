import * as React from 'react';
import Image from 'next/image';
import { locationData } from '@/lib/data';
import { MapPin, Phone, Clock, Utensils, ShoppingBag } from 'lucide-react';
import { ScrollReveal } from './scroll-reveal';

export function LocationSection() {
  return (
    <section id="location" className="py-16 md:py-24 lg:py-32 bg-[var(--bg-color)] relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <div className="grid lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          <div className="lg:col-span-5 space-y-8 relative z-10">
            <ScrollReveal direction="right">
              <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold font-heading mb-8 md:mb-10 tracking-tight">
                আমাদের <span className="text-[var(--accent-color)]">ঠিকানা</span>
              </h2>
              <p className="text-lg md:text-xl text-[var(--text-muted)] mb-12 md:mb-14 leading-[1.7] md:leading-relaxed font-medium border-l-2 border-[var(--border-color)] pl-4 md:pl-6 max-w-full">
                সরাসরি এসে আমাদের সিগনেচার স্পাইসি খাবারের স্বাদ নিন অথবা অনলাইনে অর্ডার করুন।
              </p>
            </ScrollReveal>

            <div className="space-y-4 md:space-y-6">
              <ScrollReveal delay={0.1} direction="up" className="flex gap-4 md:gap-5 p-5 md:p-6 rounded-2xl bg-[var(--bg-secondary)] border border-[var(--border-color)] shadow-sm hover:border-[var(--accent-color)]/50 transition-colors duration-300">
                <MapPin className="w-7 h-7 md:w-8 md:h-8 text-[var(--accent-color)] shrink-0" />
                <div>
                  <h4 className="font-bold font-heading text-xl mb-1">লোকেশন</h4>
                  <p className="text-[var(--text-muted)]">{locationData.address}</p>
                </div>
              </ScrollReveal>
              
              <ScrollReveal delay={0.2} direction="up" className="flex gap-4 md:gap-5 p-5 md:p-6 rounded-2xl bg-[var(--bg-secondary)] border border-[var(--border-color)] shadow-sm hover:border-[var(--accent-color)]/50 transition-colors duration-300">
                <Clock className="w-7 h-7 md:w-8 md:h-8 text-[var(--accent-color)] shrink-0" />
                <div>
                  <h4 className="font-bold font-heading text-xl mb-1">সময়</h4>
                  <p className="text-[var(--text-muted)]">{locationData.hours}</p>
                </div>
              </ScrollReveal>

              <ScrollReveal delay={0.3} direction="up" className="flex gap-4 md:gap-5 p-5 md:p-6 rounded-2xl bg-[var(--bg-secondary)] border border-[var(--border-color)] shadow-sm hover:border-[var(--accent-color)]/50 transition-colors duration-300">
                <Phone className="w-7 h-7 md:w-8 md:h-8 text-[var(--accent-color)] shrink-0" />
                <div>
                  <h4 className="font-bold font-heading text-xl mb-1">যোগাযোগ</h4>
                  <p className="text-[var(--text-muted)]">{locationData.phone}</p>
                </div>
              </ScrollReveal>
            </div>
          </div>

          <div className="lg:col-span-7">
            <ScrollReveal direction="left" className="relative h-[400px] md:h-[500px] lg:h-[700px] rounded-[2rem] overflow-hidden shadow-2xl group border border-[var(--border-color)]">
              <div className="absolute inset-0 bg-[var(--bg-color)]">
                <iframe 
                  src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3651.902442430139!2d90.373985!3d23.7437255!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3755b8b33cffc3fb%3A0x4a826f475fd312af!2sDhanmondi%2C%20Dhaka%201205%2C%20Bangladesh!5e0!3m2!1sen!2sus!4v1700000000000!5m2!1sen!2sus" 
                  width="100%" 
                  height="100%" 
                  style={{ border: 0 }} 
                  allowFullScreen={false} 
                  loading="lazy" 
                  referrerPolicy="no-referrer-when-downgrade"
                  className="w-full h-full opacity-80 grayscale-[0.4] contrast-100 dark:invert-[0.9] dark:hue-rotate-180 transition-all duration-700 group-hover:grayscale-0 group-hover:opacity-100 dark:group-hover:invert-0 dark:group-hover:hue-rotate-0"
                />
              </div>
              <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/40 to-transparent pointer-events-none" />
              
              {/* Order Options Overlay */}
              <div className="absolute bottom-0 left-0 right-0 p-8 flex flex-col items-center text-center gap-6 z-10 pointer-events-auto">
                <div className="flex flex-col sm:flex-row gap-4 w-full max-w-md">
                  <button className="flex-1 bg-[var(--accent-color)] hover:bg-[var(--color-crimson)] text-white px-6 py-4 rounded-full font-bold transition-all duration-300 flex items-center justify-center gap-2 shadow-[0_0_20px_rgba(217,37,37,0.3)] hover:-translate-y-1">
                    <Utensils className="w-5 h-5" />
                    টেবিল বুক করুন
                  </button>
                  <button className="flex-1 bg-white hover:bg-gray-100 text-black px-6 py-4 rounded-full font-bold transition-all duration-300 flex items-center justify-center gap-2 shadow-xl hover:-translate-y-1">
                    <ShoppingBag className="w-5 h-5" />
                    অর্ডার করুন
                  </button>
                </div>
                <p className="text-white font-medium bg-black/70 px-5 py-2.5 rounded-full backdrop-blur-md text-sm border border-white/20 shadow-lg">
                  ফ্রি হোম ডেলিভারি: ধানমন্ডি এরিয়া
                </p>
              </div>
            </ScrollReveal>
          </div>
        </div>
      </div>
    </section>
  );
}
