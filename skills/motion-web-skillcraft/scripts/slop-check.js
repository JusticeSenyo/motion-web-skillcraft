// Run on a finished page, in the browser console or with page.evaluate. Each result is something to look at, not a verdict.
(()=>{const q=(s,r=document)=>[...r.querySelectorAll(s)].filter(e=>e.getClientRects().length),cs=e=>getComputedStyle(e),txt=e=>e.innerText.trim(),box=e=>e.getBoundingClientRect(),out=[],say=(bad,what)=>bad&&out.push(what);
const h1=q('h1')[0],hero=h1?.closest('section,header')||document.body,H=innerHeight,W=innerWidth,filled=e=>{const s=cs(e);return s.backgroundColor!=='rgba(0, 0, 0, 0)'||parseFloat(s.borderTopWidth)>0};
say(q('h1,h2,h1 *,h2 *').some(e=>cs(e).webkitBackgroundClip==='text'),'gradient text');
const same=(a,b)=>cs(a).color===cs(b).color&&+cs(a).opacity===+cs(b).opacity,inside=h=>q('*',h).filter(e=>[...e.childNodes].some(n=>n.nodeType===3&&n.data.trim())&&!e.matches('a,button')&&txt(e)!==txt(h));
const heads=q('h1,h2,h3');say(heads.some(h=>inside(h).some(e=>(cs(e).fontStyle==='normal')!==(cs(h).fontStyle==='normal'))),'a heading half upright, half italic');
say(heads.some(h=>inside(h).some(e=>!same(e,h))),'a heading in two colours');
say(heads.some(h=>inside(h).some(e=>cs(e).fontFamily!==cs(h).fontFamily)),'a heading in two typefaces');
say(heads.some(h=>{const n=h.nextElementSibling;return n&&txt(n)&&parseFloat(cs(n).fontSize)>=parseFloat(cs(h).fontSize)*.7&&parseFloat(cs(n).fontSize)>=28&&(!same(n,h)||cs(n).fontStyle!==cs(h).fontStyle)}),'a second big line in another colour or in italics');
say(q('h1,h2').filter(h=>{const p=h.previousElementSibling;return p&&txt(p).length>0&&txt(p).length<40&&parseFloat(cs(p).fontSize)<=15}).length>0,'small label above a heading');
say(q('div,ul').some(p=>{const k=[...p.children].filter(e=>e.getClientRects().length);return k.length===3&&k.every(e=>filled(e)&&parseFloat(cs(e).borderTopLeftRadius)>5&&Math.abs(box(e).width-box(k[0]).width)<2&&txt(e).split(/\s+/).length<40)}),'three matching cards');
say(q('*',hero).some(e=>cs(e).position==='absolute'&&filled(e)&&parseFloat(cs(e).borderTopLeftRadius)>5&&txt(e)&&txt(e).length<30),'badge floating on the hero picture');
say(q('a,button',hero).filter(e=>filled(e)&&!e.closest('nav')&&txt(e).length>2&&box(e).top+scrollY<H).length>1,'more than one button in the hero');
say(q('body,section,header,main').some(e=>/gradient/.test(cs(e).backgroundImage)&&box(e).width*Math.min(box(e).height,H)>W*H*.4),'large decorative gradient');
say(q('*').filter(e=>cs(e).backdropFilter!=='none').length>1,'glass panels');
say(q('nav a').filter(e=>/^(home|about( us)?|services|products|features|pricing|contact( us)?|testimonials)$/i.test(txt(e))).length>2,'menu that would fit any site');
say(!q('img,svg,canvas,video').some(e=>{const r=box(e),w=Math.min(r.right,W)-Math.max(r.left,0),h=Math.min(r.bottom,H)-Math.max(r.top,0);return w>0&&h>0&&w*h>W*H*.25}),'no picture fills a quarter of the first screen');
say(h1&&/^"?(inter|open sans|lato|raleway|manrope|plus jakarta|dm sans|roboto|arial|helvetica|system-ui|-apple-system|poppins|times|space grotesk|instrument serif|playfair|fraunces|dm serif|montserrat|syne|outfit|sora|geist|bebas|cormorant)/i.test(cs(h1).fontFamily),'worn-out headline font: '+(h1?cs(h1).fontFamily.split(',')[0]:''));
say(q('h1,h2,h3,li,button').some(e=>/\p{Extended_Pictographic}/u.test(txt(e))),'emoji as decoration');
const m=document.body.innerText.match(/unleash|elevate|seamless|cutting[- ]edge|next level|unlock|empower|supercharge|game[- ]chang\w+|effortless\w*|transform your|full potential|more than just|crafted with|passion\w*|discover the|experience the|where \w+ meets \w+|perfect(ly)? (blend|crafted)/gi);
say(m,'stock phrases: '+[...new Set((m||[]).map(x=>x.toLowerCase()))].join(', '));
return out})()
