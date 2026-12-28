// Run on a finished page, in the browser console or with page.evaluate. Each result is something to look at, not a verdict.
(()=>{const q=(s,r=document)=>[...r.querySelectorAll(s)].filter(e=>e.getClientRects().length),cs=e=>getComputedStyle(e),txt=e=>e.innerText.trim(),box=e=>e.getBoundingClientRect(),out=[],say=(bad,what)=>bad&&out.push(what);
const h1=q('h1')[0],hero=h1?.closest('section,header')||document.body,H=innerHeight,W=innerWidth,filled=e=>{const s=cs(e);return s.backgroundColor!=='rgba(0, 0, 0, 0)'||parseFloat(s.borderTopWidth)>0};
say(q('h1,h2,h1 *,h2 *').some(e=>cs(e).webkitBackgroundClip==='text'),'gradient text');
say(h1&&q('*',h1).some(e=>cs(e).color!==cs(h1).color&&cs(e).fontWeight===cs(h1).fontWeight),'one headline phrase just recoloured');
say(q('h1,h2').filter(h=>{const p=h.previousElementSibling;return p&&txt(p).length>0&&txt(p).length<40&&parseFloat(cs(p).fontSize)<=15}).length>0,'small label above a heading');
say(q('div,ul').some(p=>{const k=[...p.children].filter(e=>e.getClientRects().length);return k.length===3&&k.every(e=>filled(e)&&parseFloat(cs(e).borderTopLeftRadius)>5&&Math.abs(box(e).width-box(k[0]).width)<2&&txt(e).split(/\s+/).length<40)}),'three matching cards');
say(q('*',hero).some(e=>cs(e).position==='absolute'&&filled(e)&&parseFloat(cs(e).borderTopLeftRadius)>5&&txt(e)&&txt(e).length<30),'badge floating on the hero picture');
say(q('a,button',hero).filter(e=>filled(e)&&!e.closest('nav')&&txt(e).length>2&&box(e).top+scrollY<H).length>1,'more than one button in the hero');
say(q('body,section,header,main').some(e=>/gradient/.test(cs(e).backgroundImage)&&box(e).width*Math.min(box(e).height,H)>W*H*.4),'large decorative gradient');
say(q('*').filter(e=>cs(e).backdropFilter!=='none').length>1,'glass panels');
say(q('nav a').filter(e=>/^(home|about( us)?|services|products|features|pricing|contact( us)?|testimonials)$/i.test(txt(e))).length>2,'menu that would fit any site');
say(!q('img,svg,canvas,video').some(e=>{const r=box(e),w=Math.min(r.right,W)-Math.max(r.left,0),h=Math.min(r.bottom,H)-Math.max(r.top,0);return w>0&&h>0&&w*h>W*H*.25}),'no picture fills a quarter of the first screen');
say(h1&&/^"?(inter|roboto|arial|helvetica|system-ui|-apple-system|poppins|times)/i.test(cs(h1).fontFamily),'default headline font');
say(q('h1,h2,h3,li,button').some(e=>/\p{Extended_Pictographic}/u.test(txt(e))),'emoji as decoration');
const m=document.body.innerText.match(/unleash|elevate|seamless|cutting[- ]edge|next level|unlock|empower|supercharge|game[- ]chang\w+|effortless\w*|transform your|full potential|more than just|crafted with|passion\w*|discover the|experience the|where \w+ meets \w+|perfect(ly)? (blend|crafted)/gi);
say(m,'stock phrases: '+[...new Set((m||[]).map(x=>x.toLowerCase()))].join(', '));
return out})()
