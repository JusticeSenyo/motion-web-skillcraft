# Seven details that make it feel expensive

A cheap-looking site and a costly one often hold the same content. The difference is how things arrive and answer. Go through all seven when planning, then **use two or three**, chosen because they suit the subject. All seven at once is a demo reel, and visitors came for information. Details never rescue a weak idea or slow down a task: get the direction right first.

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

The code below covers all seven; copy only the parts you use. It needs the loop from website.md.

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
// uses calm, seen, ease, jobs, wake, redraw, progress from website.md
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
