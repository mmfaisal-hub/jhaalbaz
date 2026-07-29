import * as React from 'react';
import Image from 'next/image';
import { Flame, Clock, Trophy, AlertTriangle } from 'lucide-react';
import Link from 'next/link';
import { ScrollReveal } from './scroll-reveal';

export function ChallengeSection() {
  return (
    <section id="challenge" className="py-16 md:py-24 lg:py-32 bg-[var(--color-charcoal-950)] text-white relative overflow-hidden">
      {/* Intense Background styling */}
      <div className="absolute inset-0 z-0 pointer-events-none">
        <div className="absolute top-0 right-0 w-[800px] h-[800px] bg-[radial-gradient(circle_at_center,_var(--color-crimson),_transparent_70%)] opacity-20 mix-blend-screen" />
        <div className="absolute bottom-0 left-0 w-[600px] h-[600px] bg-[radial-gradient(circle_at_center,_var(--color-ember),_transparent_70%)] opacity-10 mix-blend-screen" />
        {/* Subtle grid pattern for hazard feel */}
        <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/carbon-fibre.png')] opacity-20" />
      </div>
      
      <div className="max-w-7xl mx-auto px-6 lg:px-8 relative z-10">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-20 items-center">
          <ScrollReveal delay={0.1}>
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-sm bg-[var(--color-ember)]/20 border-l-4 border-[var(--color-ember)] text-[var(--color-ember)] font-bold text-sm mb-8 md:mb-10 uppercase tracking-widest">
              <AlertTriangle className="w-4 h-4" />
              এক্সট্রিম স্পাইস অ্যালার্ট
            </div>
            
            <h2 className="text-4xl sm:text-5xl md:text-7xl lg:text-[5.5rem] font-bold font-heading mb-8 md:mb-10 tracking-tighter leading-[1.1] md:leading-[1]">
              আপনি কতটা<br />
              <span className="text-[var(--accent-color)] drop-shadow-[0_0_20px_rgba(217,37,37,0.5)]">ঝালবাজ?</span>
            </h2>
            
            <p className="text-lg md:text-xl text-gray-300 mb-12 md:mb-14 leading-[1.7] md:leading-relaxed max-w-xl font-medium border-l-2 border-[var(--accent-color)] pl-4 md:pl-6">
              আমাদের লেভেল ৫ সিগনেচার ডিশটি সাধারণ কারো জন্য নয়। এটি তৈরি হয়েছে বিশ্বের অন্যতম ঝাল মরিচ দিয়ে। যদি মনে করেন আপনি পারবেন, তবে চ্যালেঞ্জটি আপনার জন্য।
            </p>
            
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-12">
              <div className="bg-white/5 p-5 rounded-2xl border border-white/10 backdrop-blur-sm shadow-lg">
                <div className="flex items-center gap-3 mb-3">
                  <Flame className="w-5 h-5 text-[var(--color-ember)]" />
                  <h4 className="font-bold font-heading text-lg">কী খেতে হবে</h4>
                </div>
                <p className="text-gray-400 text-sm leading-relaxed">১ প্লেট লেভেল ৫ নাগা ফায়ার উইংস (৬ পিস) সম্পূর্ণ শেষ করতে হবে।</p>
              </div>
              
              <div className="bg-white/5 p-5 rounded-2xl border border-white/10 backdrop-blur-sm shadow-lg">
                <div className="flex items-center gap-3 mb-3">
                  <Clock className="w-5 h-5 text-[var(--color-ember)]" />
                  <h4 className="font-bold font-heading text-lg">সময়সীমা</h4>
                </div>
                <p className="text-gray-400 text-sm leading-relaxed">সর্বোচ্চ ১০ মিনিটের মধ্যে চ্যালেঞ্জ সম্পন্ন করতে হবে।</p>
              </div>
              
              <div className="bg-white/5 p-5 rounded-2xl border border-[var(--accent-color)]/30 backdrop-blur-sm shadow-lg">
                <div className="flex items-center gap-3 mb-3">
                  <AlertTriangle className="w-5 h-5 text-[var(--accent-color)]" />
                  <h4 className="font-bold font-heading text-lg text-[var(--accent-color)]">শর্তাবলী</h4>
                </div>
                <p className="text-gray-400 text-sm leading-relaxed">খাওয়ার মাঝে কোনো পানি, কোল্ড ড্রিংকস বা অন্য কিছু খাওয়া যাবে না।</p>
              </div>
              
              <div className="bg-[var(--accent-color)]/10 p-5 rounded-2xl border border-[var(--accent-color)]/30 backdrop-blur-sm shadow-lg">
                <div className="flex items-center gap-3 mb-3">
                  <Trophy className="w-5 h-5 text-[var(--accent-color)]" />
                  <h4 className="font-bold font-heading text-lg">পুরস্কার</h4>
                </div>
                <p className="text-gray-300 text-sm leading-relaxed">খাবারটি ফ্রি! সাথে টি-শার্ট এবং <strong className="text-white">Hall of Flame</strong> এ জায়গা।</p>
              </div>
            </div>
            
            <Link
              href="#order"
              className="inline-flex items-center justify-center gap-3 w-full sm:w-auto bg-[var(--accent-color)] text-white px-10 py-5 rounded-full font-bold text-xl hover:bg-[var(--color-crimson)] transition-all hover:scale-105 active:scale-95 shadow-[0_0_30px_rgba(217,37,37,0.4)] border border-white/10"
            >
              <Flame className="w-6 h-6 fill-current" />
              চ্যালেঞ্জ নিন
            </Link>
          </ScrollReveal>
          
          <ScrollReveal delay={0.3} direction="left" className="h-full flex items-center">
            <div className="relative aspect-square max-w-[550px] mx-auto w-full group mt-10 lg:mt-0">
              {/* Image Container with edgy crop */}
              <div className="absolute inset-4 rounded-3xl overflow-hidden bg-[var(--color-charcoal-900)] border border-[var(--accent-color)]/30 transform -rotate-3 transition-transform duration-500 group-hover:rotate-0 z-10 shadow-[0_0_40px_rgba(217,37,37,0.2)]">
                <Image referrerPolicy="no-referrer"
                  src="https://images.unsplash.com/photo-1626082927389-6cd097cdc6ec?q=80&w=2340&auto=format&fit=crop"
                  alt="Level 5 Challenge Dish"
                  fill
                  className="object-cover transition-all duration-700 group-hover:scale-110 opacity-90"
                  sizes="(max-width: 768px) 100vw, 500px"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[var(--color-charcoal-950)] via-transparent to-transparent opacity-90 pointer-events-none" />
                {/* Red edge glow inside */}
                <div className="absolute inset-0 shadow-[inset_0_0_80px_rgba(217,37,37,0.4)] pointer-events-none" />
              </div>
              
              {/* Caution Tape / Hazard elements */}
              <div className="absolute -top-4 -right-2 md:-top-6 md:-right-4 w-40 md:w-56 h-10 md:h-12 bg-[#FFC107] text-black font-bold flex items-center justify-center rotate-[15deg] z-20 shadow-xl border-y-4 border-black font-heading tracking-widest text-sm md:text-lg overflow-hidden group-hover:rotate-[20deg] transition-transform duration-500">
                <div className="absolute inset-0 bg-[repeating-linear-gradient(45deg,transparent,transparent_10px,rgba(0,0,0,0.1)_10px,rgba(0,0,0,0.1)_20px)]" />
                <AlertTriangle className="w-4 h-4 md:w-5 md:h-5 mr-2 animate-pulse" /> 
                <span className="relative z-10">WARNING</span>
              </div>
              <div className="absolute -bottom-4 -left-4 md:-bottom-6 md:-left-8 w-40 md:w-56 h-10 md:h-12 bg-[var(--accent-color)] text-white font-bold flex items-center justify-center -rotate-[10deg] z-20 shadow-xl border-y-4 border-black font-heading tracking-widest text-sm md:text-lg overflow-hidden group-hover:-rotate-[15deg] transition-transform duration-500">
                <div className="absolute inset-0 bg-[repeating-linear-gradient(-45deg,transparent,transparent_10px,rgba(0,0,0,0.2)_10px,rgba(0,0,0,0.2)_20px)]" />
                <span className="relative z-10">LEVEL 5</span>
              </div>

              {/* Central Stamp */}
              <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 z-30 pointer-events-none group-hover:scale-110 transition-transform duration-700 ease-out">
                <div className="w-48 h-48 md:w-56 md:h-56 rounded-full border-[4px] border-[var(--accent-color)] flex items-center justify-center text-[var(--accent-color)] font-bold text-center p-4 bg-black/70 backdrop-blur-md transform -rotate-[10deg] shadow-[0_0_50px_rgba(217,37,37,0.5)] group-hover:shadow-[0_0_80px_rgba(217,37,37,0.8)] group-hover:-rotate-3 transition-all duration-700">
                  <div className="relative">
                    <span className="block text-6xl md:text-7xl font-heading mb-0 tracking-tighter leading-none drop-shadow-[0_0_15px_rgba(217,37,37,0.8)]">5</span>
                    <span className="block text-lg md:text-xl tracking-[0.2em] uppercase mt-2 font-black">Level</span>
                    <div className="absolute inset-0 rounded-full border border-[var(--accent-color)] opacity-0 group-hover:animate-ping" style={{ animationDuration: '1.5s' }} />
                  </div>
                </div>
              </div>
            </div>
          </ScrollReveal>
        </div>
      </div>
    </section>
  );
}
