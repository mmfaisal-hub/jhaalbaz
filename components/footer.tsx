import * as React from 'react';
import Link from 'next/link';
import { Flame, Facebook, Instagram, Twitter } from 'lucide-react';
import { locationData } from '@/lib/data';

export function Footer() {
  return (
    <footer className="bg-[var(--color-charcoal-950)] text-gray-300 pt-12 pb-8 md:py-16 border-t border-white/10">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-6 lg:grid-cols-12 gap-8 lg:gap-12 mb-8 md:mb-12 items-start">
          
          <div className="md:col-span-3 lg:col-span-4 flex flex-col items-start text-left">
            <Link href="/" className="flex items-center gap-2 mb-4 md:mb-6 group">
              <Flame className="w-8 h-8 text-[var(--accent-color)] group-hover:scale-110 transition-transform" />
              <span className="text-2xl font-bold font-heading tracking-tight text-white">
                ঝাল<span className="text-[var(--accent-color)]">বাজ</span>
              </span>
            </Link>
            <p className="text-sm opacity-90 leading-[1.6] md:leading-relaxed max-w-xs md:max-w-xs">
              যাদের কাছে ঝাল শুধু স্বাদ না, একটা নেশা — তাদের জন্য ঝালবাজ। বাংলাদেশের প্রথম কাস্টম স্পাইস লেভেল রেস্টুরেন্ট।
            </p>
          </div>

          <div className="md:col-span-3 lg:col-span-2 flex flex-col items-start text-left">
            <h4 className="text-white font-bold mb-4 md:mb-6 font-heading text-lg">লিংক</h4>
            <ul className="space-y-3 md:space-y-4 text-sm font-medium w-full text-gray-200">
              <li><Link href="#menu" className="hover:text-[var(--accent-color)] transition-colors inline-block py-0.5">মেনু</Link></li>
              <li><Link href="#spice-meter" className="hover:text-[var(--accent-color)] transition-colors inline-block py-0.5">স্পাইস লেভেল</Link></li>
              <li><Link href="#challenge" className="hover:text-[var(--accent-color)] transition-colors inline-block py-0.5">চ্যালেঞ্জ</Link></li>
              <li><Link href="#gallery" className="hover:text-[var(--accent-color)] transition-colors inline-block py-0.5">গ্যালারি</Link></li>
            </ul>
          </div>

          <div className="md:col-span-3 lg:col-span-3 flex flex-col items-start text-left">
            <h4 className="text-white font-bold mb-4 md:mb-6 font-heading text-lg">যোগাযোগ</h4>
            <ul className="space-y-3 md:space-y-4 text-sm font-medium w-full text-gray-200">
              <li className="leading-relaxed">{locationData.address}</li>
              <li>{locationData.phone}</li>
              <li>{locationData.hours}</li>
            </ul>
          </div>

          <div className="md:col-span-3 lg:col-span-3 flex flex-col items-start text-left">
            <h4 className="text-white font-bold mb-4 md:mb-6 font-heading text-lg">সোশ্যাল</h4>
            <div className="flex gap-4">
              <a href="https://facebook.com" target="_blank" rel="noopener noreferrer" className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center hover:bg-[var(--accent-color)] hover:text-white transition-all border border-white/10">
                <Facebook className="w-5 h-5" />
              </a>
              <a href="https://instagram.com" target="_blank" rel="noopener noreferrer" className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center hover:bg-[var(--accent-color)] hover:text-white transition-all border border-white/10">
                <Instagram className="w-5 h-5" />
              </a>
              <a href="https://twitter.com" target="_blank" rel="noopener noreferrer" className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center hover:bg-[var(--accent-color)] hover:text-white transition-all border border-white/10">
                <Twitter className="w-5 h-5" />
              </a>
            </div>
          </div>
        </div>

        <div className="pt-6 md:pt-8 border-t border-white/10 flex flex-col md:flex-row justify-between items-center gap-4 md:gap-4 text-sm opacity-70 text-center md:text-left">
          <p className="font-medium w-full md:w-auto">© {new Date().getFullYear()} Jhalbaz. All rights reserved.</p>
          <div className="flex gap-6 font-medium justify-center w-full md:w-auto">
            <span className="cursor-not-allowed hover:text-white transition-colors">Privacy Policy</span>
            <span className="cursor-not-allowed hover:text-white transition-colors">Terms of Service</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
