# Prebuilt parts

An option, not the starting point. Ready-made parts save hours on things that are the same everywhere, and make a site look like a thousand others when they carry its look. So: **buy the plumbing, make the face yourself.**

## When

| Use a prebuilt part for | Build it yourself |
|---|---|
| charts, date pickers, menus, dialogs, tables, carousels, file upload | the first screen |
| a small effect the chosen idea already calls for | the signature move |
| a React project that must be ready soon | a single HTML page: the code in this skill is lighter |
| something the person points at and asks for | the overall look, colours and type |

Order of work: decide the idea first (`research.md`), then look for a part that serves it. Never browse a library for ideas; that is how every site gets the same glowing card. At most **two** visible prebuilt parts on a site, from one library if possible.

If the person says "just use a ready-made design", do it: take one block as the skeleton, then do all of "Make it belong" below.

## Where

Checked December 2026. Licences change: read the current one before use.

| Library | Good for | Needs | Licence |
|---|---|---|---|
| [React Bits](https://reactbits.dev) | text effects, photo galleries, cards, backgrounds | React; many parts add motion, gsap, ogl or three | MIT with Commons Clause: free in any site, also paid work. **Never pass on the parts themselves**, in a kit, a template or a skill |
| [Watermelon UI](https://ui.watermelon.sh) | whole page sections, dashboards, templates | React, Tailwind | MIT in its public repository. Some parts are modelled on other people's designs ("Inspired by"), so check that note |
| [Kokonut UI](https://kokonutui.com) | cards, buttons, inputs, AI chat parts | React, Tailwind, Motion | MIT for the free parts. The Pro ones are paid: only if the person has bought them |
| [Apache ECharts](https://echarts.apache.org) | any chart, maps, 3D with an add-on | nothing; works on a plain page | Apache 2.0: keep its notice |
| [Anime.js](https://animejs.com) | precise sequences, SVG drawing, text, scroll | nothing; works on a plain page | MIT |

Get a part, inside the person's project only:

```bash
npx shadcn@latest add @react-bits/PixelCard-JS-CSS     # JS or TS, then CSS or TW (Tailwind)
npx shadcn@latest add @kokonutui/card-flip
npx shadcn@latest add https://registry.watermelon.sh/r/NAME.json
npm i echarts animejs
```

Look at what a part brings before adding it: read its source, its extra packages and its size. If the site cannot be reached, the same code is in the library's GitHub repository.

## Make it belong

A part is finished when nobody can tell which library it came from.

1. **Colours**: only the site's own, through its variables. Remove the part's gradients, glow, shadows and dark default.
2. **Shape**: the site's corners, lines and spacing. Default 16 to 24 px rounded cards give it away first.
3. **Type and words**: the site's typefaces and real content. No demo text, demo photos or logos.
4. **Movement**: the site's curve and speed. One part must not bounce while the rest glides.
5. **Meaning**: change its raw material into the subject's. Pixels become chocolate squares.
6. **Cut** every option and package the page does not use.
7. **Check**: keyboard, phone, reduced motion, size, and `slop-check.js`. Then the swap test again.

## Two small examples

A chart that looks like the page. Import only what is used: the full build is about 370 KB zipped, this is about 170. For one plain bar chart, a few HTML bars are lighter still.

```js
import * as echarts from 'echarts/core';import {BarChart} from 'echarts/charts';import {GridComponent,AriaComponent} from 'echarts/components';import {SVGRenderer} from 'echarts/renderers';
echarts.use([BarChart,GridComponent,AriaComponent,SVGRenderer]);
const css=getComputedStyle(document.documentElement),v=n=>css.getPropertyValue(n).trim(),calm=matchMedia('(prefers-reduced-motion: reduce)').matches;
const el=document.getElementById('chart'),chart=echarts.init(el,null,{renderer:'svg'});   // el needs a height
chart.setOption({
  animation:!calm,aria:{enabled:true},textStyle:{fontFamily:v('--text'),fontSize:18,color:v('--ink')},color:[v('--accent')],
  grid:{left:64,right:120,top:0,bottom:0},xAxis:{type:'value',show:false},     // numbers sit on the bars, so no axis, grid or legend
  yAxis:{type:'category',data:['85%','70%','55%'],axisLine:{show:false},axisTick:{show:false},axisLabel:{fontSize:20,fontWeight:700,color:v('--ink')}},
  series:[{type:'bar',data:[34,28,22],barWidth:'62%',label:{show:true,position:'right',formatter:'{c} squares',fontSize:18,color:v('--ink')}}]
});
new ResizeObserver(()=>chart.resize()).observe(el);
```

A row that builds as it comes into view, with Anime.js 5. Older examples written as `anime({…})` are for version 3 and will not run.

```js
import {animate,stagger,onScroll} from 'animejs';
if(!matchMedia('(prefers-reduced-motion: reduce)').matches)
  animate('.row i',{scale:[0,1],delay:stagger(25),duration:350,ease:'outQuart',autoplay:onScroll({target:'.row'})});
```

Tell the person which parts are prebuilt, and keep each licence notice in the project.
