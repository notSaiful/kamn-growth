import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { principles, ProductFeature } from './HomePage';
export function ProductsPage(){return <div className="pt-28"><ProductFeature/></div>}
export default function MissionPage(){return <div className="pt-32 pb-24">
  <section className="editorial-container pb-16 border-b border-[#29251F]/15">
    <p className="text-xs font-semibold uppercase tracking-widest text-[#68694C] mb-5">Mission & vision</p>
    <h1 className="text-4xl sm:text-7xl font-semibold tracking-tight leading-tight max-w-4xl">Build a better future.<br/><span className="text-[#68694C]">Serve humanity.</span></h1>
    <p className="mt-7 max-w-3xl text-lg text-[#6C6255] leading-relaxed">Our mission is to build lasting technology businesses that expand opportunity and help people live with dignity. We aspire to reinvest future earnings in research, education and humanitarian service.</p>
  </section>
  <section className="editorial-container py-16 grid md:grid-cols-2 gap-12 border-b border-[#29251F]/15">
    <div><h2 className="text-3xl sm:text-5xl font-semibold tracking-tight">How we will get there.</h2><p className="mt-4 text-[#6C6255] leading-relaxed">Start with one useful product. Earn honestly. Reinvest in work that benefits people.</p></div>
    <div className="space-y-3">{[['Today','Test Bidnava with businesses that bid for contracts.'],['Tomorrow','Use future earnings to support research, talent and technology.'],['Long term','Support science, education and humanitarian work through lasting institutions.']].map(([a,b])=><div key={a} className="bg-[#FAF6EE]/85 border border-[#29251F]/15 p-6"><h3 className="font-semibold text-xl mb-2">{a}</h3><p className="text-sm leading-relaxed text-[#6C6255]">{b}</p></div>)}</div>
  </section>
  <section className="editorial-container py-16"><h2 className="text-3xl sm:text-5xl font-semibold tracking-tight mb-5">Our founding principles.</h2><p className="mb-9 max-w-3xl text-[#6C6255] leading-relaxed">Inspired by the Qur’an and authentic Sunnah, KAMN is founded on integrity, excellence and justice. We welcome and serve people of every faith and background.</p><div className="grid md:grid-cols-3 gap-5">{principles.map(([name,title,desc])=><article key={name} className="bg-[#FAF6EE]/85 border border-[#29251F]/15 p-7"><p className="text-sm font-semibold text-[#68694C] mb-3">{name}</p><h3 className="font-semibold text-xl mb-3">{title}</h3><p className="text-sm text-[#6C6255] leading-relaxed">{desc}</p></article>)}</div><p className="mt-8 text-sm text-[#6C6255] max-w-3xl leading-relaxed">We are committed to earning lawfully (halal), fair contracts, accountability and peaceful humanitarian service. Our ambitions are long-term; we are still at the beginning of that journey.</p><Link to="/products" className="inline-flex mt-8 gap-3 items-center bg-[#29251F] text-[#FAF6EE] px-7 py-4 text-xs uppercase tracking-wider font-semibold">See our first venture <ArrowRight size={16}/></Link></section>
</div>}
