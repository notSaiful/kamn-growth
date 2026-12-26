import {createClient} from '@supabase/supabase-js';
import nodemailer from 'nodemailer';

export function validateReservation(input){
  if(!input||typeof input!=='object'||Array.isArray(input)) return null;
  const clean=(v,max)=>typeof v==='string'?v.trim().slice(0,max):'';
  const name=clean(input.name,100),company=clean(input.company,140),email=clean(input.email,254).toLowerCase();
  const role=clean(input.role,50)||'Not provided',volume=clean(input.volume,20)||'Not provided',plan=clean(input.plan,20);
  if(name.length<2||company.length<2||!/^\S+@\S+\.\S+$/.test(email)||!['Owner / Director','Tender manager','Procurement / Sales','Other','Not provided'].includes(role)||!['1–5','6–15','16–50','50+','Not provided'].includes(volume)||!['4999','9999','unsure'].includes(plan)||input.intent!=='yes'||input.consent!=='yes'||input.website_check) return null;
  return {name,company,email,role,monthly_bids:volume,indicative_plan:plan,nonbinding_intent:true,contact_consent:true,consent_at:new Date().toISOString(),consent_version:input.role&&input.volume?'2026-12-17-v1':'2026-12-26-v2'};
}
// Only the verified KAMN mailbox receives alerts. No customer data in logs.
async function notifyReservation(row) {
  const password=process.env.BIDNAVA_SMTP_PASSWORD;
  if(!password) { console.warn('[bidnava] Reservation alert not configured'); return false; }
  const transport=nodemailer.createTransport({
    host:'smtp.hostinger.com',port:465,secure:true,
    auth:{user:'contact@kamn.in',pass:password},
    connectionTimeout:5000,greetingTimeout:5000,socketTimeout:5000
  });
  try {
    const info=await transport.sendMail({
      from:'Bidnava Reservations <contact@kamn.in>',
      to:'contact@kamn.in',subject:'Bidnava: new early-access reservation',
      text:['A new nonbinding reservation was saved.', 'Reservation ID: '+row.id,
        'Company: '+row.company,'Name: '+row.name,'Email: '+row.email,
        'Indicative monthly plan: '+(row.indicative_plan==='unsure'?'Undecided':'INR '+row.indicative_plan),
        'No charge or paid commitment.'].join('\n')
    });
    const accepted=Array.isArray(info.accepted)&&info.accepted.includes('contact@kamn.in');
    if(!accepted) console.warn('[bidnava] Reservation alert not accepted');
    return accepted;
  } catch { console.warn('[bidnava] Reservation alert failed; database row retained'); return false; }
  finally { transport.close(); }
}

export default async function handler(req,res){
  res.setHeader('Cache-Control','no-store');
  if(req.method!=='POST') return res.status(405).json({error:'Method not allowed.'});
  let input;
  try{input=typeof req.body==='string'?JSON.parse(req.body):req.body;}catch{return res.status(400).json({error:'Invalid request.'});}
  const payload=validateReservation(input);
  if(!payload) return res.status(400).json({error:'Please complete all required fields and consent.'});
  const url=process.env.BIDNAVA_SUPABASE_URL;
  const key=process.env.BIDNAVA_SUPABASE_SECRET_KEY;
  if(!url||!key)return res.status(503).json({error:'Early access registration is not yet connected. Please check back later.'});
  try{
    const db=createClient(url,key,{auth:{persistSession:false,autoRefreshToken:false}});
    const {data:inserted,error}=await db.from('bidnava_reservations').upsert(payload,{onConflict:'email,company',ignoreDuplicates:true}).select('id').maybeSingle();
    if(error) return res.status(503).json({error:'We could not record your reservation. Please try again later.'});
    // Verify persisted data using the server-only database client. Never expose row contents.
    const {data:stored,error:readError}=await db.from('bidnava_reservations')
      .select('id,name,company,email,indicative_plan').eq('email',payload.email).eq('company',payload.company).maybeSingle();
    if(readError||!stored?.id) return res.status(503).json({error:'We could not confirm your reservation. Please try again later.'});
    if(inserted?.id) await notifyReservation(stored);
    return res.status(200).json({success:true});
  }catch{return res.status(503).json({error:'We could not record your reservation. Please try again later.'});}
}
