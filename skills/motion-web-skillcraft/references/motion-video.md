# Motion graphics video

**Settle first** (use the default unless told otherwise): shape 1920×1080, or 1080×1920 for Reels, TikTok and Shorts; 30 fps; 10–20 s; sound on, but understandable muted.

**Script, pictures and rules of movement** come first: read `motion-craft.md`.

**Storyboard in a table before animating**: time, picture, words, sound, and how it *becomes* the next shot.

- Frame 1 already shows something worth stopping for, with the subject visible. It is often the thumbnail.
- One idea per shot. A shot is 1.5–3.5 s. Words stay up at least 0.3 s per word, 1 s minimum, after they stop moving.
- Join shots by matching: a dot grows into the next background, bars become the product. Avoid a string of fades, and leave no empty frame at a cut.
- Choose a tempo and cut on the beat: at 120 BPM a beat is 0.5 s.
- Things overlap: the next move begins before the last one ends. Follow the main action with one smaller echo of it. Hold still sometimes; stillness makes the next move hit.
- Hold the final card, with name and action, for at least 1.5 s.
- Vertical video: keep words out of the top 14%, bottom 22% and right 14%, where the apps put their buttons.
- Text at least 1/22 of the frame's short side; bigger for phones.

Type follows `type.md`: one or two families, and every title in one typeface, one style, one colour. The next picture may use another colour.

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

**Renderer.** It needs `npm i playwright-core` in the working folder, ffmpeg, and Chrome or Edge, which it finds itself (`node SKILL/scripts/check-setup.mjs` says what is missing). `SKILL` is this skill's folder. Run it from the folder that holds the page:

```bash
node SKILL/scripts/render.mjs page.html out.mp4 1920 1080 30 10 track.wav   # width height fps seconds [audio]; without .mp4 it writes stills
```

**Look before the full render**: 4 stills a second, tiled into one picture, then read it like a comic.

```bash
node SKILL/scripts/render.mjs page.html look 960 540 4 10
ffmpeg -y -framerate 1 -i look/%04d.jpg -vf "scale=380:-1,tile=5x8:padding=4" -frames:v 1 sheet.jpg
```

**Sound**: use the person's track or voiceover, or a simple score you synthesise with hits on the cuts. Never use a commercial song without a licence they hold. Aim for about −14 LUFS with peaks under −1 dB, fade the end, and check with `ffmpeg -i out.mp4 -af ebur128=peak=true -f null -`.

**No browser or ffmpeg?** Deliver the page, which plays as a preview, and say plainly that the MP4 still has to be rendered. If the project already uses Remotion, After Effects or another tool, keep the storyboard rules and work in that tool.
