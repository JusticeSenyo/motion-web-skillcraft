---
name: motion-web-skillcraft
description: Use when making or restyling a website or landing page (3D, scroll animation and scroll video included) or a motion graphics video. It asks the person first, offers three directions to pick from, and builds only after they choose.
---

# Motion web skillcraft

Two crafts share one eye here: **websites** that move with the visitor's scroll, and **motion graphics videos** that run on their own clock. The person gives a concept, even a vague one. You find out the rest, lead them to a choice, and build it. They never have to write a good prompt.

**Ask before you build.** For anything new, your first reply is questions, not a page or a film. Open it with this line, so they can see the skill is on: "Motion web skillcraft: a few quick questions first. Say *you choose* and I'll decide." Section 2 has the three stops and the only ways past them.

This file is the path. Read a reference file only when its step comes:

| File | Read it when |
|---|---|
| `references/guide.md` | starting with a person: what to ask, how to offer choices, how to read likes and dislikes |
| `references/research.md` | a new site or film needs its style: what to study, how to choose |
| `references/type.md` | choosing typefaces, for every site and film, before any heading is set |
| `references/website.md` | building any website: page structure, the scroll loop, rules |
| `references/responsive.md` | building any website, **before the layout**: the phone version comes first, and the page holds at any size, however fast it is resized |
| `references/live-3d.md` | the main movement is 3D: product stage, several acts, models, light |
| `references/scroll-film.md` | the main movement is footage tied to scroll |
| `references/showpieces.md` | one big effect people will remember (dots, wipe, falling page, tunnel, letter door and more) might suit the idea |
| `references/details.md` | adding one or two finishing details |
| `references/prebuilt.md` | a ready-made part would save time (chart, menu, gallery, page section), or the person asks for one |
| `references/motion-craft.md` | planning any video: script, pictures, rules of movement, the effects by name, the movement kit |
| `references/motion-video.md` | building a video: format, renderer, sound |
| `scripts/site-probe.js`, `find-fonts.mjs`, `type-sheet.html`, `slop-check.js`, `resize-check.mjs`, `render.mjs`, `check-setup.mjs` | reading a live site's design, finding and comparing typefaces, checking a finished page, checking it at every size, rendering a video, seeing what is missing on this computer |

**Tools and the computer.** Paths above are inside this skill's own folder; run the tools from the project's folder with their full path, in quotes. They work on Windows, macOS and Linux and find Chrome or Edge themselves. Run `check-setup.mjs` before the first check or render. If something is missing, tell the person in one line what it is for and the command to get it, ask before installing it, and carry on with what works without it. On Windows, Python may be `py` or `python`, and `NAME=value command` does not work in PowerShell.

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
4. If it is still truly open ("make something cool for my brand"), ask one question: "Is this a page people visit, or a video people watch?" Otherwise do not ask about this one. The questions of stop 1 still come.

Say the choice in one line as you start, so a wrong guess costs seconds: "I'm making this as a website, with the 3D model driven by scroll."

## 2. The path

1. **Read** what they gave you: profile, logo, photos, links, past work, earlier messages.
2. **STOP 1: ask.** One message, at most four easy questions (`guide.md`, part 1). Wait for the answer.
3. **Research** the field on real, live sites (`research.md`). For a video, study films and posts in the same way.
4. **STOP 2: offer three directions** that truly differ, one recommended (`guide.md`, part 2). Wait for the pick.
5. **Write the decision card** (`research.md`, section 8) and the five lines in section 4 below.
6. **Build** the first screen and one moving scene, on a phone first and then wide (`responsive.md`). For a video, the storyboard and stills.
7. **STOP 3: show it** and ask what to keep and what bothers them (`guide.md`, part 3). Wait, then finish.
8. **Take away** (section 5) and **check** (section 6).

**What a stop is.** Ask with the question tool (`AskUserQuestion`) if you have it. If not, write the questions and **end your turn there**. Until the answer comes, write no page, film, code or design file. A stop is never met by asking and going on in the same turn, by answering your own question, or by "I'll assume".

These are not reasons to pass a stop:
- the request is short, vague or simple ("make a website for my barber shop"). That is exactly when to ask
- you could guess, sample facts would do, or it would save time
- a general setting to work on your own, or edits being accepted automatically. The person chose a skill that guides them

**Only the person opens a stop**, in one of these ways:

| They | Then |
|---|---|
| answer, even partly | go on. Do not ask the rest again |
| say "you choose", "surprise me", "just build it", "no questions" | pass all the stops, take your own recommendation, and say the idea and your biggest assumption in one line |
| have already told you everything part 1 asks | skip stop 1 only, and say in two lines what you understood |
| name an exact style, or picked a direction before | skip stop 2 only |
| want a small change to something that exists | no stops, make the change |
| cannot be reached at all (a script or scheduled run with nobody there) | go on with your recommendation, and list the choices you made for them |

**One site, few tools.** This skill holds far more than any site should use: one main movement, at most two details, one way of joining sections. Choose because of the concept, never because it is here. Ready-made parts from a library are allowed for ordinary pieces, never for the first screen or the signature move, unless the person asks for that (`prebuilt.md`). Do not reuse the look of an earlier project or of the examples.

## 3. When the request is vague

"Make me a website for my coffee shop" is a normal request, not a reason for a generic page. Stop 1 comes first; this is how you think with whatever they answer, or if they say "you choose".

1. **Name the default, then ban it.** One line on what a typical AI page for this would be ("brown and cream, latte photo, *Elevate your coffee experience*, three icon cards"). None of it may appear.
2. **Say who visits and the one thing they came for.** The page does that first.
3. **List five true, particular things about the subject**: its materials, tools, measurements, sounds, habits, the words its people use.
4. **Turn one of them into the picture and the signature move.** "A pod holds about forty beans" became forty beans that turn into the forty squares of a bar. Think of three such ideas and take the one that could belong to nobody else.
5. **Take colours from the subject's world, but not its obvious one**: the colour beside it, behind it or opposite it.
6. **Write real copy.** Fill unknown facts with believable samples, mark them as samples once on the page, and list for the person what to replace.

**No photos?** Draw the subject as a large, simple, accurate illustration, model it in 3D, or make the type the picture. An image tool the person already has is fine too. Never ship grey boxes, a stock-looking photo passed off as their shop, or abstract blobs.

## 4. Direction in five lines (both modes)

Write these down in five lines before any code. Generic work comes from skipping this step.

- **Subject.** What is it really, and what does it look, sound or feel like in the world? Take the visual idea from there: a round speaker suggests rings and slats, a bakery suggests scoring, steam and stacked trays.
- **One signature move.** A single thing people will describe to a friend ("the speaker comes apart as you scroll"). Everything else stays quiet to let it land.
- **Colour.** One dominant colour used in large flat fields, one support, one accent, all from the subject. Text at 4.5:1 or better, 3:1 for large type.
- **Type.** Chosen from the subject and seen in its real words, never the first font that comes to mind (`type.md`). One or two families, with the reason in one line. **Every heading is one typeface, one style, one colour**: never half upright and half italic, never a line or phrase in a second colour.
- **Motion character.** Pick one row and use it everywhere.

| Character | Standard move | Curve | Overshoot |
|---|---|---|---|
| Calm, premium | 450–700 ms | `cubic-bezier(.2,.7,.1,1)` | none |
| Clear, product | 200–350 ms | `cubic-bezier(.2,0,0,1)` | none |
| Bold, energetic | 150–300 ms | `cubic-bezier(.16,1,.3,1)` | 0–10% |
| Playful | 250–450 ms | `cubic-bezier(.34,1.56,.64,1)` | 10–20% |

**One world, first to last. This rule is firm, for sites and films alike.** Colours, letters, shapes, pictures, movement and sound all come from the brand's own world and trade, and hold from the first frame or screen to the last.

- Before building, name five things from that world and give each a job: ground, main shape, movement, join between scenes, closing picture. A kente weaver: cloth colours, the strip, the shuttle's pass, seams closing, the finished cloth under the name.
- Every scene, section, button, menu, form, footer and end card is made from those five. No part falls back to a standard look because it is "only the footer".
- Something new may enter only if it belongs to the same world. An effect that does not is left out, however good it is.

**Unless the person names a style. Then follow that style exactly**, first to last, even where it goes against the brand's usual look or a rule in this file ("Apple-style minimal", "like this reel", "90s poster"). Skip the three directions; do not talk them out of it.

- Study real examples of it first, live, and write down what makes it: ground, amount of empty space, type size and weight, light, speed and curve of movement, how scenes join, sound. Apple-style minimal motion, for example: a plain white or black ground, one object in beautiful light, one short line at a time, a slow and smooth camera, no bounce, no decoration, long holds.
- The style decides how it looks and moves. The brand still gives the product, the facts, the words and the logo.
- Take the style, never the other company's logo, pictures, words or licensed font.
- A style named for one part ("minimal, but keep our colours") rules that part; the brand's world fills the rest.

Words: say what the thing is and does, in the customer's language. Never invent testimonials, clients, awards or results. Mark made-up sample facts as samples.

**If the `ui-ux-pro-max` skill is installed**, run its search for candidate palettes, font pairs and UX rules (`--design-system` for a new project, `--domain ux` for one problem, `--stack` for framework rules). It matches on keywords, so treat results as candidates: a luxury watch query can return gaming fonts. Your five lines above win.

If the person has a brand or an existing design system, that wins over everything here.

## 5. The unslop pass

Slop is what is left when nobody decided anything: every part is there because pages usually have it. So **take away first, then let the subject decide**. Run these eight edits on every first screen:

| Generic | Do this |
|---|---|
| Three feature cards under the hero | Remove them. Say the one fact that matters where it is needed |
| A pastel or blue gradient behind everything | A ground that belongs to the subject. If there is a photo, continue its own background to the edges, so the box around it disappears |
| The product small, in a rounded box with badges floating on it | Remove box and badges. Make the subject the biggest thing on the screen |
| A slogan ("Unleash your full potential") | The name of the thing, set large. One style and one colour for the whole heading: no italic word, no second colour, no faded half |
| Home, About, Products, Contact | Words only this site would use (Specifications, Fit guide, Bag), quietly set, with one thin rule below |
| Price and facts in a list | Put them on the picture, beside the part they describe |
| "Shop now" next to "Learn more" | One button that names exactly what happens ("Add to bag") |
| Empty space at the bottom, or more cards | Something useful: a slider through the range, a place in the set, opening hours |

Also out unless asked for: a heading that mixes italics or colours, a font picked by habit (Inter, Poppins, Playfair Display, Space Grotesk, Instrument Serif and the like), gradient text, purple-to-blue, near-black with one neon accent as a reflex, cream with a serif and terracotta, glass panels, emoji as icons, a small label above every heading, everything centred, blobs, the same fade-up on every section, invented ratings and "trusted by" logos.

**Swap test**: put a competitor's name on the page. If it still fits, the page says nothing yet; go back to the subject. **Squint test**: blur the first screen. One thing should clearly win.

**Automatic check**: run `scripts/slop-check.js` on the finished page, in the browser console or with `page.evaluate`. Keep what it lists only if you can say why this subject needs it. An empty list does not make a page good.

## 6. Check, then hand over

Look at real pictures of the work, not only the code. Fix what you see, and say what you could not test.

**Website**: screenshots at 390, 768 and 1440 px wide and of a phone on its side, at eight or more scroll positions, plus one run with reduced motion. Judge the phone first.
- [ ] The phone version is as good as the wide one or better: its own composition, its own touch version of every hover, nothing merely shrunk or missing
- [ ] `scripts/resize-check.mjs` passes: 320 to 2560 px, and a window resized as fast as possible, with every canvas and 3D scene following in the same frame
- [ ] Every heading is one typeface, one style, one colour, and the typeface has a reason that names the subject
- [ ] No text over busy picture, under the header, or cut off
- [ ] The picture and the words tell the same thing at the same moment
- [ ] No sideways scroll, console errors or missing files
- [ ] Scrolling back up works; jumping by a menu link lands properly
- [ ] With 3D blocked and with reduced motion, the page still makes sense
- [ ] The unslop pass in section 5 is done, the automatic check is answered, and the swap test holds

**Video**: the contact sheet, the first frame, both sides of every cut, and the last second.
- [ ] The script holds without effects, every phrase has its own picture, and three or four effects at most, each with a reason (`motion-craft.md`)
- [ ] First frame is not empty; no blank frame at a cut
- [ ] Every line can be read at its speed; nothing collides or leaves the frame
- [ ] Size, length, frame rate and sound confirmed with `ffprobe`
- [ ] Understandable with the sound off

Both, **the one-world test**: put the first, a middle and the last picture side by side with the name covered. Anyone should see that they belong together, and guess the trade. Rebuild any part that could sit in another brand's work. If the person named a style, compare with real examples of that style instead.

Then: does the signature move land? If someone saw it for three seconds, what would they remember? If the answer is "nice gradients", go back to section 4.

Hand over the working link or file, one line on the idea behind it, and anything that is sample content or untested.

## Credits

Written for this skill, building on ideas from UI UX Pro Max by Next Level Builder (MIT) and Motion Design Skill by LottieFiles (MIT). The list of seven details follows a reel by @li.on.ai on Instagram; the eight unslop edits follow one by @pierredelcourr. The list of prebuilt libraries follows a reel by @bendoescareer, and the ten showpieces one by @ryannaghib. The motion craft was learned by watching films by @charles.unemployed (the effects by name), EarnEdits, Motion Lab, Jonny Dcruz, Kaloyan, We Create, Miracle, Divyansh and Sultan. The 3D forms were learned by watching sites, among them the gallery at motionsites.ai; none of its prompts or code are used. The code is our own. three.js and matter.js are MIT. GSAP is free, including for commercial sites, under its own no-charge licence.
