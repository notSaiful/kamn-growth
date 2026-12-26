import React from 'react';
import { Link } from 'react-router-dom';
import { KhatamStar, MashrabiyaPattern } from './SazoArch';

export default function Footer() {
  return (
    <footer className="relative bg-[#FAF6EE]/75 backdrop-blur-xs text-[#6C6255] border-t border-[#29251F]/15 pt-20 pb-12 overflow-hidden">
      <MashrabiyaPattern className="opacity-[0.02]" />

      <div className="editorial-container relative z-10">
        
        {/* Top 12-Column Grid */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-12 pb-16 border-b border-[#29251F]/10">
          
          {/* Brand Manifesto: 5 Cols */}
          <div className="md:col-span-5 space-y-4">
            <Link to="/" aria-label="KAMN home" className="block w-[206px] aspect-[3.05] overflow-hidden">
              <img src="/assets/kamn-gold-transparent.svg" alt="KAMN" className="block w-full h-full object-contain object-center" />
            </Link>

            <p className="text-sm text-[#29251F]/90 font-normal max-w-md leading-relaxed">
              We build AI to help businesses grow and aim to reinvest in work that benefits humanity.
            </p>

            <p className="text-xs text-[#68694C] font-normal leading-relaxed pt-1">
              We serve people and businesses without discrimination.
            </p>
          </div>

          <div className="md:col-span-3"><h4 className="text-xs uppercase tracking-[0.25em] font-semibold text-[#29251F] mb-6">KAMN</h4><ul className="space-y-3 text-sm"><li><Link to="/mission">Mission</Link></li><li><Link to="/products">Products</Link></li><li><a href="mailto:contact@kamn.in" className="hover:text-[#29251F]">contact@kamn.in</a></li><li>Founder: Mohammad Saiful Haque</li><li>India</li></ul></div>
          <div className="md:col-span-4"><h4 className="text-xs uppercase tracking-[0.25em] font-semibold text-[#29251F] mb-6">Active venture</h4><Link to="/bidnava" className="font-semibold">Bidnava ↗</Link><p className="text-sm mt-3 text-[#6C6255]">AI for finding and preparing tenders. In development.</p></div>
        </div>
        {/* Massive Zenith Architectural Brand Typography */}
        <div className="py-12 border-b border-[#29251F]/10 select-none overflow-hidden relative">
          <div 
            className="text-[18vw] font-semibold tracking-tighter text-[#29251F]/[0.06] uppercase leading-none text-center pointer-events-none"
            style={{ letterSpacing: "-0.05em" }}
          >
            KAMN
          </div>
          {/* Subtle Ambient Gold Light Sheen across the typography */}
          <div 
            className="absolute inset-0 pointer-events-none opacity-20"
            style={{
              background: 'radial-gradient(500px circle at 50% 50%, rgba(181, 150, 97, 0.3), transparent 70%)'
            }}
          />
        </div>

        {/* Bottom Metadata */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-[#6C6255]">
          <p>© {new Date().getFullYear()} KAMN. All rights reserved.</p>
          <div className="flex items-center gap-6">
            <Link to="/privacy" className="hover:text-[#29251F] transition-colors">Privacy</Link>
            <Link to="/terms" className="hover:text-[#29251F] transition-colors">Terms</Link>
          </div>
        </div>

      </div>
    </footer>
  );
}
