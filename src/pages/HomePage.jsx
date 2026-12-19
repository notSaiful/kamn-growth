import React from 'react';
import { Link } from 'react-router-dom';
import { motion, useReducedMotion } from 'framer-motion';
import { ArrowRight, ArrowUpRight, CheckCircle2, FileCheck, Search, ShieldCheck } from 'lucide-react';
import { KhatamStar } from '../components/SazoArch';

export const principles = [
  ['Amanah','Trust is a responsibility.','Honour commitments, protect information, and take responsibility for our decisions.'],
  ['Ihsan','Excellence is a discipline.','Build useful technology with precision, care, and continuous improvement.'],
  ['Adl','Justice is the standard.','Create fair opportunities, reject bribery and exploitation, and serve people without discrimination.'],
];
const fade = { initial:{opacity:0,y:24}, whileInView:{opacity:1,y:0}, viewport:{once:true,margin:'-50px'}, transition:{duration:.65} };

export function ProductFeature(){
  return <section id="products" className="scroll-mt-24 py-24 sm:py-32 border-b border-[#29251F]/15">
    <div className="editorial-container">
      <motion.div {...fade} className="mb-10 flex flex-col sm:flex-row sm:items-end justify-between gap-6">
        <div><p className="text-xs tracking-[.23em] uppercase font-semibold text-[#68694C] mb-4">Our first venture</p><h2 className="text-4xl sm:text-6xl font-semibold tracking-tight">Intelligence at work.</h2></div>
        <p className="max-w-sm text-[#6C6255] text-sm leading-relaxed">One problem worth solving. One product to prove it.</p>
      </motion.div>
      <motion.article {...fade} className="grid md:grid-cols-[.9fr_1.1fr] bg-[#FAF6EE]/90 border border-[#29251F]/15 overflow-hidden rounded-sm">
        <div className="p-8 sm:p-12 flex flex-col justify-center items-start gap-5">
          <span className="inline-flex items-center gap-2 text-xs font-semibold text-[#68694C]"><span className="h-2 w-2 bg-[#68694C] rounded-full"/> In development · India first</span>
          <img src="/assets/bidnava-gold-lockup-v1.webp" alt="Bidnava" className="w-64 max-w-full h-auto"/>
          <p className="text-xl leading-snug">More opportunities.<br/>Less paperwork.</p>
          <p className="text-sm text-[#6C6255] leading-relaxed">An AI workspace for businesses that discover, prepare and manage tenders. From relevant opportunities to a reviewed bid package.</p>
          <Link to="/bidnava" className="inline-flex items-center gap-3 bg-[#29251F] text-[#FAF6EE] px-6 py-4 text-xs font-semibold uppercase tracking-wider hover:bg-[#68694C] transition-colors">Explore Bidnava <ArrowUpRight size={16}/></Link>
          <small className="text-[#6C6255]">Interactive concept · Free early-access reservation</small>
        </div>
        <div className="bg-[#191919] text-[#f1eee7] p-5 sm:p-10 flex flex-col justify-center min-h-[340px]">
          <div className="border border-[#403d39] rounded-lg p-5 sm:p-6 shadow-2xl bg-[#252525]">
            <div className="flex justify-between gap-3 items-center border-b border-[#403d39] pb-4 text-xs"><img src="/assets/bidnava-gold-lockup-v1.webp" alt="Bidnava" className="w-28 h-auto"/><span>Illustrative workspace</span></div>
            <div className="mt-5 mb-4"><div className="text-xs text-[#b5b0a7] uppercase tracking-wider">Tender pipeline</div><h4 className="text-2xl mt-1 font-semibold text-white">From discovery to review.</h4></div>
            {[[Search,'Opportunity discovered','GeM · Industrial supplies'],[FileCheck,'Eligibility checked','Documents matched'],[ShieldCheck,'Bid ready for review','Your final approval']].map(([Icon,title,detail])=><div key={title} className="flex items-center gap-3 border-t border-[#403d39] py-4"><Icon size={21} className="text-[#d6b780] shrink-0"/><div className="flex-1"><div className="text-sm text-white">{title}</div><small className="text-[#b5b0a7]">{detail}</small></div><CheckCircle2 size={16} className="text-[#d6b780]"/></div>)}
            <p className="text-[11px] text-[#b5b0a7] mt-3">Simulated workflow · No live tender submission</p>
          </div>
        </div>
      </motion.article>
    </div>
  </section>
}

export default function HomePage(){
  const reduced = useReducedMotion();
  return <div className="overflow-x-hidden">
    <section className="relative min-h-[720px] h-[100svh] flex items-center justify-center text-center overflow-hidden bg-[#29251F]">
      <div className="absolute inset-0">
        {reduced ? <img src="/assets/hero-poster.jpg" alt="" className="w-full h-full object-cover"/> : <video autoPlay muted loop playsInline poster="/assets/hero-poster.jpg" aria-hidden="true" className="w-full h-full object-cover"><source src="/assets/hero-cinematic.mp4" type="video/mp4"/></video>}
        <div className="absolute inset-0 bg-gradient-to-b from-[#211c17]/65 via-[#29251F]/45 to-[#211c17]/80"/>
      </div>
      <motion.div initial={reduced?false:{opacity:0,y:22}} animate={{opacity:1,y:0}} transition={{duration:1}} className="editorial-container relative z-10 pt-24 pb-12 text-[#FAF6EE]">
        <div className="inline-flex items-center gap-3 mb-7 text-xs font-semibold tracking-[.27em] uppercase"><KhatamStar className="w-4 h-4 text-[#d7bd89]"/> KAMN <KhatamStar className="w-4 h-4 text-[#d7bd89]"/></div>
        <h1 className="text-[clamp(2.8rem,7.2vw,6.4rem)] font-semibold tracking-tight leading-[1.06]">Build what matters.<br/><span className="text-[#E8D7BC]">For generations.</span></h1>
        <p className="mt-7 text-base sm:text-xl max-w-2xl mx-auto leading-relaxed text-[#FAF6EE]/95">We build intelligent technology to create lasting economic capability, advance knowledge, and serve humanity.</p>
        <div className="mt-9 flex flex-wrap justify-center gap-3"><Link to="/products" className="inline-flex gap-3 items-center bg-[#FAF6EE] text-[#29251F] px-7 py-4 font-semibold text-xs uppercase tracking-wider hover:bg-[#E8D7BC]">Explore our product <ArrowUpRight size={17}/></Link><Link to="/mission" className="inline-flex gap-3 items-center border border-[#FAF6EE]/60 text-[#FAF6EE] px-7 py-4 font-semibold text-xs uppercase tracking-wider hover:bg-white/10">Our mission <ArrowRight size={17}/></Link></div>
      </motion.div>
    </section>
    <ProductFeature/>
    <section className="py-24 sm:py-32 border-b border-[#29251F]/15">
      <div className="editorial-container grid md:grid-cols-2 gap-12 items-start">
        <motion.div {...fade}><p className="text-xs uppercase tracking-[.23em] font-semibold text-[#68694C] mb-5">Why we exist</p><h2 className="text-4xl sm:text-6xl font-semibold tracking-tight leading-tight">Wealth is a means.<br/><span className="text-[#68694C]">Purpose is the end.</span></h2></motion.div>
        <motion.div {...fade} className="space-y-6 text-[#6C6255] text-base sm:text-lg leading-relaxed"><p>KAMN's long-term vision is a technologically capable, economically strong and morally accountable institution, guided by the Qur’an and authentic Sunnah.</p><p>We begin with useful products, earn through honest enterprise, and aspire to reinvest in scientific progress, education and humanitarian service.</p><Link to="/mission" className="inline-flex items-center gap-2 text-[#29251F] font-semibold text-sm hover:text-[#68694C]">Read our mission <ArrowRight size={16}/></Link></motion.div>
      </div>
    </section>
    <section className="py-24 sm:py-32 border-b border-[#29251F]/15">
      <div className="editorial-container"><motion.h2 {...fade} className="text-4xl sm:text-6xl font-semibold tracking-tight mb-10">Principles before progress.</motion.h2><div className="grid md:grid-cols-3 gap-5">{principles.map(([name,title,desc])=><motion.article {...fade} key={name} className="border border-[#29251F]/15 bg-[#FAF6EE]/85 p-7 sm:p-9"><div className="text-xs uppercase font-semibold tracking-widest text-[#68694C] mb-5">{name}</div><h3 className="text-xl font-semibold mb-3">{title}</h3><p className="text-sm leading-relaxed text-[#6C6255]">{desc}</p></motion.article>)}</div></div>
    </section>
    <section className="py-24 sm:py-32 text-center"><motion.div {...fade} className="editorial-container max-w-3xl"><h2 className="text-4xl sm:text-6xl tracking-tight font-semibold">The first step is here.</h2><p className="mt-5 text-[#6C6255]">Meet Bidnava and help shape what we build.</p><Link to="/bidnava#reserve" className="mt-8 inline-flex items-center gap-3 px-8 py-4 bg-[#29251F] text-[#FAF6EE] uppercase text-xs font-semibold tracking-wider">Reserve early access <ArrowRight size={16}/></Link></motion.div></section>
  </div>
}
