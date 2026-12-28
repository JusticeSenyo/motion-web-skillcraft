# Ten showpieces

Big movements that people remember and that an AI rarely offers by itself. So offer them: when you propose three directions (`guide.md`, part 2), at least one should be built on a showpiece from this list or on one you invent the same way.

**One per site**, as its main movement, with the rest of the page calm. Take it only if you can finish this sentence: "It *does* what the business *says*, because …". A blueprint that turns into a house says what an architect sells. The same effect on a bakery says nothing.

| Showpiece | What happens | Says something when the business is about | Not for | Weight |
|---|---|---|---|---|
| 1. Dots | the subject is made of thousands of points; the pointer blows through them and they come back | what is fragile, old, scientific, made of many: museum, lab, sand, perfume | anything people must see exactly | light |
| 2. Wipe | the pointer rubs away one picture and shows another in the same place | before and after, plan and result: architect, dentist, restorer, cleaner, retoucher | two pictures that do not line up | light |
| 3. Falling page | one button and the whole page drops; pieces can be thrown | play, mess, children, fruit, a party, a cheeky brand | money, health, anything serious | 30 KB zipped |
| 4. Exploded view | the product comes apart and goes back | what is inside is why it costs this much: watch, speaker, shoe, mattress | simple objects with nothing inside | 3D |
| 5. Jelly cards | cards bend with fast scrolling, then settle | soft, wet, fun things in a long list: travel, sweets, swimwear | reading, prices to compare | light |
| 6. Page road | the page lies down and you drive over it to the horizon | a journey with stages: rally, tour, delivery, a course, a year | pages people search in | light |
| 7. Flavour spin | one scroll turns the product; it comes round with a new label in a new world of colour | one shape, several kinds: sauce, juice, paint, cosmetics | products that differ in shape | 3D |
| 8. Photo tunnel | you fly through rings of pictures | a mass of memories: photographer, festival, school, wedding, archive | fewer than about 20 good photos | medium |
| 9. Spiral gallery | pictures wind round the headline; drag to turn | a collection to browse for pleasure: studio, travel notes, fashion | finding one certain item | light |
| 10. Letter door | you go through one letter of the name into the picture | a place you enter: outdoors, hotel, film, gallery | long names, thin typefaces | light |

Number 4, and the 3D set-up for number 7, are in `live-3d.md`.

**Make it theirs.** The mechanism is common property, the look is not. Change the material (dots of sand, of coffee, of light), the trigger and the pace, so that it could only be this business. Then the rules for every one:

- The name, what is sold and the button are readable before, during and without the effect.
- It never starts by itself with sound, never takes the scroll wheel, and lasts three screens at most.
- What a mouse does, a finger and the keyboard can do too, or a button does it.
- With reduced motion there is one good still picture.
- Real photos of the business, sized for the place they appear in (300 to 600 px wide in a tunnel or spiral).

All code below uses `calm`, `progress`, `seen`, `ease`, `jobs` and `wake`, `redraw` from `website.md`, plus:

```js
const $$=(q,r=document)=>[...r.querySelectorAll(q)],clamp=(x,a=0,b=1)=>Math.min(b,Math.max(a,x));
```

## 1. Dots

`<canvas class="dots" data-src="subject.png" role="img" aria-label="…"></canvas>`. The picture has a transparent background and strong light and shade: bright parts get more dots.

```js
for(const cv of $$('.dots')){const cx=cv.getContext('2d'),im=new Image();let n=0,A,col,W,H,img,buf,mx=0,my=0,pvx=0,pvy=0,moved=0,dirty=true;
  const make=()=>{const d=Math.min(devicePixelRatio,1.5);W=cv.width=Math.round(cv.clientWidth*d);H=cv.height=Math.round(cv.clientHeight*d);if(!W||!im.width)return;
    const k=Math.min(W/im.width,H/im.height),w=im.width*k,h=im.height*k;cx.clearRect(0,0,W,H);cx.drawImage(im,(W-w)/2,(H-h)/2,w,h);const p=cx.getImageData(0,0,W,H).data,spots=[];
    for(let y=0;y<H;y+=2)for(let x=0;x<W;x+=2){const i=(y*W+x)*4,light=(p[i]+p[i+1]+p[i+2])/765;if(p[i+3]>120&&Math.random()<.06+light*.6)spots.push(x,y,(255<<24)|(p[i+2]<<16)|(p[i+1]<<8)|p[i])}
    n=spots.length/3;A=new Float32Array(n*6);col=new Int32Array(n);for(let i=0;i<n;i++){A[i*6]=A[i*6+2]=spots[i*3];A[i*6+1]=A[i*6+3]=spots[i*3+1];col[i]=spots[i*3+2]}   // home x, y, now x, y, speed x, y
    img=cx.createImageData(W,H);buf=new Int32Array(img.data.buffer);dirty=true;redraw()};
  im.onload=()=>new ResizeObserver(make).observe(cv);im.src=cv.dataset.src;
  cv.addEventListener('pointermove',e=>{if(calm.matches)return;const r=cv.getBoundingClientRect(),k=W/r.width,x=(e.clientX-r.left)*k,y=(e.clientY-r.top)*k;pvx=clamp(x-mx,-60,60);pvy=clamp(y-my,-60,60);mx=x;my=y;moved=1;wake()});
  jobs.push(()=>{if(!n||!seen(cv)||!(moved||dirty))return false;let busy=false;const R=W*.09,R2=R*R;buf.fill(0);
    for(let i=0,j=0;i<n;i++,j+=6){let x=A[j+2],y=A[j+3],vx=A[j+4],vy=A[j+5];const dx=x-mx,dy=y-my,q=dx*dx+dy*dy;
      if(moved&&q<R2){const f=(1-q/R2)*(.35+(i%7)*.12);vx+=pvx*f*.5+dx*.02;vy+=pvy*f*.5+dy*.02}
      vx=(vx+(A[j]-x)*.012)*.93;vy=(vy+(A[j+1]-y)*.012)*.93;x+=vx;y+=vy;if(Math.abs(vx)+Math.abs(vy)>.04)busy=true;A[j+2]=x;A[j+3]=y;A[j+4]=vx;A[j+5]=vy;
      const a=x|0,b=y|0;if(a>=0&&b>=0&&a<W-1&&b<H-1){const o=b*W+a;buf[o]=buf[o+1]=buf[o+W]=buf[o+W+1]=col[i]}}
    cx.putImageData(img,0,0);pvx*=.8;pvy*=.8;dirty=false;if(!busy)moved=0;return busy});
}
```

## 2. Wipe

`<div class="wipe"><img src="result.jpg" alt="…"><canvas data-top="plan.jpg"></canvas><button>Show the finished house</button></div>`. Both pictures have the same size and outline.

```css
.wipe{position:relative;overflow:hidden}.wipe img,.wipe canvas{position:absolute;inset:0;width:100%;height:100%;object-fit:cover;touch-action:pan-y}.wipe button{position:absolute;z-index:1}
```

```js
for(const box of $$('.wipe')){const cv=box.querySelector('canvas'),cx=cv.getContext('2d'),b=box.querySelector('button'),im=new Image();let trail=[],full=0,to=0,dirty=true;
  const spot=(x,y,r,a)=>{const g=cx.createRadialGradient(x,y,r*.72,x,y,r);g.addColorStop(0,`rgba(0,0,0,${a})`);g.addColorStop(1,'rgba(0,0,0,0)');cx.fillStyle=g;cx.beginPath();cx.arc(x,y,r,0,7);cx.fill()};
  im.onload=()=>new ResizeObserver(()=>{cv.width=cv.clientWidth;cv.height=cv.clientHeight;dirty=true;redraw()}).observe(cv);im.src=cv.dataset.top;
  const at=e=>{const r=cv.getBoundingClientRect(),p={x:(e.clientX-r.left)/r.width,y:(e.clientY-r.top)/r.height,life:1},l=trail.at(-1),n=l&&l.life>.8?Math.ceil(Math.hypot(p.x-l.x,p.y-l.y)/.02):1;
    for(let i=1;i<=n;i++)trail.push(l&&n>1?{x:l.x+(p.x-l.x)*i/n,y:l.y+(p.y-l.y)*i/n,life:1}:p);wake()};
  cv.addEventListener('pointermove',at);cv.addEventListener('pointerdown',at);
  const words=[b.textContent,b.dataset.back||'Show the plan again'];b.onclick=()=>{to=to?0:1;b.textContent=words[to];wake()};
  jobs.push(dt=>{const busy=trail.length>0||full!==to;if(!im.width||!seen(box)||!(busy||dirty))return false;const W=cv.width,H=cv.height,k=Math.max(W/im.width,H/im.height),m=Math.max(W,H);
    full=ease(full,to,dt,4);cx.globalCompositeOperation='source-over';cx.clearRect(0,0,W,H);cx.drawImage(im,(W-im.width*k)/2,(H-im.height*k)/2,im.width*k,im.height*k);cx.globalCompositeOperation='destination-out';
    spot(W*.64,H*.42,m*(.13+full*1.4),1);                                             // a resting window, so the idea shows before anyone moves
    for(const t of trail){t.life-=dt*.8;if(t.life>0)spot(t.x*W,t.y*H,m*.1*Math.sqrt(t.life),1)}trail=trail.filter(t=>t.life>0);dirty=false;return trail.length>0||full!==to});
}
```

## 3. Falling page

Only when a button is pressed, and the same button puts everything back. Uses [matter-js](https://github.com/liabru/matter-js) (MIT), loaded on the first press. Mark each piece `data-falls`; a heading with `data-falls="letters"` breaks into letters.

```css
.falls{position:relative;overflow:hidden}.falls [data-falls],.falls .letter{display:inline-block;touch-action:none;user-select:none}.falls.tidy .piece{transition:transform .7s cubic-bezier(.2,.8,.2,1)}
```

```js
for(const box of $$('.falls')){const b=box.querySelector('[data-drop]'),words=[b.textContent,b.dataset.back||'Tidy up'];let M,eng,parts=null,grip=null;
  for(const h of $$('[data-falls=letters]',box)){h.setAttribute('aria-label',h.textContent);h.innerHTML=h.textContent.split(' ').map(w=>`<span aria-hidden="true" style="white-space:nowrap">${[...w].map(c=>`<span class="letter">${c}</span>`).join('')}</span>`).join(' ');h.removeAttribute('data-falls')}
  b.onclick=async()=>{b.textContent=words[parts?0:1];
    if(parts){box.classList.add('tidy');for(const p of parts)p.e.style.transform='';parts=null;return}
    M??=(await import('https://cdn.jsdelivr.net/npm/matter-js@0.20.0/+esm')).default;box.classList.remove('tidy');
    const o=box.getBoundingClientRect(),W=o.width,H=o.height,wall={isStatic:true};eng=M.Engine.create();
    parts=$$('[data-falls],.letter',box).map(e=>{e.classList.add('piece');const r=e.getBoundingClientRect(),x=r.left-o.left+r.width/2,y=r.top-o.top+r.height/2,opt={restitution:.35,friction:.4,angle:0},round=getComputedStyle(e).borderRadius==='50%';
      const body=round?M.Bodies.circle(x,y,r.width/2,opt):M.Bodies.rectangle(x,y,r.width,r.height*(e.className.includes('letter')?.72:1),opt);M.Body.setAngularVelocity(body,(Math.random()-.5)*.12);return{e,body,x,y}});
    M.Composite.add(eng.world,[...parts.map(p=>p.body),M.Bodies.rectangle(W/2,H+50,W*2,100,wall),M.Bodies.rectangle(-50,0,100,H*4,wall),M.Bodies.rectangle(W+50,0,100,H*4,wall)]);
    if(calm.matches)for(let i=0;i<400;i++)M.Engine.update(eng,16);wake()};
  const spot=e=>{const o=box.getBoundingClientRect();return{x:e.clientX-o.left,y:e.clientY-o.top}};
  box.addEventListener('pointerdown',e=>{if(!parts||e.target===b)return;const p=spot(e),hit=M.Query.point(parts.map(q=>q.body),p)[0];if(!hit)return;grip=M.Constraint.create({pointA:p,bodyB:hit,pointB:{x:p.x-hit.position.x,y:p.y-hit.position.y},stiffness:.15,length:0});M.Composite.add(eng.world,grip);wake()});
  addEventListener('pointermove',e=>{if(grip){grip.pointA=spot(e);wake()}});addEventListener('pointerup',()=>{if(grip){M.Composite.remove(eng.world,grip);grip=null}});
  jobs.push(dt=>{if(!parts||!seen(box))return false;M.Engine.update(eng,Math.min(20,dt*1000||16));let busy=!!grip;for(const p of parts){const q=p.body;p.e.style.transform=`translate(${q.position.x-p.x}px,${q.position.y-p.y}px) rotate(${q.angle}rad)`;if(q.speed>.15)busy=true}return busy});
}
```

## 5. Jelly cards

`class="jelly"` on a box with a fixed `aspect-ratio`, holding one picture. The edges bend with the speed of the scroll and swing back.

```css
.jelly{overflow:visible}.jelly img{display:block;width:100%;height:100%;object-fit:cover}
```

```js
{const L=$$('.jelly img');let y0=scrollY,bend=0,sp=0,was=0;const xs=Array.from({length:13},(_,i)=>i/12);
jobs.push(dt=>{const v=(scrollY-y0)/Math.max(dt,.008);y0=scrollY;if(calm.matches||!L.length)return false;const to=clamp(v/45,-44,44);
  sp+=((to-bend)*190-sp*13)*dt;bend+=sp*dt;if(Math.abs(bend)+Math.abs(sp)<.15&&!to)bend=sp=0;if(bend===was)return !!to;was=bend;
  for(const e of L){if(!seen(e))continue;if(!bend){e.style.clipPath=e.style.transform='';continue}const h=e.offsetHeight,b=clamp(bend,-h*.08,h*.08),k=Math.abs(b),curve=x=>b*Math.sin(Math.PI*x);
    e.style.transform=`translateY(${b*.35}px) scaleY(${1+2*k/h})`;const s=1+2*k/h;                 // slightly taller, so the bent edge always has picture behind it
    e.style.clipPath=`polygon(${[...xs.map(x=>`${x*100}% ${(k+curve(x))/s}px`),...xs.toReversed().map(x=>`${x*100}% ${h-(k-curve(x))/s}px`)]})`}return true});}
```

## 6. Page road

`<section class="road"><div><div class="tilt"><div class="lane"><article>…</article><article>…</article></div></div></div></section>`. Each `article` is a stage and one screen tall. The sky is the background of the inner box. The first one is read flat; then the page lies down, with the next stages ahead.

```css
.road{height:calc(var(--stages,4)*110vh)}.road>div{position:sticky;top:0;height:100svh;overflow:hidden;perspective:75vh;perspective-origin:50% 36%}
.tilt{position:absolute;inset:0;transform-origin:50% 100%;transform-style:preserve-3d}.lane{position:absolute;left:0;right:0;bottom:0;display:flex;flex-direction:column-reverse}.lane>*{height:100svh}
@media(prefers-reduced-motion:reduce){.road,.road>div{height:auto;position:static}.tilt,.lane{position:static}.lane{flex-direction:column}}
```

```js
for(const s of $$('.road')){const t=s.querySelector('.tilt'),l=s.querySelector('.lane');s.style.setProperty('--stages',l.children.length);let c=0;
  jobs.push(dt=>{if(calm.matches){t.style.transform=l.style.transform='';return false}if(!seen(s))return false;const to=progress(s);c=ease(c,to,dt,8);const a=clamp(c/.16),lie=a*a*(3-2*a);
    t.style.transform=`rotateX(${lie*64}deg)`;l.style.transform=`translateY(${clamp((c-.1)/.9)*(l.children.length-1)*innerHeight*1.02}px)`;return c!==to});
}
```

Give the full text of the stages again below, set flat, if people need to read or compare it.

## 7. Flavour spin

The set-up is the stage in `live-3d.md`, with one act per flavour. The trick: the label changes at the moment its back is turned.

```js
// kinds: [{name,ground,liquid,label}] ; label(ctx,w,h) draws it. bottle: a Group. liquid: the material of what is inside. band: its label mesh, a CylinderGeometry whose picture faces the viewer at rotation 0
const pics=kinds.map(k=>{const q=document.createElement('canvas');q.width=2048;q.height=768;k.label(q.getContext('2d'),q.width,q.height);const x=new T.CanvasTexture(q);x.colorSpace=T.SRGBColorSpace;x.anisotropy=8;return x});
const wash=sec.querySelector('.wash'),name=sec.querySelector('.name');let now=-1;      // .wash: an empty box filling .stick, before the name
const turnTo=a=>{const i=Math.min(kinds.length-1,Math.floor(a)),t=a-i,k=t>=.5?i+1:i;       // half way round, only the back of the label shows
  bottle.rotation.y=t*Math.PI*2;if(k!==now){now=k;liquid.color.set(kinds[k].liquid);band.material.map=pics[k];band.material.needsUpdate=true;name.textContent=kinds[k].name}
  sec.style.setProperty('--ground',kinds[i].ground);wash.style.background=kinds[Math.min(i+1,kinds.length-1)].ground;wash.style.clipPath=`circle(${clamp((t-.2)/.6)*120}% at 50% 50%)`;name.style.opacity=Math.abs(t-.5)*2};
```

Call `turnTo(a)` inside `show`, and leave the colour out of `paint`. Put the choice of kinds next to it as real buttons that scroll to each act.

## 8. Photo tunnel

`<section class="tunnel" data-pics="a.jpg b.jpg …"><div><div class="tube"></div><h2>…</h2></div></section>`. Give the pictures again as an ordinary gallery, because nobody can study them here.

```css
.tunnel{height:360vh}.tunnel>div{position:sticky;top:0;height:100svh;overflow:hidden;perspective:62vmin;background:#000}
.tube{position:absolute;left:50%;top:50%;transform-style:preserve-3d}.tube div{position:absolute;transform-style:preserve-3d}.tube img{position:absolute;width:38vmax;height:42vmax;margin:-21vmax 0 0 -19vmax;object-fit:cover;opacity:var(--o,1)}   /* fade the pictures, not the ring: opacity on the ring flattens its 3D */
```

```js
for(const s of $$('.tunnel')){const tube=s.querySelector('.tube'),P=s.dataset.pics.split(' '),R=9,N=10,vm=()=>Math.max(innerWidth,innerHeight)/100;let c=-1;
  const rings=Array.from({length:R},(_,r)=>{const d=document.createElement('div');d.innerHTML=Array.from({length:N},(_,i)=>(i*3+r*5)%7===0?'':`<img src="${P[(i+r*3)%P.length]}" alt="" loading="lazy" style="transform:rotateZ(${i*360/N+r*13}deg) translateY(-60vmax) rotateX(-90deg)">`).join('');tube.append(d);return d});   // a few gaps let the dark through
  jobs.push(dt=>{if(!seen(s))return false;const to=calm.matches?.15:progress(s);if(c<0)c=to;const moving=c!==to;c=ease(c,to,dt,6);const go=c*(R-3)*44;
    rings.forEach((d,r)=>{const z=go-r*44;d.style.transform=`translateZ(${z*vm()}px) rotateZ(${c*50*(r%2?1:-1)}deg)`;d.style.visibility=z>40?'hidden':'';d.style.setProperty('--o',clamp(1.15+z/230))});return moving});
}
```

## 9. Spiral gallery

`<div class="spiral" tabindex="0" role="group" aria-label="Photos. Drag, or use the arrow keys, to turn"><h2>…</h2><img …>…</div>` with 16 to 24 pictures. The headline stands inside: pictures pass in front of it and behind it.

```css
.spiral{position:relative;height:100svh;overflow:hidden;perspective:1100px;touch-action:pan-y;cursor:grab;user-select:none}.spiral:active{cursor:grabbing}
.spiral>.turn{position:absolute;left:50%;top:50%;transform-style:preserve-3d;transform:rotateX(-6deg) rotateZ(-5deg)}.turn>*{position:absolute;left:0;top:0;translate:-50% -50%}.turn img{width:clamp(110px,13vw,200px);aspect-ratio:4/3;object-fit:cover}
```

```js
for(const s of $$('.spiral')){const t=document.createElement('div');t.className='turn';t.append(...s.children);s.append(t);const L=$$('img',t),n=L.length;let pos=0,to=0,down=null,v=0,first=true;for(const e of L)e.draggable=false;
  s.addEventListener('pointerdown',e=>{down={x:e.clientX,to};v=0});addEventListener('pointermove',e=>{if(!down)return;const n=down.to-(e.clientX-down.x)/90;v=n-to;to=n;wake()});addEventListener('pointerup',()=>{if(down){to+=v*8;down=null;wake()}});addEventListener('pointercancel',()=>down=null);
  s.addEventListener('keydown',e=>{const d={ArrowRight:1,ArrowLeft:-1}[e.key];if(d){to+=d;e.preventDefault();wake()}});new ResizeObserver(()=>{first=true;redraw()}).observe(s);
  jobs.push(dt=>{if(!first&&(pos===to||!seen(s)))return false;pos=ease(pos,to,dt,6);first=false;const r=Math.min(s.clientWidth*.36,430),step=s.clientHeight*.075;
    L.forEach((e,i)=>{const k=(((i-pos)%n)+n*1.5)%n-n/2,a=k*.72;e.style.transform=`translateY(${k*step}px) rotateY(${a}rad) translateZ(${r}px)`;e.style.opacity=.42+.58*clamp((Math.cos(a)+.35)/.7)});return pos!==to});
}
```

## 10. Letter door

`<section class="door" data-word="OUTSIDE" data-into="4"><div><img src="place.jpg" alt="…"><svg aria-hidden="true"></svg><div class="inside">heading, line, button</div></div></section>`. `data-into` counts from 0 and must be a letter whose middle is solid: I, T, H, E, L, N. Use the heaviest weight there is.

```css
.door{height:300vh;--paper:#efeee6}.door>div{position:sticky;top:0;height:100svh;overflow:hidden}.door :is(img,svg){position:absolute;inset:0;width:100%;height:100%;object-fit:cover}.door svg text{font:900 100px var(--display,sans-serif)}.door .inside{position:absolute}
```

```js
document.fonts.ready.then(()=>{for(const s of $$('.door')){const v=s.querySelector('svg'),pic=s.querySelector('img'),ins=s.querySelector('.inside'),id='m'+Math.random().toString(36).slice(2);let c=progress(s),W,H,x,y,first=true;
  v.innerHTML=`<mask id="${id}" maskUnits="userSpaceOnUse"><rect width="100%" height="100%" fill="#fff"/><text text-anchor="middle">${s.dataset.word}</text></mask><rect width="100%" height="100%" fill="var(--paper)" mask="url(#${id})"/>`;const t=v.querySelector('text');
  new ResizeObserver(()=>{W=v.clientWidth;H=v.clientHeight;t.removeAttribute('transform');t.style.fontSize='100px';t.style.fontSize=100*W*.86/t.getComputedTextLength()+'px';t.setAttribute('x',W/2);t.setAttribute('y',H/2);
    const b=t.getExtentOfChar(+s.dataset.into),f=parseFloat(t.style.fontSize);t.setAttribute('y',H/2+f*.35);x=b.x+b.width/2;y=H/2;first=true;redraw()}).observe(v);
  jobs.push(dt=>{if(!W||!seen(s))return false;const to=calm.matches?0:progress(s),was=c;c=ease(c,to,dt,8);if(c===was&&!first)return c!==to;first=false;const p=clamp(c/.72),k=Math.pow(160,p*p);
    t.setAttribute('transform',`translate(${x+(W/2-x)*p} ${y}) scale(${k}) translate(${-x} ${-y})`);v.style.visibility=p>=1?'hidden':'';pic.style.transform=`scale(${1.18-.18*p})`;ins.style.opacity=calm.matches?1:clamp((c-.7)/.12);return c!==to})}wake()});
```

With reduced motion the word stays a window and `.inside` is shown under it, so place it at the bottom.
