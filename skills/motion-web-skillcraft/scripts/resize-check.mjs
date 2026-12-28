// Does a page hold at every size, and while someone drags the window about as fast as they can?
// node resize-check.mjs http://localhost:8080/ [--shots folder] [--modules node_modules]     needs: npm i playwright-core
// A folder works in place of the address: node resize-check.mjs ./my-site
// --modules serves cdn.jsdelivr.net/npm/... from that folder, for work without a network. A page may set window.READY=true once its 3D has loaded.
import fs from 'fs';import path from 'path';import {launch,serve} from './lib.mjs';
let [url,...rest]=process.argv.slice(2);const opt=k=>{const i=rest.indexOf('--'+k);return i<0?'':rest[i+1]},shots=opt('shots'),mods=opt('modules');if(!url){console.log('Give the address of the page');process.exit(1)}
const srv=/^https?:/.test(url)?null:await serve(url);if(srv)url=srv.url;
if(shots)fs.mkdirSync(shots,{recursive:true});
const SIZES=[[320,568],[360,740],[390,844],[430,932],[540,720],[667,375],[768,1024],[844,390],[1024,768],[1280,720],[1440,900],[1920,1080],[2560,1300]];
const b=await launch(),bad=new Map(),say=(what,where)=>{if(!bad.has(what))bad.set(what,new Set());bad.get(what).add(where)};
const open=async(w,h,touch)=>{const p=await (await b.newContext({viewport:{width:w,height:h},hasTouch:!!touch})).newPage();p.on('pageerror',e=>say('error: '+e.message,w+' px'));
  if(mods)await p.route('https://cdn.jsdelivr.net/npm/**',r=>{const m=r.request().url().match(/npm\/((?:@[^/]+\/)?[^@/]+)@[^/]+\/(.*)/),f=m&&path.join(mods,m[1],m[2]);return f&&fs.existsSync(f)?r.fulfill({path:f,contentType:'text/javascript',headers:{'access-control-allow-origin':'*'}}):r.abort()});
  await p.goto(url);await p.waitForFunction(()=>window.READY!==false,null,{timeout:20000}).catch(()=>{});await p.waitForLoadState('networkidle',{timeout:15000}).catch(()=>{});await p.evaluate(()=>document.fonts.ready);await p.waitForTimeout(700);return p};
// what one size gets wrong, at the present scroll position
const look=()=>{const W=innerWidth,H=innerHeight,out=[],name=e=>`<${e.tagName.toLowerCase()}> "${(e.innerText||e.getAttribute('aria-label')||e.id||e.className||'').toString().trim().replace(/\s+/g,' ').slice(0,28)}"`,cs=getComputedStyle;
  if(document.documentElement.scrollWidth>W+1)out.push('the page scrolls sideways');
  const shown=e=>{for(let n=e;n&&n.nodeType===1;n=n.parentElement){const s=cs(n);if(s.visibility==='hidden'||s.display==='none'||+s.opacity<.05)return false}return true},moved=e=>{for(let n=e;n&&n!==document.body;n=n.parentElement)if(cs(n).transform!=='none'||cs(n).translate!=='none')return true;return false};
  const slider=e=>{for(let n=e.parentElement;n;n=n.parentElement)if(/auto|scroll/.test(cs(n).overflowX)&&n.scrollWidth>n.clientWidth+4&&n!==document.body&&n!==document.documentElement)return true;return false};
  for(const e of document.querySelectorAll('h1,h2,h3,h4,p,li,a,button,label,input,td,figcaption,span')){const r=e.getBoundingClientRect();if(!r.width||r.bottom<0||r.top>H||r.right<0||r.left>W+400||e.closest('[aria-hidden=true]')||!shown(e))continue;
    const own=[...e.childNodes].some(n=>n.nodeType===3&&n.data.trim());if(own&&!moved(e)&&!slider(e)){const g=document.createRange();g.selectNodeContents(e);const q=[...g.getClientRects()];if(q.some(c=>c.width>2&&(c.right>W+2||c.left<-2)))out.push('words run off the side: '+name(e))}
    if(own&&e.scrollWidth>e.clientWidth+3&&/hidden|clip/.test(cs(e).overflowX))out.push('words cut off: '+name(e));
    if(own&&W<700&&parseFloat(cs(e).fontSize)<13)out.push('text under 13 px: '+name(e));
    if(W<700&&e.matches('button,input,nav a,a[class]')&&!e.closest('p')&&(r.height<40||r.width<24))out.push(`hard to tap (${Math.round(r.width)}x${Math.round(r.height)}): `+name(e));
    if(W<700&&e.matches('input:not([type=range],[type=checkbox],[type=radio],[type=button],[type=submit]),select,textarea')&&parseFloat(cs(e).fontSize)<16)out.push('the phone will zoom into this field: '+name(e));
    if(own&&/^H[1-4]$/.test(e.tagName)){const t=[...e.childNodes].filter(n=>n.nodeType===3);for(const n of t)for(const m of n.data.matchAll(/\S{4,}/g)){const g=document.createRange();g.setStart(n,m.index);g.setEnd(n,m.index+m[0].length);const tops=new Set([...g.getClientRects()].map(c=>Math.round(c.top)));if(tops.size>1&&!/[-\u00ad]/.test(m[0]))out.push(`a word breaks in the middle: "${m[0]}"`)}}}
  for(const c of document.querySelectorAll('canvas')){const r=c.getBoundingClientRect();if(c.offsetWidth&&c.width&&!(c.width===300&&c.height===150)&&Math.abs(c.width/c.height-c.offsetWidth/c.offsetHeight)>.03*c.offsetWidth/c.offsetHeight&&!/contain|cover/.test(cs(c).objectFit))out.push('a canvas is stretched')}
  return out};
const stops=p=>p.evaluate(()=>{const n=document.documentElement.scrollHeight-innerHeight,k=Math.min(14,Math.max(1,Math.ceil(n/innerHeight)));return Array.from({length:k+1},(_,i)=>i/k)}),to=(p,f)=>p.evaluate(f=>scrollTo({top:f*(document.documentElement.scrollHeight-innerHeight),behavior:'instant'}),f);
// 1. every size, opened fresh, from top to bottom
const todo=[...SIZES],each=async()=>{for(let s;s=todo.shift();){const [w,h]=s,p=await open(w,h,w<900);for(const f of await stops(p)){await to(p,f);await p.waitForTimeout(260);for(const m of await p.evaluate(look))say(m,`${w}x${h}`);if(shots)await p.screenshot({path:path.join(shots,`${w}x${h}-${String(Math.round(f*100)).padStart(3,'0')}.jpg`),type:'jpeg',quality:70})}await p.context().close()}};
await Promise.all([each(),each(),each()]);
// 2. a storm of sizes in one open page: canvases may never go blank, and the end must equal a page opened at that size
const tiny=()=>{window.__blank=0;const t=document.createElement('canvas');t.width=t.height=12;const x=t.getContext('2d',{willReadFrequently:true}),full=c=>{x.clearRect(0,0,12,12);try{x.drawImage(c,0,0,12,12);return x.getImageData(0,0,12,12).data.some((v,i)=>i%4===3&&v>0)}catch{return true}},had=new WeakMap();
  // this observer is made after the page's own, so it sees each canvas as it is about to be painted
  window.__eye=new ResizeObserver(l=>{for(const {target:c} of l){const r=c.getBoundingClientRect();if(r.bottom<0||r.top>innerHeight)continue;const now=full(c);if(had.get(c)&&!now)window.__blank++;}});
  (function see(){for(const c of document.querySelectorAll('canvas'))if(!had.get(c)&&full(c))had.set(c,true);requestAnimationFrame(see)})();for(const c of document.querySelectorAll('canvas'))window.__eye.observe(c)};
const p=await open(1280,720),END=[[390,844],[1280,720],[820,1180]],cmp=await b.newPage();
const diff=(a,c)=>cmp.evaluate(async([a,c])=>{const g=async s=>{const i=new Image();i.src='data:image/png;base64,'+s;await i.decode();const k=document.createElement('canvas');k.width=k.height=64;const x=k.getContext('2d');x.drawImage(i,0,0,64,64);return x.getImageData(0,0,64,64).data};const A=await g(a),C=await g(c);let n=0;for(let i=0;i<A.length;i+=4)if(Math.abs(A[i]-C[i])+Math.abs(A[i+1]-C[i+1])+Math.abs(A[i+2]-C[i+2])>70)n++;return n/4096},[a.toString('base64'),c.toString('base64')]);
await p.evaluate(tiny);await p.waitForTimeout(200);let steps=0,seed=7;const rnd=()=>(seed=(seed*16807)%2147483647)/2147483647;
for(const f of [0,.2,.4,.6,.8,1]){await to(p,f);await p.waitForTimeout(150);for(let i=0;i<14;i++){await p.setViewportSize({width:Math.round(320+rnd()*1500),height:Math.round(380+rnd()*700)});steps++}}
const blank=await p.evaluate(()=>window.__blank);if(blank)say(`a canvas goes blank for a moment while resizing (${blank} times in ${steps} steps)`,'while dragging');
for(const [w,h] of END){await p.setViewportSize({width:w,height:h});const q=await open(w,h);await p.waitForTimeout(500);
  const L=p=>p.evaluate(()=>document.documentElement.scrollHeight),a=await L(p),c=await L(q);if(Math.abs(a-c)>4)say(`the page ends ${a-c} px longer or shorter than when opened fresh`,`after dragging to ${w}x${h}`);
  for(const f of [0,.17,.34,.5,.67,.84,1]){await to(p,f);await to(q,f);for(const x of [p,q])await x.evaluate(()=>new Promise(r=>{let n=0,t=performance.now();const f=()=>++n<70&&performance.now()-t<6000?requestAnimationFrame(f):r();f()}));const [s,t]=[await p.screenshot(),await q.screenshot()],d=await diff(s,t);if(d>.04){say(`looks different from a page opened at that size (${Math.round(d*100)}% of the picture)`,`${w}x${h} at ${Math.round(f*100)}%`);if(shots){fs.writeFileSync(path.join(shots,`drag-${w}-${Math.round(f*100)}-dragged.png`),s);fs.writeFileSync(path.join(shots,`drag-${w}-${Math.round(f*100)}-fresh.png`),t)}}}
  await q.context().close()}
// 3. keep the reader's place: what they were reading stays on screen when the width changes
await p.setViewportSize({width:1280,height:800});await p.waitForTimeout(500);for(const f of [.3,.6,.85]){await to(p,f);await p.waitForTimeout(400);const ok=await p.evaluate(()=>{let e=document.elementsFromPoint(innerWidth/2,innerHeight/2).find(x=>x.closest('section,article,footer,header'))?.closest('section,article,footer,header');window.__here=e;if(!e)return false;const r=e.getBoundingClientRect();return r.top<innerHeight*.5&&r.bottom>innerHeight*.5});if(!ok)continue;
  for(const [w,h] of [[1000,800],[700,800],[390,844],[844,390],[390,844]]){await p.setViewportSize({width:w,height:h});await p.waitForTimeout(40)}await p.waitForTimeout(250);if(!await p.evaluate(()=>{const r=window.__here.getBoundingClientRect();return r.top<innerHeight&&r.bottom>0}))say('the reader loses their place when the width changes or the phone turns',`at ${Math.round(f*100)}%`);await p.setViewportSize({width:1280,height:800});await p.waitForTimeout(500)}
await b.close();srv?.close();for(const [m,w] of bad)console.log(`- ${m}\n    ${[...w].slice(0,8).join(', ')}${w.size>8?` and ${w.size-8} more`:''}`);
console.log(bad.size?`${bad.size} things to look at`:`Holds at ${SIZES.length} sizes and through ${steps} fast size changes`);
