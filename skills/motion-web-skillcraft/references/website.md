# Website: plan, page and the scroll loop

1. **Outline the scroll as a story**: for each section, what the visitor learns, what moves, and how many screens tall it is. One or two scroll-driven scenes per page; the rest are ordinary, beautifully set sections. A page that performs in every section is tiring.
2. **Pick the lightest technique that does the job:**

| Want | Use |
|---|---|
| Things arriving, hover, menus | CSS transitions |
| Scroll-linked fades or parallax | CSS `animation-timeline: view()` inside `@supports`, as an extra; the page must be complete without it |
| Object the visitor sees from many sides, takes apart or recolours | Live 3D (live-3d.md) |
| Photoreal or filmed motion tied to scroll | Scroll film (scroll-film.md) |
| Many elements in one precise sequence | GSAP timeline, with ScrollTrigger `scrub` |
| The finish that makes a site feel expensive: how sections, pages, pictures and the pointer behave | One or two of the seven details (details.md) |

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
const jobs=[];let raf=0,last=0,snap=false;            // each job(dt) returns true while it still needs frames
const run=dt=>{let busy=false;for(const j of jobs)if(j(dt))busy=true;return busy};
const tick=now=>{const dt=Math.min(.05,Math.max(0,(now-last)/1000));last=now;const busy=run(dt);snap=false;raf=busy?requestAnimationFrame(tick):0};
const wake=()=>{if(!raf){last=performance.now();raf=requestAnimationFrame(tick)}};
// last line of every ResizeObserver: draws at the new size before the browser paints, so nothing flashes or lags behind
const redraw=()=>{snap=true;run(0);snap=false;wake()};
addEventListener('scroll',wake,{passive:true});calm.addEventListener('change',wake);
// frame-rate independent smoothing; jumps straight there under reduced motion and while the window changes size
const ease=(cur,to,dt,k=9)=>calm.matches||snap||Math.abs(to-cur)<.0004?to:cur+(to-cur)*(1-Math.exp(-k*dt));
{ // a new width, or a turned phone: keep the reader at the same place. A phone's address bar sliding away is not a new size
let place=null,w=innerWidth,h=innerHeight,hold=0;
addEventListener('scroll',()=>{if(performance.now()<hold)return;const e=scrollY>40&&document.elementFromPoint(innerWidth/2,innerHeight/2)?.closest('section,article,footer'),r=e&&e.getBoundingClientRect();place=e?[e,(innerHeight/2-r.top)/r.height]:null},{passive:true});
addEventListener('resize',()=>{if(innerWidth===w&&Math.abs(innerHeight-h)<150)return wake();w=innerWidth;h=innerHeight;hold=performance.now()+300;
  if(place&&!document.activeElement?.matches('input,textarea')){const r=place[0].getBoundingClientRect();scrollBy({top:r.top+place[1]*r.height-innerHeight/2,behavior:'instant'})}snap=true;wake()})}
```

**Interface motion**: hover and press respond within 100–150 ms; menus and cards 200–350 ms; dialogs 300–400 ms. Arrive decelerating, leave accelerating and about a third faster. Stagger lists 30–60 ms, under 500 ms in all. Animate `transform` and `opacity` only. Let a new action interrupt a running one. Font-width animation re-lays out text each frame: fine in a video, only for one short moment on a page.

**Stack**: match the project's own. With none, one HTML file with CSS and modules is enough for a landing page. In React, create scenes in an effect and undo everything in its cleanup (listeners, observers, `renderer.dispose()`, GSAP `context.revert()`).

## Rules that cannot slip

- **Reduced motion**: every scene shows one good still, and all words remain. Test it.
- **First view**: headline and button readable before 3D or film loads. Largest paint under 2.5 s, layout shift under 0.1. Load 3D and frames after the text, and films only when near.
- **Phone**: no sideways scroll at 360 px, 44 px targets, 16 px or larger body text, `svh` rather than `vh` for full-height scenes.
- **Keyboard**: visible focus, real links and buttons, a description on each canvas.
- **Finish**: a complete page has navigation, a clear action, and a footer. Check hover, focus, empty and error states of anything interactive.
