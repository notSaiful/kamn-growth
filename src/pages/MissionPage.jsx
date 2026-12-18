import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { principles, ProductFeature } from './HomePage';
export function ProductsPage(){return <div className="pt-28"><ProductFeature/></div>}
export default function MissionPage(){return <div className="pt-32 pb-24">
  <section className="editorial-container pb-16 border-b border-[#29251F]/15">
    <p className="text-xs font-semibold uppercase tracking-widest text-[#68694C] mb-5">Mission & vision</p>
    <h1 className="text-4xl sm:text-7xl font-semibold tracking-tight leading-tight max-w-4xl">Build capability.<br/><span className="text-[#68694C]">Serve humanity.</span></h1>
    <p className="mt-7 max-w-3xl text-lg text-[#6C6255] leading-relaxed">KAMN — Khilafah Ala Minhaj An-Nubuwwah — expresses our founder's long-term aspiration to advance justice, stewardship and human dignity through the ethical example of the Prophet ﷺ. Our work is grounded in peaceful, lawful enterprise and service, with accountability to the communities we serve.</p>
  </section>
  <section className="editorial-container py-16 grid md:grid-cols-2 gap-12 border-b border-[#29251F]/15">
    <div><h2 className="text-3xl sm:text-5xl font-semibold tracking-tight">The path forward.</h2><p className="mt-4 text-[#6C6255] leading-relaxed">We start with a single business. Knowledge creates capability; capability creates value; value funds productive assets and enduring human development.</p></div>
    <div className="space-y-3">{[['Today','Validate Bidnava, our sole active venture.'],['Tomorrow','Reinvest earned revenue in research, talent and useful technology.'],['Long term','Build responsible institutions that advance science, education and humanitarian development.']].map(([a,b])=><div key={a} className="bg-[#FAF6EE]/85 border border-[#29251F]/15 p-6"><h3 className="font-semibold text-xl mb-2">{a}</h3><p className="text-sm leading-relaxed text-[#6C6255]">{b}</p></div>)}</div>
  </section>
  <section className="editorial-container py-16"><h2 className="text-3xl sm:text-5xl font-semibold tracking-tight mb-9">Our standards.</h2><div className="grid md:grid-cols-3 gap-5">{principles.map(([name,title,desc])=><article key={name} className="bg-[#FAF6EE]/85 border border-[#29251F]/15 p-7"><p className="text-sm font-semibold text-[#68694C] mb-3">{name}</p><h3 className="font-semibold text-xl mb-3">{title}</h3><p className="text-sm text-[#6C6255] leading-relaxed">{desc}</p></article>)}</div><p className="mt-8 text-sm text-[#6C6255] max-w-3xl leading-relaxed">Our principles include halal income, fair contracts, lawful obligations, evidence-based decisions and independent accountability. Our long-term vision is an aspiration, not a claim of existing achievements.</p><Link to="/products" className="inline-flex mt-8 gap-3 items-center bg-[#29251F] text-[#FAF6EE] px-7 py-4 text-xs uppercase tracking-wider font-semibold">See our first venture <ArrowRight size={16}/></Link></section>
</div>}
