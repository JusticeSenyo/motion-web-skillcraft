---
name: motion-web-skillcraft
description: Use when making or restyling a website or landing page (3D, scroll animation and scroll video included) or a motion graphics video. It works out which of the two is wanted, then builds it.
---

# Motion web skillcraft

Two crafts share one eye here: **websites** that move with the visitor's scroll, and **motion graphics videos** that run on their own clock. They need different storyboards, code and checks, so settle which one you are making before anything else.

## 1. Website or video?

Decide from what the person will *have* at the end: a page someone visits, or a file someone plays.

| Signal in the request | Mode |
|---|---|
| site, page, landing, portfolio, store, hero, section, scroll, hover, responsive, domain, React/Next/HTML | **Website** |
| video, reel, TikTok, Short, ad, intro, outro, explainer, logo sting, lower third, MP4, "10 seconds", 9:16, voiceover, soundtrack | **Video** |
| "scroll video", "video plays as I scroll", "3D website", "animated website", "like Apple's product pages" | **Website** (the footage is an ingredient) |
| "video background for my site", "loop for the hero" | **Website** if you are building the page; **Video** if they only want the file |
| a site *and* a launch film | **Both**: fix the direction once, then do the website, then the video, with the same type, colours and motion |

Tie-breakers, in order:
1. The files at hand: a `package.json` with a web framework means website; an audio track, script with timings or footage to cut means video.
2. A length in seconds or a frame shape (9:16, 1080×1920) means video. Page sections or breakpoints mean website.
3. A link or clip shared "like this" shows the *style*, not the output. A TikTok of a website is still a request for a website.
4. If it is still truly open ("make something cool for my brand"), ask one question: "Is this a page people visit, or a video people watch?" Otherwise do not ask.

Say the choice in one line as you start, so a wrong guess costs seconds: "I'm making this as a website, with the 3D model driven by scroll."

Then: section 2 for both, sections 3 to 6 and 9 for a website, section 7 for a video, section 8 before you hand over.

## 2. Direction (both modes)

Write these down in five lines before any code. Generic work comes from skipping this step.

- **Subject.** What is it really, and what does it look, sound or feel like in the world? Take the visual idea from there: a round speaker suggests rings and slats, a bakery suggests scoring, steam and stacked trays.
- **One signature move.** A single thing people will describe to a friend ("the speaker comes apart as you scroll"). Everything else stays quiet to let it land.
- **Colour.** One dominant colour used in large flat fields, one support, one accent, all from the subject. Text at 4.5:1 or better, 3:1 for large type.
- **Type.** One display face with a real character plus one plain text face. Variable fonts with a width or weight axis give motion for free.
- **Motion character.** Pick one row and use it everywhere.

| Character | Standard move | Curve | Overshoot |
|---|---|---|---|
| Calm, premium | 450–700 ms | `cubic-bezier(.2,.7,.1,1)` | none |
| Clear, product | 200–350 ms | `cubic-bezier(.2,0,0,1)` | none |
| Bold, energetic | 150–300 ms | `cubic-bezier(.16,1,.3,1)` | 0–10% |
| Playful | 250–450 ms | `cubic-bezier(.34,1.56,.64,1)` | 10–20% |

Words: say what the thing is and does, in the customer's language. Never invent testimonials, clients, awards or results. Mark made-up sample facts as samples.

### When the request is vague

"Make me a website for my coffee shop" is a normal request, not a reason for a generic page. Do not send back a questionnaire, and do not build the first thing that comes to mind, because that is what every other AI builds. Fill the gaps yourself:

1. **Use what exists**: files, links, earlier messages, their current site or social pages. Real names, photos, prices and words beat anything invented.
2. **Name the default, then ban it.** Write one line on what a typical AI page for this would be ("brown and cream, latte photo, *Elevate your coffee experience*, three icon cards"). None of it may appear.
3. **Say who visits and the one thing they came for.** A café visitor wants to know what to drink, when it is open and where it is. The page does that first.
4. **List five true, particular things about the subject**: its materials, tools, measurements, sounds, habits, the words its people use. "A cortado is half milk, a latte is mostly milk."
5. **Turn one of them into the picture and the signature move.** That fact became a big glass that refills as you go through the drinks. Think of three such ideas from different facts and take the one that could belong to nobody else.
6. **Take colours from the subject's world, but not its obvious one**: the colour beside it, behind it, or opposite it. Coffee brown looks rich on light blue and dull on cream.
7. **Write real copy.** Fill unknown facts with believable samples, mark them as samples once on the page, and list for the person what to replace.

Then build, and tell them the idea in one line with the biggest assumption you made. Ask first only if a wrong guess would waste the whole job, and then one question. Do not reuse the look of an earlier project or of this skill's samples.

**No photos?** Draw the subject as a large, simple, accurate illustration, model it in 3D, or make the type the picture. An image tool the person already has is fine too. Never ship grey boxes, a stock-looking photo passed off as their shop, or abstract blobs.

### The unslop pass

Slop is what is left when nobody decided anything: every part is there because pages usually have it. So **take away first, then let the subject decide**. Run these eight edits on every first screen:

| Generic | Do this |
|---|---|
| Three feature cards under the hero | Remove them. Say the one fact that matters where it is needed |
| A pastel or blue gradient behind everything | A ground that belongs to the subject. If there is a photo, continue its own background to the edges, so the box around it disappears |
| The product small, in a rounded box with badges floating on it | Remove box and badges. Make the subject the biggest thing on the screen |
| A slogan ("Unleash your full potential") | The name of the thing, set large. Get contrast from weight and size inside the line, not from recolouring a phrase |
| Home, About, Products, Contact | Words only this site would use (Specifications, Fit guide, Bag), quietly set, with one thin rule below |
| Price and facts in a list | Put them on the picture, beside the part they describe |
| "Shop now" next to "Learn more" | One button that names exactly what happens ("Add to bag") |
| Empty space at the bottom, or more cards | Something useful: a slider through the range, a place in the set, opening hours |

Also out unless asked for: gradient text, purple-to-blue, near-black with one neon accent as a reflex, cream with a serif and terracotta, glass panels, emoji as icons, a small label above every heading, everything centred, blobs, the same fade-up on every section, invented ratings and "trusted by" logos.

**Swap test**: put a competitor's name on the page. If it still fits, the page says nothing yet; go back to step 4. **Squint test**: blur the first screen. One thing should clearly win.

**Automatic check**: run this in the browser console, or with `page.evaluate`, on the finished page. Each result is something to look at, not a verdict: keep it only if you can say why this subject needs it. An empty list does not make a page good.

```js
(()=>{const q=(s,r=document)=>[...r.querySelectorAll(s)].filter(e=>e.getClientRects().length),cs=e=>getComputedStyle(e),txt=e=>e.innerText.trim(),box=e=>e.getBoundingClientRect(),out=[],say=(bad,what)=>bad&&out.push(what);
const h1=q('h1')[0],hero=h1?.closest('section,header')||document.body,H=innerHeight,W=innerWidth,filled=e=>{const s=cs(e);return s.backgroundColor!=='rgba(0, 0, 0, 0)'||parseFloat(s.borderTopWidth)>0};
say(q('h1,h2,h1 *,h2 *').some(e=>cs(e).webkitBackgroundClip==='text'),'gradient text');
say(h1&&q('*',h1).some(e=>cs(e).color!==cs(h1).color&&cs(e).fontWeight===cs(h1).fontWeight),'one headline phrase just recoloured');
say(q('h1,h2').filter(h=>{const p=h.previousElementSibling;return p&&txt(p).length>0&&txt(p).length<40&&parseFloat(cs(p).fontSize)<=15}).length>0,'small label above a heading');
say(q('div,ul').some(p=>{const k=[...p.children].filter(e=>e.getClientRects().length);return k.length===3&&k.every(e=>filled(e)&&parseFloat(cs(e).borderTopLeftRadius)>5&&Math.abs(box(e).width-box(k[0]).width)<2&&txt(e).split(/\s+/).length<40)}),'three matching cards');
say(q('*',hero).some(e=>cs(e).position==='absolute'&&filled(e)&&parseFloat(cs(e).borderTopLeftRadius)>5&&txt(e)&&txt(e).length<30),'badge floating on the hero picture');
say(q('a,button',hero).filter(e=>filled(e)&&!e.closest('nav')&&txt(e).length>2).length>1,'more than one button in the hero');
say(q('body,section,header,main').some(e=>/gradient/.test(cs(e).backgroundImage)&&box(e).width*Math.min(box(e).height,H)>W*H*.4),'large decorative gradient');
say(q('*').filter(e=>cs(e).backdropFilter!=='none').length>1,'glass panels');
say(q('nav a').filter(e=>/^(home|about( us)?|services|products|features|pricing|contact( us)?|testimonials)$/i.test(txt(e))).length>2,'menu that would fit any site');
say(!q('img,svg,canvas,video').some(e=>{const r=box(e),w=Math.min(r.right,W)-Math.max(r.left,0),h=Math.min(r.bottom,H)-Math.max(r.top,0);return w>0&&h>0&&w*h>W*H*.25}),'no picture fills a quarter of the first screen');
say(h1&&/^"?(inter|roboto|arial|helvetica|system-ui|-apple-system|poppins|times)/i.test(cs(h1).fontFamily),'default headline font');
say(q('h1,h2,h3,li,button').some(e=>/\p{Extended_Pictographic}/u.test(txt(e))),'emoji as decoration');
const m=document.body.innerText.match(/unleash|elevate|seamless|cutting[- ]edge|next level|unlock|empower|supercharge|game[- ]chang\w+|effortless\w*|transform your|full potential|more than just|crafted with|passion\w*|discover the|experience the|where \w+ meets \w+|perfect(ly)? (blend|crafted)/gi);
say(m,'stock phrases: '+[...new Set((m||[]).map(x=>x.toLowerCase()))].join(', '));
return out})()
```

**If the `ui-ux-pro-max` skill is installed**, run its search for candidate palettes, font pairs and UX rules (`--design-system` for a new project, `--domain ux` for one problem, `--stack` for framework rules). It matches on keywords, so treat results as candidates: a luxury watch query can return gaming fonts. Your five lines above win.

If the person has a brand or an existing design system, that wins over everything in this section.

## 3. Website: plan and page

1. **Outline the scroll as a story**: for each section, what the visitor learns, what moves, and how many screens tall it is. One or two scroll-driven scenes per page; the rest are ordinary, beautifully set sections. A page that performs in every section is tiring.
2. **Pick the lightest technique that does the job:**

| Want | Use |
|---|---|
| Things arriving, hover, menus | CSS transitions |
| Scroll-linked fades or parallax | CSS `animation-timeline: view()` inside `@supports`, as an extra; the page must be complete without it |
| Object the visitor sees from many sides, takes apart or recolours | Live 3D (section 5) |
| Photoreal or filmed motion tied to scroll | Scroll film (section 4) |
| Many elements in one precise sequence | GSAP timeline, with ScrollTrigger `scrub` |
| The finish that makes a site feel expensive: how sections, pages, pictures and the pointer behave | The seven details (section 9) |

3. **Write the page first, without motion**: real HTML text, headings in order, links that work, readable if scripts fail. Then add motion on top. Never hide content in CSS and rely on JavaScript to reveal it.
4. **Build scroll scenes as a sticky picture with scrolling words**, as below. The words stay in normal flow, so they can be read, selected and found by search engines. This beats pinning, which reflows the page and fights the browser. Do not hijack the scroll wheel; add smooth-scroll libraries only on request.

```html
<section class="stage">
  <div class="stick"><canvas role="img" aria-label="What the picture shows"></canvas></div>
  <div class="words"><div><h2>First point</h2><p>…</p></div><div><h2>Second point</h2><p>…</p></div></div>
</section>
<style>
.stage{position:relative}
.stick{position:sticky;top:0;height:100vh;height:100svh;overflow:hidden}
.stick canvas{display:block;width:100%;height:100%}
.words{position:relative;margin-top:-100vh;margin-top:-100svh;pointer-events:none}
.words>*{min-height:140vh;display:flex;flex-direction:column;justify-content:center;align-items:flex-start;padding:90px max(5vw,20px) 8vh}
.words :is(a,button){pointer-events:auto}
@media(max-width:760px){.words>*{justify-content:flex-end;padding-bottom:12vh}}
</style>
```

`overflow:hidden` on any ancestor of `.stick` breaks sticky; use `overflow-x:clip` on `body`.

On phones, put the picture in the top half and the words in the bottom half, and fade each block as it rises past the middle, or the words will cross the picture.

5. **One loop drives everything.** It sleeps when nothing moves, which saves battery:

```js
const calm=matchMedia('(prefers-reduced-motion: reduce)');
// 0 when the section top reaches the viewport top, 1 when its bottom reaches the viewport bottom
const progress=el=>{const r=el.getBoundingClientRect();return Math.min(1,Math.max(0,-r.top/Math.max(1,r.height-innerHeight)))};
const seen=el=>{const r=el.getBoundingClientRect();return r.bottom>-innerHeight*.5&&r.top<innerHeight*1.5};
const jobs=[];let raf=0,last=0;                       // each job(dt) returns true while it still needs frames
const tick=now=>{const dt=Math.min(.05,(now-last)/1000||.016);last=now;let busy=false;for(const j of jobs)if(j(dt))busy=true;raf=busy?requestAnimationFrame(tick):0};
const wake=()=>{if(!raf){last=performance.now();raf=requestAnimationFrame(tick)}};
addEventListener('scroll',wake,{passive:true});addEventListener('resize',wake);calm.addEventListener('change',wake);
// frame-rate independent smoothing; snaps under reduced motion
const ease=(cur,to,dt,k=9)=>calm.matches||Math.abs(to-cur)<.0004?to:cur+(to-cur)*(1-Math.exp(-k*dt));
```

**Interface motion**: hover and press respond within 100–150 ms; menus and cards 200–350 ms; dialogs 300–400 ms. Arrive decelerating, leave accelerating and about a third faster. Stagger lists 30–60 ms, under 500 ms in all. Animate `transform` and `opacity` only. Let a new action interrupt a running one. Font-width animation re-lays out text each frame: fine in a video, only for one short moment on a page.

**Stack**: match the project's own. With none, one HTML file with CSS and modules is enough for a landing page. In React, create scenes in an effect and undo everything in its cleanup (listeners, observers, `renderer.dispose()`, GSAP `context.revert()`).

## 4. Website: scroll film (video controlled by scroll)

Draw numbered stills on a canvas. Setting `video.currentTime` on scroll stutters on many phones because ordinary video can only jump cleanly to its keyframes.

**Footage**: the person's clip, a render from section 5's scene, or a page captured with section 7's renderer. Best is one slow continuous shot with no cuts, 3–6 seconds, locked exposure. If there is no footage, say so and offer to render it in 3D; do not fake a product they sell.

```bash
# about 60–120 stills in all: choose fps = stills / clip seconds
mkdir -p frames
ffmpeg -i clip.mp4 -vf "fps=18,scale=1280:-2:flags=lanczos" -c:v libwebp -quality 50 -start_number 0 frames/%04d.webp
du -sh frames && ls frames | wc -l
```

Budget: 6 MB or less for desktop, and a second set at 720 px wide for phones when the film is heavy. If too big, lower the width, then quality, then the number of stills. Allow 1.5 to 3 screens of scroll per film.

```js
{ // uses progress, seen, ease, jobs, wake, calm from section 3
const sec=document.querySelector('.film'),cv=sec.querySelector('canvas'),cx=cv.getContext('2d'),N=90,im=[];let cur=0,drawn=-1,go=false;
const load=i=>new Promise(ok=>{const g=new Image();g.onload=()=>{im[i]=g;if(Math.abs(i-cur*(N-1))<9){drawn=-1;wake()}ok()};g.onerror=ok;g.src='frames/'+String(i).padStart(4,'0')+'.webp'});
// first and last, then every 16th, 8th… so a rough film exists almost at once; six at a time
const start=async()=>{go=true;const q=[...new Set([0,N-1,...[16,8,4,2,1].flatMap(s=>Array.from({length:Math.ceil(N/s)},(_,i)=>i*s))])];let n=0;
  await Promise.all(Array.from({length:6},async()=>{while(n<q.length)await load(q[n++])}))};
new IntersectionObserver((e,o)=>{if(!go&&e.some(x=>x.isIntersecting)){o.disconnect();start()}},{rootMargin:'150% 0px'}).observe(sec);
const near=i=>{for(let d=0;d<N;d++){if(im[i-d])return i-d;if(im[i+d])return i+d}return -1};
const draw=g=>{const W=cv.width,H=cv.height,s=Math.max(W/g.naturalWidth,H/g.naturalHeight),w=g.naturalWidth*s,h=g.naturalHeight*s;cx.drawImage(g,(W-w)/2,(H-h)/2,w,h)};
new ResizeObserver(()=>{const d=Math.min(devicePixelRatio,1.5);cv.width=cv.clientWidth*d;cv.height=cv.clientHeight*d;drawn=-1;wake()}).observe(cv);
jobs.push(dt=>{if(!seen(sec))return false;const to=calm.matches?.5:progress(sec);cur=ease(cur,to,dt,12);
  const i=near(Math.round(cur*(N-1)));if(i>=0&&i!==drawn){draw(im[i]);drawn=i}return cur!==to});
}
```

Keep stills as `Image` elements. Turning them all into `ImageBitmap` holds every frame uncompressed (90 frames at 1280×720 is about 330 MB) and crashes phones. Put text over a gradient or a calm part of the shot.

For a long clip where stills would be too heavy, scrub a real video, encoded so every frame is a keyframe: `ffmpeg -i clip.mp4 -an -vf scale=1280:-2 -c:v libx264 -g 1 -crf 26 -pix_fmt yuv420p -movflags +faststart scrub.mp4`. Test on a real iPhone.

## 5. Website: live 3D

Use three.js, pinned to an exact version, with addons from the same version (tested on 0.185.1). In React projects use React Three Fiber.

```html
<script type="importmap">{"imports":{"three":"https://cdn.jsdelivr.net/npm/three@0.185.1/build/three.module.js","three/addons/":"https://cdn.jsdelivr.net/npm/three@0.185.1/examples/jsm/"}}</script>
```

```js
try{ // the words are already on the page; if 3D fails, the page still works
const T=await import('three'),{RoomEnvironment}=await import('three/addons/environments/RoomEnvironment.js');
const sec=document.querySelector('.model'),cv=sec.querySelector('canvas');
const r=new T.WebGLRenderer({canvas:cv,antialias:true,alpha:true});
r.toneMapping=T.NeutralToneMapping;                       // keeps product and brand colours true; ACES washes them out
r.shadowMap.enabled=true;
const s=new T.Scene(),pm=new T.PMREMGenerator(r);
s.environment=pm.fromScene(new RoomEnvironment(),.04).texture;s.environmentIntensity=.55;pm.dispose();   // reflections: metal is black without this
const c=new T.PerspectiveCamera(28,1,.1,60);c.position.z=10;   // a long lens looks like product photography
const key=new T.DirectionalLight('#fff1d6',3.4);key.position.set(4,7,5);key.castShadow=true;key.shadow.mapSize.set(1024,1024);key.shadow.normalBias=.03;s.add(key);
const world=new T.Group();s.add(world);
// build or load the model into `world` here

// [scroll 0..1, spin, tilt, size, side, height]; size, side and height are fractions of the view
const wide=[[0,-.3,.2,.6,.2,0],[.5,1.6,.3,.5,.25,0],[1,3.4,.15,.6,.25,0]], tall=[[0,-.3,.2,.4,0,.15],[.5,1.6,.3,.35,0,.18],[1,3.4,.15,.4,0,.15]];
const at=(K,p)=>{let i=1;while(i<K.length-1&&p>K[i][0])i++;const a=K[i-1],b=K[i];let t=Math.min(1,Math.max(0,(p-a[0])/(b[0]-a[0])));t=t*t*(3-2*t);return a.map((v,j)=>v+(b[j]-v)*t)};
let cur=progress(sec),dirty=true,K=wide;
const size0=new T.Box3().setFromObject(world).getSize(new T.Vector3()).y||1;
new ResizeObserver(()=>{const w=cv.clientWidth,h=cv.clientHeight;r.setPixelRatio(Math.min(devicePixelRatio,w<760?1.5:2));r.setSize(w,h,false);
  c.aspect=w/h;c.updateProjectionMatrix();K=w/h<.95?tall:wide;dirty=true;wake()}).observe(cv);
const pose=p=>{const [,spin,tilt,size,side,up]=at(K,p),vh=2*c.position.z*Math.tan(c.fov*Math.PI/360);
  world.scale.setScalar(size*vh/size0);world.rotation.set(tilt,spin,0);world.position.set(side*vh*c.aspect,up*vh,0)};
jobs.push(dt=>{if(!seen(sec)||document.hidden)return false;const to=calm.matches?0:progress(sec),was=cur;cur=ease(cur,to,dt);
  if(cur!==was||dirty){pose(cur);r.render(s,c);dirty=false}return cur!==to});
cv.addEventListener('webglcontextrestored',()=>{dirty=true;wake()});wake();
}catch(e){console.warn('3D unavailable',e.message)}
```

- **Model**: ask for a `.glb` of a real product. Otherwise build it from parts: `LatheGeometry` for round things, extrusions with bevels, `InstancedMesh` for anything repeated. Put each part in its own group and an exploded view is one extra number per part.
- **Lathe faces**: list the profile bottom to top. Top to bottom turns the faces inside out, and you see the far inner wall in odd pale colours.
- **What makes it look expensive**: rounded edges everywhere, two or three materials with clearly different roughness, one strong key light with a soft shadow, a coloured ground from the page, and slow movement. Not bloom, particles or a spinning cube.
- **Loaded models**: compress with `npx @gltf-transform/cli optimize in.glb out.glb --compress meshopt --texture-compress webp`, and give `GLTFLoader` the `MeshoptDecoder`. Aim for under 3 MB and 100 draw calls.
- One renderer per page. Fixed backgrounds and headings are HTML, not 3D. If the model can be dragged, keep page scroll working on touch (`touch-action: pan-y`) and offer buttons as well.

## 6. Website: rules that cannot slip

- **Reduced motion**: every scene shows one good still, and all words remain. Test it.
- **First view**: headline and button readable before 3D or film loads. Largest paint under 2.5 s, layout shift under 0.1. Load 3D and frames after the text, and films only when near.
- **Phone**: no sideways scroll at 360 px, 44 px targets, 16 px or larger body text, `svh` rather than `vh` for full-height scenes.
- **Keyboard**: visible focus, real links and buttons, a description on each canvas.
- **Finish**: a complete page has navigation, a clear action, and a footer. Check hover, focus, empty and error states of anything interactive.

## 7. Motion graphics video

**Settle first** (use the default unless told otherwise): shape 1920×1080, or 1080×1920 for Reels, TikTok and Shorts; 30 fps; 10–20 s; sound on, but understandable muted.

**Storyboard in a table before animating**: time, picture, words, sound, and how it *becomes* the next shot.

- Frame 1 already shows something worth stopping for, with the subject visible. It is often the thumbnail.
- One idea per shot. A shot is 1.5–3.5 s. Words stay up at least 0.3 s per word, 1 s minimum, after they stop moving.
- Join shots by matching: a dot grows into the next background, bars become the product. Avoid a string of fades, and leave no empty frame at a cut.
- Choose a tempo and cut on the beat: at 120 BPM a beat is 0.5 s.
- Things overlap: the next move begins before the last one ends. Follow the main action with one smaller echo of it. Hold still sometimes; stillness makes the next move hit.
- Hold the final card, with name and action, for at least 1.5 s.
- Vertical video: keep words out of the top 14%, bottom 22% and right 14%, where the apps put their buttons.
- Text at least 1/22 of the frame's short side; bigger for phones.

**Build it as a page where every pixel is a function of time.** Then any frame can be drawn exactly, in any order, and the video never stutters. The page must define `window.seek(seconds)` and set `window.READY = true` once fonts and images are loaded. No CSS transitions, `Math.random()`, `Date.now()` or free-running loops. Fonts come from local files.

```html
<!DOCTYPE html><meta charset="utf-8">
<style>body{margin:0;overflow:hidden}svg{display:block;width:100vw;height:100vh}text{font:800 200px system-ui}</style>
<svg viewBox="0 0 1920 1080"><rect width="1920" height="1080" fill="#f7b500"/><circle id="dot" cx="960" cy="540" fill="#c2213b"/><text id="w" x="960" y="610" text-anchor="middle" fill="#3d0a16">Hello</text></svg>
<script type="module">
const DURATION=3,on=(t,start,len)=>Math.min(1,Math.max(0,(t-start)/len));       // 0..1 progress of one move
const out=x=>1-(1-x)**4,inn=x=>x**3,beat=t=>Math.exp(-(t%.5)*9);                 // arrive, leave, pulse at 120 BPM
const dot=document.getElementById('dot'),w=document.getElementById('w');
window.seek=t=>{
  dot.setAttribute('r',Math.max(0,300*out(on(t,-.1,.5))+24*beat(t)+1400*inn(on(t,2.5,.5))));
  w.setAttribute('transform',`translate(0 ${(1-out(on(t,.3,.5)))*620})`);
};
await document.fonts.ready;seek(0);window.READY=true;
if(!navigator.webdriver){const s=performance.now();(function play(n){seek(Math.max(0,n-s)/1000%DURATION);requestAnimationFrame(play)})(s)}   // open in a browser to preview
</script>
```

GSAP works too: build one timeline with `paused:true` and let `seek` call `tl.seek(t,false)`. For 3D, render the three.js scene inside `seek` with `preserveDrawingBuffer:true`.

**Renderer.** Save as `render.mjs`, run `npm i playwright-core`, and have ffmpeg and a Chromium (`CHROME=/path/to/chrome`). Run it from the folder that holds the page.

```js
// node render.mjs page.html out.mp4 1920 1080 30 SECONDS [audio.wav]   (if "out" has no .mp4 it is a folder of JPEG stills)
import {chromium} from 'playwright-core';import http from 'http';import fs from 'fs';import path from 'path';import {spawn} from 'child_process';import {once} from 'events';
const [page,out,W,H,FPS,SEC,audio]=process.argv.slice(2),w=+W,h=+H,fps=+FPS,frames=Math.round(fps*+SEC),root=process.cwd();
const mime={'.html':'text/html','.js':'text/javascript','.mjs':'text/javascript','.css':'text/css','.woff2':'font/woff2','.svg':'image/svg+xml'};
const srv=http.createServer((q,r)=>{const f=path.join(root,decodeURIComponent(q.url.split('?')[0]));
  if(!f.startsWith(root+path.sep)||!fs.existsSync(f)||fs.statSync(f).isDirectory()){r.writeHead(404);return r.end()}
  r.writeHead(200,{'content-type':mime[path.extname(f)]||'application/octet-stream'});fs.createReadStream(f).pipe(r)});
srv.listen(0,'127.0.0.1');await once(srv,'listening');
const b=await chromium.launch({executablePath:process.env.CHROME||undefined,args:['--use-angle=swiftshader','--enable-unsafe-swiftshader']});
const p=await b.newPage({viewport:{width:w,height:h},deviceScaleFactor:1}),errs=[];
p.on('pageerror',e=>errs.push(e.message));p.on('requestfailed',r=>errs.push('failed '+r.url()));
await p.goto(`http://127.0.0.1:${srv.address().port}/${page}`);
await p.waitForFunction(()=>window.READY===true,null,{timeout:30000}).catch(()=>{throw Error('window.READY was never set. '+errs.join(' | '))});
const mp4=out.endsWith('.mp4');let ff,done;
if(mp4){ff=spawn('ffmpeg',['-y','-loglevel','error','-f','image2pipe','-c:v','mjpeg','-r',''+fps,'-i','-',...(audio?['-i',audio]:[]),
  '-vf','scale=out_color_matrix=bt709:out_range=tv,format=yuv420p','-c:v','libx264','-crf','17','-preset','medium','-colorspace','bt709','-color_primaries','bt709','-color_trc','bt709',
  ...(audio?['-c:a','aac','-b:a','192k','-shortest']:[]),'-movflags','+faststart',out],{stdio:['pipe','inherit','inherit']});done=once(ff,'close')}
else fs.mkdirSync(out,{recursive:true});
for(let i=0;i<frames;i++){await p.evaluate(t=>window.seek(t),i/fps);const j=await p.screenshot({type:'jpeg',quality:95});
  if(mp4){if(!ff.stdin.write(j))await once(ff.stdin,'drain')}else fs.writeFileSync(path.join(out,String(i).padStart(4,'0')+'.jpg'),j)}
if(mp4){ff.stdin.end();const [code]=await done;if(code)throw Error('ffmpeg exit '+code)}
await b.close();srv.close();if(errs.length){console.error(errs.join('\n'));process.exitCode=1}console.log(frames+' frames -> '+out);
```

**Look before the full render**: 4 stills a second, tiled into one picture, then read it like a comic.

```bash
node render.mjs page.html look 960 540 4 10
ffmpeg -y -pattern_type glob -i 'look/*.jpg' -vf "scale=380:-1,tile=5x8:padding=4" -frames:v 1 sheet.jpg
```

**Sound**: use the person's track or voiceover, or a simple score you synthesise with hits on the cuts. Never use a commercial song without a licence they hold. Aim for about −14 LUFS with peaks under −1 dB, fade the end, and check with `ffmpeg -i out.mp4 -af ebur128=peak=true -f null -`.

**No browser or ffmpeg?** Deliver the page, which plays as a preview, and say plainly that the MP4 still has to be rendered. If the project already uses Remotion, After Effects or another tool, keep the storyboard rules and work in that tool.

## 8. Check, then hand over

Look at real pictures of the work, not only the code. Fix what you see, and say what you could not test.

**Website**: screenshots at 1440, 768 and 390 px wide, at eight or more scroll positions, plus one run with reduced motion.
- [ ] No text over busy picture, under the header, or cut off
- [ ] The picture and the words tell the same thing at the same moment
- [ ] No sideways scroll, console errors or missing files
- [ ] Scrolling back up works; jumping by a menu link lands properly
- [ ] With 3D blocked and with reduced motion, the page still makes sense
- [ ] The unslop pass in section 2 is done, the automatic check is answered, and the swap test holds

**Video**: the contact sheet, the first frame, both sides of every cut, and the last second.
- [ ] First frame is not empty; no blank frame at a cut
- [ ] Every line can be read at its speed; nothing collides or leaves the frame
- [ ] Size, length, frame rate and sound confirmed with `ffprobe`
- [ ] Understandable with the sound off

Both: does the signature move land? If someone saw it for three seconds, what would they remember? If the answer is "nice gradients", go back to section 2.

Hand over the working link or file, one line on the idea behind it, and anything that is sample content or untested.

## 9. Website: seven details that make it feel expensive

A cheap-looking site and a costly one often hold the same content. The difference is how things arrive and answer. Go through all seven when planning, then **use two or three**, chosen because they suit the subject. All seven at once is a demo reel, and visitors came for information. Details never rescue a weak idea or slow down a task: get section 2 right first.

| Detail | The principle | Good forms | Goes wrong when |
|---|---|---|---|
| 1. Section transitions | Sections hand over to each other; they do not just sit one after the other | A curved edge that flattens, a sheet laid down at a slight tilt, an edge that breaks into blocks, a glow that rises and floods the screen | Every join is different. Pick one form per site |
| 2. Page transitions | A click flows into the next page, so the site feels like an app | The new page slides up over the old one, which drifts away darker; a picture that grows into the next page's header | It takes over 600 ms, or hides a slow page |
| 3. Parallax | Layers at slightly different speeds give a flat page depth | A picture drifting inside its frame; words scrolling over a held, darkened photo | It is strong enough to notice, or moves text being read |
| 4. Scroll animation | Things come in and move with the scroll, so people go on to see what is next | Cards stacking beside a title that stays; a wall of pictures closing in on one | Content is invisible until it animates |
| 5. Pointer interaction | Something unexpectedly answers the cursor | Letters thickening near it; a list that dims around the chosen line and shows its picture | It replaces the real cursor, lags, or holds information phones never get |
| 6. Media showcase | Photos and videos are often the best thing on the site: give them an entrance | Pictures gathering in a ring round a headline; a column drifting past the words | They cover the words, or arrive as heavy files |
| 7. Micro-interactions | Nobody mentions them, but without them a site feels dead | Light following the pointer round a card's edge, a menu label rolling over, a hovered card opening to show more | They are slower than 300 ms, or missing on keyboard focus |

Match the form to the subject: blocks for a software product, a curve for something soft, a tilted sheet for print or play.

The code below covers all seven; copy only the parts you use. It needs the loop from section 3.

```css
/* 1 section handover: the old section waits while the next one arrives over it. --p runs 0..1 as it arrives */
.hold{position:sticky;top:0;min-height:100svh}                 /* only for sections that fit one screen */
.over{position:relative;z-index:1;--p:1}
.over.curve::before{content:"";position:absolute;inset:auto 0 calc(100% - 1px);height:16vh;background:inherit;border-radius:50% 50% 0 0/100% 100% 0 0;transform:scaleY(calc(1 - var(--p)));transform-origin:bottom}
.over.tilt{transform:rotate(calc((1 - var(--p))*5deg));transform-origin:0 0}
.over .pixels{position:absolute;inset:auto 0 calc(100% - 1px);display:grid;grid-template-columns:repeat(16,1fr)}
.over .pixels i{aspect-ratio:1;background:var(--c)}
/* 2 page transitions: plain links between pages of one site; other browsers just load the page */
@media(prefers-reduced-motion:no-preference){
@view-transition{navigation:auto}
::view-transition-old(root){animation:leave .55s cubic-bezier(.7,0,.2,1) both}
::view-transition-new(root){animation:arrive .55s cubic-bezier(.7,0,.2,1) both}
@keyframes leave{to{transform:translateY(-22vh);filter:brightness(.45)}}
@keyframes arrive{from{clip-path:inset(100% 0 0)}to{clip-path:inset(0)}}
}
/* 3 parallax: a picture drifts inside its frame */
.frame{overflow:hidden}.frame>[data-depth]{display:block;width:100%;height:100%;object-fit:cover;scale:1.25}
/* 4 scroll animation: cards stack beside a title that stays */
.stack{display:grid;grid-template-columns:1fr 1fr;gap:5vw;align-items:start}
.stack>h2{position:sticky;top:16vh}.stack li{position:sticky;top:calc(14vh + var(--i)*14px)}
.zoom{height:260vh}.zoom>div{position:sticky;top:0;height:100svh;overflow:hidden}
.zoom>div>div{height:100%;display:grid;grid-template:repeat(3,minmax(0,1fr))/repeat(3,minmax(0,1fr));gap:1.2vw}
.zoom img{width:100%;height:100%;min-height:0;object-fit:cover}
/* 5 cursor: a list that dims around the chosen line and shows its picture */
.picks a{transition:opacity .2s}.picks:is(:hover,:focus-within) a:not(:hover,:focus-visible){opacity:.35}
/* 7 micro: light follows the pointer round a card's edge; a label rolls */
.glow{position:relative;--x:50%;--y:50%}
.glow::after{content:"";position:absolute;inset:0;border-radius:inherit;padding:2px;background:radial-gradient(220px at var(--x) var(--y),var(--light),transparent);mask:linear-gradient(#000 0 0) content-box exclude,linear-gradient(#000 0 0);opacity:0;transition:opacity .25s;pointer-events:none}
.glow:is(:hover,:focus-within)::after{opacity:1}
.roll{display:inline-block;overflow:hidden;vertical-align:bottom;line-height:1.4;height:1.4em}
.roll span{display:block;transition:transform .3s cubic-bezier(.2,0,0,1)}.roll span::after{content:attr(data-t);display:block}
:is(a,button):is(:hover,:focus-visible) .roll span{transform:translateY(-50%)}
@media(prefers-reduced-motion:reduce){.over.curve::before,.over .pixels{display:none}.roll span{transition:none}}
@media(max-width:760px){.stack{grid-template-columns:1fr}.stack>h2{position:static}}
```

```js
// uses calm, seen, ease, jobs, wake, progress from section 3
const $$=(q,r=document)=>[...r.querySelectorAll(q)],clamp=x=>Math.min(1,Math.max(0,x)),mouse=matchMedia('(hover:hover) and (pointer:fine)');
// 1 handover: --p is 0 as the section's top enters the screen, 1 when it reaches the top. Rows of pixels drop away as it lands
for(const e of $$('.over .pixels'))e.innerHTML='<i></i>'.repeat(64);
const over=$$('.over').map(e=>[e,$$('.pixels i',e).map((n,i)=>[n,(3-(i>>4))*.16+((i*7919)%97)/97*.75])]);
jobs.push(()=>{for(const [e,px] of over){const p=calm.matches?1:clamp(1-(e.offsetTop-scrollY)/innerHeight);e.style.setProperty('--p',p);for(const [n,cut] of px)n.style.visibility=cut<(1-p)*1.2?'':'hidden'}return false});
// 3 parallax: depth .04 to .12; pictures only, never text people read
const deep=$$('[data-depth]');
jobs.push(()=>{for(const e of deep){const r=e.parentElement.getBoundingClientRect();e.style.translate=calm.matches?'none':`0 ${((r.top+r.height/2-innerHeight/2)*-e.dataset.depth).toFixed(1)}px`}return false});
// 4 a wall of pictures closes in on its middle one
for(const z of $$('.zoom'))jobs.push(()=>{if(seen(z)){const g=z.firstElementChild.firstElementChild,p=calm.matches?0:progress(z);g.style.transform=`scale(${1+p*p*(3-2*p)*2.1})`}return false});
// 5 letters thicken near the pointer (needs a variable font); screen readers get the whole word from aria-label
for(const h of $$('[data-near]')){h.setAttribute('aria-label',h.textContent);h.innerHTML=[...h.textContent].map(c=>`<span aria-hidden="true">${c===' '?'&nbsp;':c}</span>`).join('');
  const L=$$('span',h).map(e=>({e,w:0,to:0}));
  const aim=(x,y)=>{for(const l of L){const r=l.e.getBoundingClientRect();l.to=clamp(1-Math.hypot(x-r.left-r.width/2,y-r.top-r.height/2)/(innerWidth*.16))}wake()};
  h.addEventListener('pointermove',e=>{if(mouse.matches&&!calm.matches)aim(e.clientX,e.clientY)});h.addEventListener('pointerleave',()=>{for(const l of L)l.to=0;wake()});
  jobs.push(dt=>{let busy=false;for(const l of L){if(l.w===l.to)continue;l.w=ease(l.w,l.to,dt,10);l.e.style.fontVariationSettings=`"wght" ${Math.round(300+l.w*600)}`;busy=true}return busy})}
for(const u of $$('.picks')){const im=document.getElementById(u.dataset.show);for(const a of $$('a',u))for(const ev of['pointerenter','focus'])a.addEventListener(ev,()=>{im.src=a.dataset.img})}
// 6 media entrance: pictures travel from beyond the edges to a ring round the headline
for(const s of $$('.ring')){const k=$$('img',s);  // on tall screens they gather above and below, clear of the words
  jobs.push(()=>{if(!seen(s))return false;const p=calm.matches?1:progress(s),t=1-(1-clamp(p*1.35))**3;
  k.forEach((e,i)=>{const a=(i/k.length)*Math.PI*2+.5+(1-t)*.9,d=1+(1-t)*1.6,q=Math.sin(a),y=innerHeight>innerWidth?(q<0?-1:1)*(25+13*Math.abs(q)):35*q;e.style.transform=`translate(-50%,-50%) translate(${Math.cos(a)*36*d}vw,${y*d}vh)`});return false})}
// 7 light at the card's edge
for(const c of $$('.glow'))c.addEventListener('pointermove',e=>{const r=c.getBoundingClientRect();c.style.setProperty('--x',e.clientX-r.left+'px');c.style.setProperty('--y',e.clientY-r.top+'px')});
wake();
```

How the parts are written in HTML:

- **Handover**: wrap each pair as `<div><section class="hold">…</section><section class="over curve">…</section></div>`. Use `tilt` in place of `curve`, or `over` with `<div class="pixels" aria-hidden="true"></div>` inside and `--c` set to the section's colour. Both need a solid background.
- **Page transition**: put the CSS on both pages. For a picture that grows into the next page, give it the same `view-transition-name` on each.
- **Parallax**: `<div class="frame"><img data-depth=".1"></div>`, with a height on the frame.
- **Stack**: `<section class="stack"><h2>…</h2><ul><li style="--i:0">…</li></ul></section>`. Cards need solid backgrounds.
- **Wall**: `<section class="zoom"><div><div>` and nine pictures; the fifth fills the screen.
- **Ring**: `<section class="ring">`, about `240vh` tall, holding one sticky full-height `overflow:hidden` box with the headline and five to eight absolutely placed pictures.
- **Letters**: `data-near` on a short heading in a variable font. **List**: `<ul class="picks" data-show="imageId">`, with `data-img` on each link. **Card**: `class="glow"` with `--light`. **Label**: `<span class="roll"><span data-t="Work">Work</span></span>`.

Check each one with a mouse, on a phone, by keyboard and with reduced motion. The page must read well with every one of them switched off.

## Credits

Written for this skill, building on ideas from UI UX Pro Max by Next Level Builder (MIT) and Motion Design Skill by LottieFiles (MIT). The list of seven details follows a reel by @li.on.ai on Instagram; the eight unslop edits follow one by @pierredelcourr. The code is our own. three.js is MIT. GSAP is free, including for commercial sites, under its own no-charge licence.
