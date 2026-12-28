# Scroll film (video controlled by scroll)

Draw numbered stills on a canvas. Setting `video.currentTime` on scroll stutters on many phones because ordinary video can only jump cleanly to its keyframes.

**Footage**: the person's clip, a render from a scene from live-3d.md, or a page captured with scripts/render.mjs. Best is one slow continuous shot with no cuts, 3–6 seconds, locked exposure. If there is no footage, say so and offer to render it in 3D; do not fake a product they sell.

```bash
# about 60–120 stills in all: choose fps = stills / clip seconds
mkdir -p frames
ffmpeg -i clip.mp4 -vf "fps=18,scale=1280:-2:flags=lanczos" -c:v libwebp -quality 50 -start_number 0 frames/%04d.webp
du -sh frames && ls frames | wc -l
```

Budget: 6 MB or less for desktop, and a second set at 720 px wide for phones when the film is heavy. If too big, lower the width, then quality, then the number of stills. Allow 1.5 to 3 screens of scroll per film.

```js
{ // uses progress, seen, ease, jobs, wake, redraw, calm from website.md
const sec=document.querySelector('.film'),cv=sec.querySelector('canvas'),cx=cv.getContext('2d'),N=90,im=[];let cur=0,drawn=-1,go=false;
const load=i=>new Promise(ok=>{const g=new Image();g.onload=()=>{im[i]=g;if(Math.abs(i-cur*(N-1))<9){drawn=-1;wake()}ok()};g.onerror=ok;g.src='frames/'+String(i).padStart(4,'0')+'.webp'});
// first and last, then every 16th, 8th… so a rough film exists almost at once; six at a time
const start=async()=>{go=true;const q=[...new Set([0,N-1,...[16,8,4,2,1].flatMap(s=>Array.from({length:Math.ceil(N/s)},(_,i)=>i*s))])];let n=0;
  await Promise.all(Array.from({length:6},async()=>{while(n<q.length)await load(q[n++])}))};
new IntersectionObserver((e,o)=>{if(!go&&e.some(x=>x.isIntersecting)){o.disconnect();start()}},{rootMargin:'150% 0px'}).observe(sec);
const near=i=>{for(let d=0;d<N;d++){if(im[i-d])return i-d;if(im[i+d])return i+d}return -1};
const draw=g=>{const W=cv.width,H=cv.height,s=Math.max(W/g.naturalWidth,H/g.naturalHeight),w=g.naturalWidth*s,h=g.naturalHeight*s;cx.drawImage(g,(W-w)/2,(H-h)/2,w,h)};
new ResizeObserver(()=>{const d=Math.min(devicePixelRatio,1.5);cv.width=cv.clientWidth*d;cv.height=cv.clientHeight*d;drawn=-1;redraw()}).observe(cv);
jobs.push(dt=>{if(!seen(sec))return false;const to=calm.matches?.5:progress(sec);cur=ease(cur,to,dt,12);
  const i=near(Math.round(cur*(N-1)));if(i>=0&&i!==drawn){draw(im[i]);drawn=i}return cur!==to});
}
```

Keep stills as `Image` elements. Turning them all into `ImageBitmap` holds every frame uncompressed (90 frames at 1280×720 is about 330 MB) and crashes phones. Put text over a gradient or a calm part of the shot.

For a long clip where stills would be too heavy, scrub a real video, encoded so every frame is a keyframe: `ffmpeg -i clip.mp4 -an -vf scale=1280:-2 -c:v libx264 -g 1 -crf 26 -pix_fmt yuv420p -movflags +faststart scrub.mp4`. Test on a real iPhone.
