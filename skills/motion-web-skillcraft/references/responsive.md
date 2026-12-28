# Every screen, and every size in between

Most people will open the site on a phone, often on a slow line, with one hand. So the phone version is not the desktop page made narrow. **It is designed first, and it must be as good or better.** And whoever drags the window, turns the phone or folds it must never catch the page broken, not even for one frame.

## 1. Design the phone first

Before any wide layout, draw the 390 × 844 screen and answer:

- **What is on the first screen?** The subject large, the name, one button, all without scrolling. If the desktop has an effect here, the phone has one of its own, not a missing one.
- **Where is the thumb?** The main button in the lower half, at least 48 px high, full width if it helps. Nothing important in the top corners.
- **What changes, not only shrinks?** Give each scene its own phone version:

| Desktop | Phone |
|---|---|
| picture beside words | picture in the upper half, words below, picture larger than you dare |
| mouse moves, hover reveals | finger drags, a tap, or it plays once as it comes into view. Nothing may exist only on hover |
| labels around an object | one label at a time, as the object turns to that part |
| row of cards | a row that swipes and snaps, with the next one peeking in, or a plain list |
| wide menu | two or three words that fit, or one Menu button with a full screen of large links |
| wide table | the two columns that matter, the rest on tap |
| wide heading in one line | its own line breaks, set tall. Narrow screens love tall type |

- **Use what phones do better**: a tap that calls, opens a map or starts a WhatsApp message with the order written in it, the camera for a file, swipes, a sticky button for the one thing to do.
- **Weight**: the first screen under 1 MB on a phone, smaller pictures (`srcset`, `sizes`), half the film's stills, pixel ratio at most 1.5 for 3D.

Then let the wide layout grow out of it (`min-width` queries).

## 2. Let it flow, do not jump between fixed sizes

- Sizes come from the space there is: `clamp()`, `min()`, `fr`, `%`, `svh`, `aspect-ratio`. Fixed pixel widths only for things a finger touches.
- Grids that decide for themselves: `repeat(auto-fit,minmax(min(100%,280px),1fr))`. The `min(100%,…)` stops it from being wider than a small phone.
- Parts that live in different places ask their own box, not the window: `container-type:inline-size` and `@container (min-width:520px)`.
- `minmax(0,1fr)` and `min-width:0` on grid and flex children, or one long word pushes the page sideways.
- A break point stands where the design stops looking right, not at the size of a device. Between two of them everything still moves smoothly.
- **Type**: `clamp(smallest, a part in rem + a part in vw, largest)`. A pure `vw` size cannot be enlarged by people who need to. The longest word at the smallest size must fit in 280 px.
- Low and wide counts too: a phone on its side is 844 × 390. Scenes use `@media (max-height:480px)` to put words beside the picture, and never a height that does not fit.
- Very wide: above 1600 px, content stays readable (`max-width`), while pictures and grounds go to the edges.
- Notches: `viewport-fit=cover` only together with `env(safe-area-inset-*)`.

## 3. Resizing as fast as anyone can

Pages break here for five reasons. The shared loop in `website.md` already answers them; keep it that way in every scene you add.

1. **A canvas is emptied when its size changes.** If it is redrawn in the next frame, it flashes. So set the size and **draw in the same `ResizeObserver` call**, by ending it with `redraw()`.
2. **Smoothing lags behind.** While the size changes, everything goes straight to its place. `ease` does so when `snap` is on.
3. **Numbers measured once are wrong now.** Never keep a width, a height or an offset from page load. Read them in the job, or measure again in the observer. Things split into letters or lines are split again, or not split into lines at all.
4. **The reader loses their place.** When text gets longer, the page moves under them. The loop remembers the section and the point in it, and goes back there.
5. **A phone's address bar changes the height while scrolling.** Use `svh` for full screens and do not treat that small change as a resize, or the scene jerks.

Also: no "wait until resizing has stopped" timers, since that is the moment people see it broken. No reload. No CSS transition on width, height, font size or grid columns, or the page swims behind the window. A menu or window that is open stays open and still fits. Text that someone typed stays.

GSAP: put scenes in `gsap.matchMedia()` and use function values with `invalidateOnRefresh:true`. In React, read sizes from a `ResizeObserver`, not from `window.innerWidth` in state on every resize.

## 4. Prove it

```
npm i playwright-core
node SKILL/scripts/resize-check.mjs http://localhost:3000/ --shots shots     # or a folder: ./my-site
```

`SKILL` is this skill's folder. It uses the Chrome or Edge on the computer. It opens the page at 13 sizes from 320 to 2560 px, phones on their side included, from top to bottom, then throws 84 sizes at one open page as fast as it can. It reports sideways scroll, words cut off or off the side, broken words, text and buttons too small for a finger, fields that make phones zoom, stretched or flashing canvases, lost reading place, and any difference from a page opened fresh at that size. Fix all, or say why not.

Then **look at the phone pictures it saved, one by one, before the desktop ones**, and ask: would I show this version first? If the desktop one is better, the phone version is not finished. Test on a real phone when there is one, and say so when there was none.
