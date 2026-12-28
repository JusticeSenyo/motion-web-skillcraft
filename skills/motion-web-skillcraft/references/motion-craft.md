# Motion craft: script, picture, movement

For video, after the person has answered the questions and picked a direction (`guide.md`), and before the storyboard. `motion-video.md` holds the technical side: format, renderer, sound. What moves here also holds for a website's one big scene.

## 1. The script is the building material

No effect repairs a weak script. Write it first, read it aloud, cut a third.

| Part | Share | Job |
|---|---|---|
| Opening | first 1.5 s | a claim, a question or a picture that breaks what people expect ("This is not one cloth") |
| Problem or curiosity | about a quarter | why it matters to them |
| Showing it | about half | the thing itself at work, one point at a time |
| Action | last tenth, at least 1.5 s | name, and one thing to do |

- Phrases of two to five words. **One phrase, one picture, one idea.**
- A 15 s film holds 5 to 8 pictures, a 40 s explainer about 12 to 15. Shorter is quick, longer is calm: choose, then stay near it.
- With a voiceover, get the time of each word (from the person's file, or by listening) and let every word arrive **on** its sound, never before it. Without one, put the words on the beat.

## 2. An object for every phrase

Say each phrase with a thing people know, not with an icon: *it is about structure* is a column, *hidden* is a magnifying glass over a wall, *strategy* is a chess piece, *attention* is an eye. Better still, **use the subject's own things**: the strip, the shuttle and the seam in a film about weaving.

Test: with sound and words off, can someone still tell the story? Then the picture works. If a picture could sit in any other film, look again.

Three ways to get them: draw them in code (flat, few shapes, exact), use the person's photos cut out from their background, or model them in 3D. No film stills, cartoon characters or logos that are not theirs. Many popular edits use them; the rights belong to someone else.

**One world.** Two or three flat colours from the subject, one ground per part of the film, one light, one family of shapes, small quiet details at the edges. The strongest colour appears where the eye should go, and nowhere else.

**Words.** One typeface, and **one colour and style per picture**. Contrast comes from size: a small line, then the key word three times larger. Mixing in an italic or tinted word is the fashion in edits; leave it out unless the person asks.

## 3. Contrast makes people look

If a shot is dull, do not add an effect. Set two opposites next to each other, one pair at a time:

**size** small, then huge · **speed** slow, then a snap · **density** one thing, then twenty-four · **colour** all muted, one bright · **shape** many squares, one circle · **sound** busy, then a gap.

Show the point with the point: when the words say "fast", something is fast. When they say "24", twenty-four things arrive.

## 4. Eight rules of movement

1. **Never at one speed.** Arrive fast and slow down, leave slowly and speed up, travel with both. Constant speed is only for things that turn for ever.
2. **Never all at once.** Give things in a group 40 to 80 ms between them. The whole group is done within 0.6 s, unless the count is the point.
3. **Pull back, then go.** Before a big move, a small one the other way, about a sixth of the distance.
4. **Go a little too far, then settle.** 5 to 15% for light things, none for heavy or solemn ones.
5. **Leave faster than you arrive**, in about half the time.
6. **Never quite still.** A held picture breathes by a few pixels, or the camera creeps in 3 to 5%. Words people are reading stand still.
7. **Weight.** Heavy things start late, stop hard and shake the frame. Soft things squash by up to 15% and keep their volume. Loose parts arrive after the thing they hang from. Living and thrown things move in arcs.
8. **One thing at a time.** When something important moves, the rest holds, dims or gets out of the way.

## 5. The effects by name, and what each is for

People ask for these by name. Pick **three or four per film** that suit the script, and use each for its reason.

| Name | What it is | Use it for |
|---|---|---|
| Zoom through | the camera dives into something and comes out elsewhere | opening, going from whole to detail |
| Pop-in | bounces into view | a message, a small new thing |
| Overshoot | goes past, settles back | keeping movement from feeling robotic |
| Impact shake | the frame shakes when something lands | weight, a stamp, a slam |
| Count-up | a number runs to its value | one real figure |
| Kinetic type | letters and words themselves act | the key line |
| Typewriter | one letter at a time | a chat, a command, a letter |
| Line draw | a line draws itself | a route, a chart, a seam, a signature |
| Mask transition | the next picture opens inside a growing shape | going into a place, a last card |
| Shape transition | shapes sweep across and uncover the next picture | a change of chapter |
| Liquid transition | liquid floods in and becomes the next picture | drinks, paint, cosmetics |
| Shape morph | one form becomes another | showing that two things are the same |
| Liquid motion | shapes stretch and merge like drops | soft switches, joining |
| Flip | turns over like a card | before and after, front and back |
| Parallax | near things pass faster than far ones | depth in a flat picture |
| Motion trail | fading copies follow | speed, a path |
| Particles | many small parts scatter or gather | dust, crumbs, stars, a crowd |
| Burst | lines shoot out as something appears | a small reward. Once |
| Light sweep | a band of light glides over a surface | metal, glass, a card |
| Glitch | the picture breaks up for a moment | faults, games, night. Rarely right |

**Joins.** The best join is a match: the last shape of one picture is the first of the next. Then the whip, a fast slide to the next place with blur. Then a hard cut on the beat. Use one kind for most joins, and one special join once.

## 6. The kit

Every value comes from the time `t`, so any frame can be drawn on its own. Works with canvas, SVG or HTML.

```js
const clamp=v=>Math.min(1,Math.max(0,v)),on=(t,at,len)=>clamp((t-at)/len),mix=(a,b,k)=>a+(b-a)*k;   // on: 0..1 progress of one move
const out=k=>1-(1-k)**4,inn=k=>k**3,both=k=>k<.5?8*k**4:1-(-2*k+2)**4/2;                    // arrive, leave, travel
const over=k=>k<=0?0:k>=1?1:1-Math.exp(-7*k)*Math.cos(9*k)*(1-k);                           // goes a little too far, then settles
const wind=k=>k<.32?-.16*Math.sin(k/.32*Math.PI/2):mix(-.16,1,inn((k-.32)/.68));             // pulls back first, then goes and hits
const shake=(t,at,p)=>t<at?[0,0]:[Math.sin((t-at)*71)*p*Math.exp(-(t-at)*9),Math.cos((t-at)*83)*p*Math.exp(-(t-at)*9)];   // p: 10 to 30 px
const alive=(t,s,a)=>Math.sin(t*1.1+s*2.4)*a;                                                // s: which thing it is, a: 4 to 10 px
// a group: over(on(t,2+i*.055,.6))     leaving: inn(on(t,to-.2,.2))
```

A word rises from behind its own baseline, and leaves in half the time. It shrinks to fit, so no long word runs out of the frame:

```js
const SAFE=845;                                         // of 1080: the apps cover the right edge
function say(t,str,px,py,size,at,to,col){const a=over(on(t,at,.55)),b=inn(on(t,to-.2,.2));if(t<at||b>=1)return;
  x.save();x.font=`${size}px ${FACE}`;size*=Math.min(1,SAFE/x.measureText(str).width);x.font=`${size}px ${FACE}`;x.fillStyle=col;
  x.beginPath();x.rect(0,py-size*.86,W,size*1.1);x.clip();x.fillText(str,px,py+(1-a)*size*1.15-b*size*1.2);x.restore()}
```

**Real motion blur** is what makes fast moves look filmed. Draw several moments of the same frame over each other, only where something is fast. `frame(t)` draws the picture on canvas `cv` with context `x`:

```js
const fast=[[1.85,3.6],[4.3,5.2]],buf=new OffscreenCanvas(W,H),bx=buf.getContext('2d');let now=0;   // seconds that hold a fast move
window.seek=t=>{now=t;const n=fast.some(([a,b])=>t>=a&&t<=b)?8:1;if(n===1)return frame(t);
  bx.globalAlpha=1;for(let i=0;i<n;i++){frame(t+i/n/60);bx.globalAlpha=1/(i+1);bx.drawImage(cv,0,0)}   // half a frame long, like a film camera
  x.setTransform(1,0,0,1,0,0);x.drawImage(buf,0,0)};
```

Numbers that count must read `now`, not `t`, or the blur mixes two figures.

**Libraries** work if time drives them. GSAP and Anime.js: a paused timeline and `seek` (Anime.js counts in milliseconds). ECharts: `animation:false`, and set the values for each frame. React Bits and similar parts run on their own clock, so they suit pages, not rendered films.

## 7. Before you show it

- The first frame alone would stop someone, and already holds words or the subject.
- Look at single frames through every join, five or six of each: nothing empty, nothing cut off, blur in the right direction.
- Each fast move has a sound: a knock for a landing, a rush of air for a whip, silence before the biggest one.
- Three things to remember is two too many. Which one stays?

`examples/film-vertical` puts this together in 16 seconds: overshoot, count-up, zoom through, motion trail, pull back and impact, line draw, whip, and the sun that opens into the last card.
