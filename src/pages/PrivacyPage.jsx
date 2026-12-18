import React from 'react';
import { Link } from 'react-router-dom';
export default function PrivacyPage(){return <div className="pt-36 pb-24"><section className="editorial-container max-w-4xl space-y-9"><h1 className="text-4xl sm:text-6xl tracking-tight font-semibold">Privacy.</h1><p className="text-[#6C6255]">This notice describes Bidnava's early-access reservation process.</p>{[
['Information we collect','The form asks for your name, company, business email, role, monthly tender volume, indicative price preference and consent. Do not submit tender documents, portal credentials or digital signatures at this stage.'],
['Why we collect it','We use this information to assess demand, contact interested businesses about Bidnava and arrange product demonstrations. The reservation does not create a paid account.'],
['How it is stored','Reservation records are held in KAMN’s access-restricted Supabase database. The website uses a server-side API for submissions. Public database access is disabled.'],
['Your choices','You can decide whether to reserve early access. If contacted, you can ask KAMN to stop contacting you or request access, correction or deletion of your reservation information by responding to that communication.']
].map(([title,desc])=><div key={title} className="space-y-3"><h2 className="text-2xl font-semibold">{title}</h2><p className="text-[#6C6255] leading-relaxed">{desc}</p></div>)}<Link className="inline-block text-sm font-semibold" to="/bidnava">← Return to Bidnava</Link></section></div>}
