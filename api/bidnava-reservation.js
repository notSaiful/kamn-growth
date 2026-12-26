import {createClient} from '@supabase/supabase-js';

export function validateReservation(input){
  if(!input||typeof input!=='object'||Array.isArray(input)) return null;
  const clean=(v,max)=>typeof v==='string'?v.trim().slice(0,max):'';
  const name=clean(input.name,100),company=clean(input.company,140),email=clean(input.email,254).toLowerCase();
  const role=clean(input.role,50)||'Not provided',volume=clean(input.volume,20)||'Not provided',plan=clean(input.plan,20);
  if(name.length<2||company.length<2||!/^\S+@\S+\.\S+$/.test(email)||!['Owner / Director','Tender manager','Procurement / Sales','Other','Not provided'].includes(role)||!['1–5','6–15','16–50','50+','Not provided'].includes(volume)||!['4999','9999','unsure'].includes(plan)||input.intent!=='yes'||input.consent!=='yes'||input.website_check) return null;
  return {name,company,email,role,monthly_bids:volume,indicative_plan:plan,nonbinding_intent:true,contact_consent:true,consent_at:new Date().toISOString(),consent_version:input.role&&input.volume?'2026-12-17-v1':'2026-12-26-v2'};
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
    const {error}=await db.from('bidnava_reservations').upsert(payload,{onConflict:'email,company',ignoreDuplicates:true});
    if(error) return res.status(503).json({error:'We could not record your reservation. Please try again later.'});
    return res.status(200).json({success:true});
  }catch{return res.status(503).json({error:'We could not record your reservation. Please try again later.'});}
}
