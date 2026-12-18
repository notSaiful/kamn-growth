import React from 'react';
import { Link } from 'react-router-dom';
export default function TermsPage(){return <div className="pt-36 pb-24"><section className="editorial-container max-w-4xl space-y-9"><h1 className="text-4xl sm:text-6xl tracking-tight font-semibold">Early-access terms.</h1><p className="text-[#6C6255]">Bidnava is an upcoming product from KAMN.</p>{[
['Product demonstrations','The interactive concept uses fictional data and illustrates planned functionality. No live tender integration or automatic submission is available through the demonstration.'],
['Reservations','Early-access reservations are free and nonbinding. Indicative pricing is a measure of interest, not a purchase, subscription or promise of future availability. Final pricing and features may change.'],
['Tender decisions','The business remains responsible for verifying eligibility, commercial decisions, approvals and any actual tender submissions. No tender outcome is guaranteed.'],
['Future availability','We will communicate separate product terms before offering paid access.']
].map(([title,desc])=><div key={title} className="space-y-3"><h2 className="text-2xl font-semibold">{title}</h2><p className="text-[#6C6255] leading-relaxed">{desc}</p></div>)}<Link className="inline-block text-sm font-semibold" to="/bidnava">← Return to Bidnava</Link></section></div>}
