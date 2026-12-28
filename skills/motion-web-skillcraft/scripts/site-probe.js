// Paste into a live page's console, or run with a browser tool. Returns one short line of design facts (under 1,000 characters).
(()=>{const cs=e=>getComputedStyle(e),W=innerWidth,H=innerHeight,all=[...document.querySelectorAll('body *')].filter(e=>e.getClientRects().length).slice(0,6000);
const top=(m,n)=>Object.entries(m).sort((a,b)=>b[1]-a[1]).slice(0,n).map(x=>x[0]).join(', '),add=(m,k,v)=>{m[k]=(m[k]||0)+v},type={},ground={},move={};
const hex=c=>{const n=c.match(/[\d.]+/g);return n&&(n[3]===undefined||+n[3]>.5)?'#'+n.slice(0,3).map(x=>Math.round(x).toString(16).padStart(2,'0')).join(''):''};
let sticky=0,pic=['none',0],head=null;
for(const e of all){const s=cs(e),r=e.getBoundingClientRect(),size=parseFloat(s.fontSize);
 if(hex(s.backgroundColor))add(ground,hex(s.backgroundColor),Math.max(0,r.width*r.height));
 if([...e.childNodes].some(n=>n.nodeType===3&&n.data.trim())){add(type,s.fontFamily.split(',')[0].replace(/"/g,'')+' '+Math.round(size),e.textContent.length);if(!head||size>head[1])head=[e.textContent.trim().slice(0,40),size,s.fontWeight]}
 if(s.position==='sticky')sticky++;
 if(s.transitionDuration!=='0s')add(move,s.transitionDuration.split(',')[0],1);
 if(/^(IMG|VIDEO|CANVAS)$/.test(e.tagName)){const y=r.top+scrollY,a=Math.max(0,Math.min(W,r.right)-Math.max(0,r.left))*Math.max(0,Math.min(H,y+r.height)-Math.max(0,y))/(W*H);if(a>pic[1])pic=[e.tagName.toLowerCase(),a]}}
const src=[...document.scripts].map(s=>s.src).join(' ');
return [location.hostname,'screens '+(document.documentElement.scrollHeight/H).toFixed(1),'largest words "'+(head||[''])[0]+'" '+Math.round((head||[0,0])[1])+'px weight '+(head||[])[2],'type: '+top(type,4),'grounds: '+top(ground,4),
 'first picture: '+pic[0]+' '+Math.round(pic[1]*100)+'%','menu: '+[...new Set(all.filter(e=>e.tagName==='A'&&e.closest('nav,header')).map(e=>e.innerText.trim()).filter(t=>t&&t.length<22&&!t.includes('\n')))].slice(0,8).join(', '),
 'speeds: '+top(move,3),'sticky '+sticky+', canvas '+document.querySelectorAll('canvas').length+', video '+document.querySelectorAll('video').length,
 'tools: '+['gsap','three','lenis','barba','swiper'].filter(k=>new RegExp(k,'i').test(src)||window[k]).join(', ')].join(' | ').slice(0,990)})()
