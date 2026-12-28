# Live 3D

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
  c.aspect=w/h;c.updateProjectionMatrix();K=w/h<.95?tall:wide;dirty=true;redraw()}).observe(cv);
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

## A 3D site from a business profile

What makes the good ones work is not the 3D. It is **one thing, huge, in a world of its own colour, changing into the next thing that must be said**. The steps:

1. **Find the object.** From the profile, take the thing people pay for or the tool that makes it. One object, not a scene of props. Dust, stars and floating bits that have nothing to do with the business are filler.
2. **Find its change.** Ask what is true about it that nobody sees. It opens, is poured, unrolls, is unveiled, is built, is chosen, turns into the thing you take home. That change is the signature.
3. **Pick a form:**

| Form | Good for | What scrolling or pointing does |
|---|---|---|
| Product on a stage | one costly object | turn, come close, open, name the parts |
| One thing becomes another | made, cooked or built things | raw material, work, finished product |
| Cut-open place | shop, gym, restaurant, clinic | walls lift; tapping a room shows it |
| Pick your place | seats, cabins, flats, plots | pointing at a part shows its price and free dates |
| The range on a line | clothes, books, drinks, figures | the row slides, the chosen one steps forward |
| A small world | travel, transport, sport | the camera follows the vehicle |

4. **Write the acts first**, as a table: act, what the object does, ground colour, headline, label. Three to five acts, about 1.5 screens each. Act one shows the name, the object and the button at once.
5. **Give every act its own ground.** The whole screen changes colour with the story. It costs nothing and does more than any effect.
6. **Put the name behind the object**, set as wide as the screen in HTML, with the canvas transparent above it. Small text sits in the corners, so the middle belongs to the object.
7. **Then stop performing.** After the last act come ordinary, fast sections: real photos from the profile, prices, how to order, where. The story must have a way past it: the button on the first screen jumps straight there.

**Can you model it?** Things made of simple shapes (bottles, jars, boxes, pots, rings, chains, tools, fruit, furniture, bars) can be built well in code. Faces, clothes on people, plates of food and exact shoes cannot: ask for a `.glb` or photos, use a photo or a film instead, or an image-to-3D tool the person already has. A model you built is an illustration. If it stands for a real product on sale, say so to the person and show the real photo beside the price.

**Light it like a photographer.** Clear or white things need something dark to reflect, or they turn into flat grey: put dark panels in the environment, or a deeper ground. Dark or thin metal on a dark ground vanishes: add a light from behind for a bright edge. Look at the object in every pose; the front view of a flat thing is often its worst.

### The stage: one canvas, several acts

The HTML is the sticky stage from website.md: one child of `.words` per act, each `150svh` tall and the last one `100svh`, with its text in an inner box one screen tall. The name is an `h1` inside `.stick`, before the canvas. This code replaces the single-object `K`, `at` and `jobs` above; keep the renderer, camera and light.

```js
// uses calm, seen, ease, jobs, wake, redraw from website.md
const clamp=x=>Math.min(1,Math.max(0,x)),smooth=x=>(x=clamp(x))*x*(3-2*x),mix=(a,b,t)=>a+(b-a)*t;
const sec=document.querySelector('.stage'),cv=sec.querySelector('canvas'),acts=[...sec.querySelectorAll('.words>*')];
// where we are, in acts: 1.5 is halfway from the second to the third. Each act holds still for a while, then changes over
const actNow=()=>{let i=0;while(i<acts.length-1&&acts[i+1].getBoundingClientRect().top<=0)i++;if(i===acts.length-1)return i;const r=acts[i].getBoundingClientRect();return i+smooth((-r.top/r.height-.3)/.7)};
// one value, or one row of values, per act, read at any moment between them
const at=(K,a)=>{const i=Math.min(K.length-2,Math.floor(a)),t=a-i;return Array.isArray(K[i])?K[i].map((v,j)=>mix(v,K[i+1][j],t)):mix(K[i],K[i+1],t)};
const rgb=h=>[1,3,5].map(i=>parseInt(h.slice(i,i+2),16));
const grounds=['#cfe39c','#12402c','#e8762b'].map(rgb),inks=['#2f1710','#e9f3cd','#2f1710'];      // one per act
const paint=a=>{sec.style.setProperty('--ground',`rgb(${at(grounds,a).map(Math.round)})`);sec.style.setProperty('--ink',inks[Math.round(a)]);sec.style.setProperty('--first',clamp(1-a*3));   // --first fades the name
  for(const e of acts){const y=e.getBoundingClientRect().top/innerHeight;e.firstElementChild.style.opacity=Math.min(clamp((.55-y)*3),clamp((y+.42)*5))}};   // words are gone before they cross the picture
let act=actNow(),dirty=true,show=null;   // `show` is set once 3D has loaded; colours and words work without it
jobs.push(dt=>{if(!seen(sec)||document.hidden)return false;const to=calm.matches?Math.round(actNow()):actNow(),was=act;act=ease(act,to,dt,7);paint(act);
  if(act!==was||dirty){show?.(act);dirty=false}return act!==to});
wake();
// after the 3D has loaded: per act [side, up, size, spin, tilt]; side and up are fractions of the view
const VH=2*c.position.z*Math.tan(c.fov*Math.PI/360),wide=[[0,0,.9,.3,.4],[.2,0,.75,0,.1],[.2,0,.75,-.4,-.2]],tall=[[0,.1,.5,.3,.4],[0,.16,.45,0,.1],[0,.16,.45,-.4,-.2]];
const size0=new T.Box3().setFromObject(world).getSize(new T.Vector3()).y,v=new T.Vector3();
// labels: <span class="tag" data-at="x,y,z" data-act="1">Sweet white pulp</span> inside .stick, pointing at a place on the model
const tags=[...sec.querySelectorAll('.tag')].map(e=>({e,act:+e.dataset.act,p:new T.Vector3(...e.dataset.at.split(',').map(Number))}));
show=a=>{const w=cv.clientWidth,h=cv.clientHeight,small=w/h<.95,[x,y,size,spin,tilt]=at(small?tall:wide,a);
  world.scale.setScalar(size*VH/size0*(small?1:Math.min(1,c.aspect/1.7)));world.position.set(x*VH*c.aspect,y*VH,0);world.rotation.set(tilt*.6,spin,-tilt);
  // here: move the parts, using smooth(a) for the first change, smooth(a-1) for the second …
  world.updateMatrixWorld();
  for(const g of tags){v.copy(g.p).applyMatrix4(world.matrixWorld).project(c);g.e.style.opacity=clamp(1-Math.abs(a-g.act)*7);g.e.style.transform=`translate(${Math.min((v.x+1)/2*w+84,w-g.e.offsetWidth-12)}px,${(1-v.y)/2*h-13}px)`}
  r.render(s,c)};
dirty=true;wake();   // also set dirty=true and call redraw() in the ResizeObserver
```

```css
.stage{background:var(--ground);color:var(--ink)}
.name{position:absolute;inset:0;display:grid;place-items:center;font-size:min(27vw,62vh);opacity:var(--first,1)}.stick canvas{position:absolute;inset:0}
.words>*{height:150svh;min-height:0;padding-block:0;justify-content:flex-start}.words>:last-child{height:100svh}
.words>*>div{height:100svh;display:flex;flex-direction:column;justify-content:flex-end;align-items:flex-start;gap:16px;padding-bottom:7vh}
.tag{position:absolute;left:0;top:0;white-space:nowrap;opacity:0}.tag::before{content:"";position:absolute;right:calc(100% + 10px);top:50%;width:70px;height:2px;background:currentColor}
@media(max-width:1100px){.tag{display:none}}
```

**One thing into another.** Keep the same count: forty beans become forty squares. Use one `InstancedMesh`, give each item a place for every act, blend between places with a small delay per item, and blend the shape by writing `mix(roundShape, boxShape, t)` into the shared geometry, then `computeVertexNormals()`. The full example is `examples/3d-story` in the repository.
