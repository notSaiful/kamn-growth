import React,{useEffect,useRef,useState} from 'react';
import {ArrowDown,ArrowRight,Check,FileText,Search,ShieldCheck,ScanLine,Pause,Play,LockKeyhole,CheckCircle2,Sparkles,Calculator,FolderCheck} from 'lucide-react';

const stories=[
 {title:'Find your next opportunity.',short:'Discover',detail:'Relevant bids, not endless search.',icon:Search,query:'Find industrial pump tenders in India.',logs:['Reading example tender notices','Matching product categories','Ranking by business fit'],rows:[['Industrial pumps','GeM · Example tender','₹24.8 lakh'],['Water supply equipment','CPPP · Example tender','₹18.2 lakh'],['Motor assemblies','IREPS · Example tender','₹12.5 lakh']]},
 {title:'Know if you qualify.',short:'Qualify',detail:'See the requirements and the evidence.',icon:ShieldCheck,query:'Check the pump tender against our profile.',logs:['Reading tender requirements','Checking company records','Flagging missing documents'],rows:[['Company registration','Evidence: registration.pdf','Verified'],['Annual turnover','Evidence: accounts.pdf','Verified'],['OEM authorization','No matching document','Review']]},
 {title:'Let the paperwork assemble.',short:'Prepare',detail:'Draft a bid with evidence-linked fields.',icon:FileText,query:'Prepare the technical bid package.',logs:['Extracting technical specifications','Drafting annexures','Assembling the bid checklist'],rows:[['Technical bid','12 fields · draft','Ready'],['Company profile','8 fields · draft','Ready'],['Authorization letter','Owner review needed','Review']]},
 {title:'Make your price work.',short:'Price',detail:'Explore the numbers. Decide yourself.',icon:Calculator,query:'Compare the offer with our estimated costs.',logs:['Reading illustrative cost inputs','Calculating gross margin','Preparing commercial review'],rows:[['Direct costs','Illustrative input','₹18.0 lakh'],['Example offer','Owner decides','₹21.6 lakh'],['Gross margin','Before overhead','16.7%']]},
 {title:'Stay in control.',short:'Review',detail:'Your team approves the final submission.',icon:FolderCheck,query:'What do we need before submission?',logs:['Checking package completeness','Preparing approval task','Awaiting authorized reviewer'],rows:[['Technical package','Draft prepared','Ready'],['Commercial offer','Owner approval needed','Review'],['Submission','Authorized person only','Pending']]}
];

export function SignalField({paused}){
 const canvas=useRef(null), wrap=useRef(null);
 useEffect(()=>{
  const c=canvas.current, el=wrap.current;if(!c||!el)return;
  const ctx=c.getContext('2d');if(!ctx)return;
  let w=1,h=1,frame=0,vis=true,mouse={x:.5,y:.5,live:false},fade=0;
  const reduced=window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const count=window.innerWidth<650?1050:2500;
  // Stable golden-angle samples on a folded, flowing ribbon.
  const outline=[[-.63,-.9,.22,-.9],[.22,-.9,.63,-.49],[.63,-.49,.63,.9],[.63,.9,-.63,.9],[-.63,.9,-.63,-.9],[.22,-.9,.22,-.49],[.22,-.49,.63,-.49],[-.40,-.16,.37,-.16],[-.40,.11,.37,.11],[-.40,.38,.20,.38]];
  const check=[[-.58,.03,-.15,.48],[-.15,.48,.68,-.46]];
  const rng=n=>{const v=Math.sin(n*127.1+311.7)*43758.5453;return v-Math.floor(v)};
  const target=(segments,i,thick)=>{const lengths=segments.map(s=>Math.hypot(s[2]-s[0],s[3]-s[1])),sum=lengths.reduce((a,b)=>a+b,0);let d=rng(i+23)*sum,k=0;while(k<lengths.length-1&&d>lengths[k]){d-=lengths[k++]}const s=segments[k],u=d/lengths[k],j=(rng(i*3+16)-.5)*thick;return [s[0]+(s[2]-s[0])*u+j,s[1]+(s[3]-s[1])*u+(rng(i*3+19)-.5)*thick]};
  const pts=Array.from({length:count},(_,i)=>({a:i*2.39996323,z:1-2*(i+.5)/count,r:Math.sqrt(1-Math.pow(1-2*(i+.5)/count,2)),j:rng(i+3),doc:target(outline,i,.05),check:target(check,i,.18)}));
  const ease=x=>{const a=Math.max(0,Math.min(1,x));return a*a*(3-2*a)};
  let origin=null;
  const resize=()=>{const b=el.getBoundingClientRect();w=b.width;h=b.height;const dpi=Math.min(window.devicePixelRatio||1,1.7);c.width=w*dpi;c.height=h*dpi;ctx.setTransform(dpi,0,0,dpi,0,0);if(paused||reduced)draw(0)};
  const mousemove=e=>{const b=el.getBoundingClientRect();mouse={x:(e.clientX-b.left)/b.width,y:(e.clientY-b.top)/b.height,live:true}};
  const leave=()=>{mouse.live=false};
  const draw=(ms)=>{
   if(!vis)return;
   if(origin===null)origin=ms;const elapsed=(paused||reduced)?0:(ms-origin)/1000;const t=elapsed*.32;const cycle=elapsed%15;const docMix=ease((cycle-3)/1.6)*(1-ease((cycle-8)/1.5));const checkMix=ease((cycle-8)/1.5)*(1-ease((cycle-13)/2));fade+=(Number(mouse.live)-fade)*.035;
   ctx.clearRect(0,0,w,h);
   const cx=w*.55,cy=h*.48,R=Math.min(w*.43,h*.43),theta=t*.57+.25+fade*(mouse.x-.5)*.45,phi=-.29+fade*(mouse.y-.5)*.4;
   const ca=Math.cos(theta),sa=Math.sin(theta),cp=Math.cos(phi),sp=Math.sin(phi);
   for(const p of pts){
    const a=p.a+t*.19,rad=p.r;
    let x=rad*Math.cos(a),y=p.z,z=rad*Math.sin(a);
    // Fold the surface into nested lobes, rather than a flat particle circle.
    const fold=1+.20*Math.sin(p.a*1.4+p.z*7+t*1.4);
    x*=fold;y*=.82;z*=fold;
    const xx=x*ca+z*sa,zz=z*ca-x*sa;
    const yy=y*cp-zz*sp,depth=y*sp+zz*cp;
    const psp=1.12/(1.7-depth*.38);
    const x0=xx*psp,y0=yy*psp;
    const wobble=Math.sin(p.a+t*3)*.018;
    const px=cx+R*(x0*(1-docMix-checkMix)+p.doc[0]*docMix+p.check[0]*checkMix+wobble);
    const py=cy+R*(y0*(1-docMix-checkMix)+p.doc[1]*docMix+p.check[1]*checkMix+wobble);
    const dx=px-w*mouse.x,dy=py-h*mouse.y,d2=dx*dx+dy*dy;
    const rep=fade*Math.exp(-d2/8500)*.32;
    const alpha=.25+(.45*(depth+1)/2)+p.j*.18;
    ctx.fillStyle=depth>.28?'rgba(255,222,184,'+alpha+')':'rgba(255,115,60,'+alpha+')';
    ctx.beginPath();ctx.ellipse(px+dx*rep,py+dy*rep,.92+psp*.46, .72+psp*.30,0,0,Math.PI*2);ctx.fill();
   }
   if(!paused&&!reduced)frame=requestAnimationFrame(draw);
  };
  const io=new IntersectionObserver(([e])=>{vis=e.isIntersecting;cancelAnimationFrame(frame);if(vis){if(paused||reduced)draw(0);else frame=requestAnimationFrame(draw)}},{threshold:0});
  const ro=new ResizeObserver(resize);ro.observe(el);io.observe(el);el.addEventListener('pointermove',mousemove);el.addEventListener('pointerleave',leave);resize();
  if(!paused&&!reduced)frame=requestAnimationFrame(draw);
  return()=>{cancelAnimationFrame(frame);io.disconnect();ro.disconnect();el.removeEventListener('pointermove',mousemove);el.removeEventListener('pointerleave',leave)};
 },[paused]);
 return <div className="bn-signal-field" ref={wrap}><canvas ref={canvas} aria-hidden="true"/><div className="bn-signal-ring"/><div className="bn-signal-ring bn-ring-two"/><div className="bn-signal-ring bn-ring-three"/></div>
}

export function CinemaHero({paused}){
 return <section className="bn-cinema-hero">
 <div className="bn-cinema-backdrop" aria-hidden="true"/>
 <div className="bn-container bn-cinema-grid">
  <div className="bn-cinema-copy"><div className="bn-cinema-kicker"><span className="bn-dot"/> Introducing Bidnava by KAMN</div>
  <h1><span>More bids.</span><span>Less <em>busywork.</em></span></h1>
  <p>Discover, prepare and manage tenders with AI.</p>
  <div className="bn-cinema-actions"><a className="bn-btn" href="#reserve">Reserve early access <ArrowRight size={18}/></a><a className="bn-cinema-secondary" href="#workflow"><Play size={15}/> See it work</a></div>
  <small>Free reservation · No payment required</small></div>
  <div className="bn-signal-stage">
   <SignalField paused={paused}/><div className="bn-signal-grid" aria-hidden="true"/><div className="bn-signal-top"><span>AGENT WORKSPACE</span><span><i/> DEMO</span></div>
   <div className="bn-signal-card bn-signal-one"><div className="bn-signal-icon"><Search size={19}/></div><div><small>Opportunity found</small><b>Industrial pumps</b><span>GeM · Example notice</span></div><span className="bn-signal-check"><Check size={14}/></span></div>
   <div className="bn-signal-card bn-signal-two"><div className="bn-signal-icon"><ScanLine size={19}/></div><div><small>Eligibility checked</small><b>2 of 3 verified</b><span>One item needs review</span></div></div>
   <div className="bn-signal-card bn-signal-three"><div className="bn-signal-icon"><FileText size={19}/></div><div><small>Bid package</small><b>Draft assembled</b><span>Ready for your review</span></div><span className="bn-signal-check"><Check size={14}/></span></div>
   <div className="bn-signal-caption"><span className="bn-dot"/> Illustrative AI workflow</div>
  </div>
 </div>
 <a className="bn-cinema-scroll" href="#workflow"><ArrowDown size={16}/> Explore the workflow</a>
 </section>
}

export function CinemaStory({paused,setPaused}){
 const ref=useRef(null),[active,setActive]=useState(0),[phase,setPhase]=useState(0),[approving,setApproving]=useState(false);const s=stories[active];
 useEffect(()=>{setPhase(0);setApproving(false);if(paused)return;const t1=setTimeout(()=>setPhase(1),550),t2=setTimeout(()=>setPhase(2),1250),t3=setTimeout(()=>setPhase(3),2100);return()=>[t1,t2,t3].forEach(clearTimeout)},[active,paused]);
 useEffect(()=>{
  const section=ref.current;if(!section)return;
  let raf=0;const media=window.matchMedia('(min-width: 850px) and (prefers-reduced-motion: no-preference)');
  const update=()=>{raf=0;if(!media.matches)return;const rect=section.getBoundingClientRect(),distance=section.offsetHeight-window.innerHeight;const progress=Math.max(0,Math.min(.999,(-rect.top+80)/Math.max(1,distance)));if(rect.bottom>80&&rect.top<80)setActive(Math.floor(progress*stories.length));};
  const listener=()=>{if(!raf)raf=requestAnimationFrame(update)};window.addEventListener('scroll',listener,{passive:true});window.addEventListener('resize',listener);update();return()=>{cancelAnimationFrame(raf);window.removeEventListener('scroll',listener);window.removeEventListener('resize',listener)};
 },[paused]);
 function select(i){setActive(i);const el=ref.current;if(window.matchMedia('(min-width: 850px) and (prefers-reduced-motion: no-preference)').matches){const top=el.getBoundingClientRect().top+window.scrollY;const d=el.offsetHeight-window.innerHeight;window.scrollTo({top:top-80+(i+.15)*d/stories.length,behavior:paused?'instant':'smooth'})}}
 const reveal=paused?3:phase;
 return <section ref={ref} className="bn-story" id="workflow">
  <div className="bn-story-sticky"><div className="bn-container">
   <div className="bn-story-header"><div><h2>From notice to <em>bid-ready.</em></h2><p>Interactive concept demonstration</p></div><button onClick={()=>setPaused(!paused)} className="bn-motion-control" aria-label={paused?'Resume motion':'Pause motion'}>{paused?<Play size={15}/>:<Pause size={15}/>} {paused?'Resume':'Pause'}</button></div>
   <div className="bn-story-tabs" role="group" aria-label="Workflow steps">{stories.map((st,i)=><button key={st.short} className={active===i?'current':''} aria-pressed={active===i} onClick={()=>select(i)}><span className="bn-story-step">{active>i?<Check size={14}/>:String(i+1).padStart(2,'0')}</span>{st.short}<span className="bn-story-tab-line"/></button>)}</div>
   <div className="bn-story-grid"><div className="bn-story-text" key={s.short}><div className="bn-story-icon"><s.icon size={27}/></div><h3>{s.title}</h3><p>{s.detail}</p><button onClick={()=>select((active+1)%stories.length)} className="bn-story-next">{active===stories.length-1?'Replay workflow':'Next step'} <ArrowRight size={16}/></button></div>
   <div className="bn-story-app">
    <div className="bn-story-app-top"><span className="bn-app-dots"><i/><i/><i/></span><span>Bidnava / Workspace</span><span className="bn-sim-label">SIMULATION</span></div>
    <div className="bn-story-app-grid" key={s.short}>
     <div className="bn-story-chat"><div className="bn-story-chat-label"><Sparkles size={14}/> Bidnava assistant</div><div className="bn-story-prompt">{s.query}</div><div className="bn-story-thinking">{s.logs.map((l,i)=><div className={reveal>i?'done':reveal===i?'processing':'pending'} key={l}><span>{reveal>i?<Check size={11}/>:<span className="bn-mini-dot"/>}</span>{l}</div>)}</div><div className="bn-chat-answer">{reveal===3?'Example analysis ready.':'Preparing example analysis…'}</div></div>
     <div className="bn-story-result"><div className="bn-story-result-top"><s.icon size={17}/><b>{s.short==='Review'?'Final review':s.short+' summary'}</b></div>{s.rows.map((r,i)=><div className={'bn-story-result-row '+(reveal>i?'shown':'')} key={r[0]}><FileText size={17}/><div><b>{r[0]}</b><small>{r[1]}</small></div><span>{r[2]}</span></div>)}{active===4&&reveal===3?<button className="bn-demo-approval" onClick={()=>setApproving(true)} disabled={approving}>{approving?<CheckCircle2 size={15}/>:<LockKeyhole size={15}/>} {approving?'Demo approval recorded':'Approve demo package'}</button>:<div className="bn-story-source"><ShieldCheck size={14}/> {active===1?'Source records shown above':'Authorized review before submission'}</div>}</div>
    </div>
   </div></div>
   <div className="bn-story-footer"><span>Illustrative data · No live tenders or submissions</span><span>{active+1} / {stories.length}</span></div>
  </div></div>
 </section>
}
