'use client';
import React, {useEffect, useRef, useState} from 'react';

function Icon({type='arrow',size=20}) {return <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">{type==='arrow'?<><path d="M5 12h14"/><path d="m12 5 7 7-7 7"/></>:type==='server'?<><rect width="20" height="8" x="2" y="2" rx="2"/><rect width="20" height="8" x="2" y="14" rx="2"/><path d="M6 6h.01M6 18h.01"/></>:type==='database'?<><ellipse cx="12" cy="5" rx="9" ry="3"/><path d="M3 5V19A9 3 0 0 0 21 19V5M3 12A9 3 0 0 0 21 12"/></>:<><path d="M3 3v16a2 2 0 0 0 2 2h16"/><path d="m19 9-5 5-4-4-3 3"/></>}</svg>}
const vendors=['Shopify','WooCommerce','Magento','Wix Studio','Custom Code'];
function MigrationButtons(){
 const container=useRef(null), previous=useRef(''); const [index,setIndex]=useState(0),[visible,setVisible]=useState(false),[label,setLabel]=useState('Shopify');
 useEffect(()=>{const ob=new IntersectionObserver(([e])=>setVisible(e.isIntersecting),{rootMargin:'120px'});ob.observe(container.current);return()=>ob.disconnect()},[]);
 useEffect(()=>{if(!visible||matchMedia('(prefers-reduced-motion: reduce)').matches)return;const id=setInterval(()=>setIndex(n=>(n+1)%vendors.length),1800);return()=>clearInterval(id)},[visible]);
 useEffect(()=>{const target=vendors[index];if(matchMedia('(prefers-reduced-motion: reduce)').matches){setLabel(target);return}let frame=0,last=0,raf;const chars=previous.current.split(''),counters=[],random=(a,b)=>Math.floor(Math.random()*(b-a+1))+a;let revealed=0;function animate(time){raf=requestAnimationFrame(animate);if(time-last<1000/42)return;last=time;
 if(revealed<target.length){counters[revealed]=target[revealed]===' '?0:random(5,8);revealed++;}
 if(chars.length>target.length)chars.splice(target.length,1);if(chars.length<target.length)chars.push('');
 for(let n=0;n<2;n++){let p=random(revealed,chars.length-1);if(p>=revealed&&p<chars.length)counters[p]=5;}
 let out='';for(let p=0;p<Math.max(chars.length,revealed);p++){if(target[p]===' '){out+=' ';continue}if(counters[p]>0){out+=String.fromCharCode(random(65,125));counters[p]--;}else if(p<revealed)out+=target[p]||'';else out+=chars[p]||'';}
 setLabel(out);frame++;if(out===target||frame>35){setLabel(target);previous.current=target;cancelAnimationFrame(raf)}}raf=requestAnimationFrame(animate);return()=>cancelAnimationFrame(raf)},[index]);
 return <div ref={container} className="buttons"><a className="button primary" href="https://app.caartzee.com/developer/register" target="_blank" rel="noopener noreferrer">Migrate from<span className="vendor" aria-label={vendors[index]}>{label}</span><Icon size={12}/></a><a className="button" href="/contact-us">Talk to Partner Team<Icon size={12}/></a></div>
}
const features=[
  ['server','100% Free Developer Tooling','Candy CLI, Candy MCP, AI Skills, 46 official Candy UI sections, and @caartzee/storefront-sdk cost $0—no paid API subscriptions required.'],
  ['database','Recurring Partner Commissions','Earn ongoing monthly revenue on every merchant subscription you refer or onboard, with transparent ledger tracking, KYC, and payouts.'],
  ['chart','Agency Reseller Pricing','Access partner-only reseller plan pricing so your agency can bundle storefronts, combos, and retainers with predictable margins.']
];
const alternatives=[
  ['@caartzee/theme-sdk (npm)','Candy CLI, 46 native UI sections, Candy MCP, AI Skills & 21st.dev Bridge—install free via npx.','https://www.npmjs.com/package/@caartzee/theme-sdk'],
  ['@caartzee/storefront-sdk (npm)','Typed headless SDK + MCP for React, Next.js, Flutter & React Native apps powered by 99+ V2 APIs.','https://www.npmjs.com/package/@caartzee/storefront-sdk'],
  ['Candy VS Code Extension','Official .candy syntax highlighting, schema IntelliSense, snippets & diagnostics for VS Code & Cursor.','https://marketplace.visualstudio.com/items?itemName=AkhilJinu.candy-language-support']
];
export default function App(){return <main><section id="pricing" className="pricing-section"><div className="section-inner"><div className="intro"><h2>Developer economics that scale<br/><span>with your agency.</span></h2><div className="summary"><p>Build unlimited client storefronts with free tooling, transfer ownership cleanly, and grow recurring partner payouts.</p><a className="button pricing-link" href="https://app.caartzee.com/developer/terms" target="_blank" rel="noopener noreferrer">Partner Program Terms<Icon size={12}/></a></div></div><div className="features faded-rule">{features.map(([icon,title,description])=><article className="faded-rule" key={title}><Icon type={icon}/><div><h3>{title}</h3><p>{description}</p></div></article>)}</div><div className="switch faded-rule"><div><p className="switch-title">Build on<br/>Caartzee Studio</p><MigrationButtons/></div><div className="alternatives">{alternatives.map(([title,description,href])=><a key={title} href={href} target="_blank" rel="noopener noreferrer" className="alternative faded-rule"><span className="alternative-heading"><span>{title}</span><Icon size={16}/></span><span className="alternative-description">{description}</span></a>)}</div></div></div></section></main>}
