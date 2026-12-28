# Choosing typefaces

Type is most of what a page looks like, and people feel its character before they read a word. So it is chosen like the picture is: from the subject, with a reason. A typeface picked because it came to mind first is a random one.

## 1. The headline that is never made

Half the heading upright, half in italics, then a last line or phrase in another colour or faded. It is the commonest generated headline there is, and it is ugly. The rule for every heading, on sites and in videos:

- **One typeface, one style, one colour** from the first letter to the last. No italic word, no tinted word, no greyed second half, no serif word dropped into a sans line.
- The line under it is clearly smaller and does another job. It is never a second headline in another colour.
- Emphasis comes from what the words say, from size, from weight across the whole line, from where the line breaks, and from the empty space around it.
- A whole heading in italics is allowed when the subject calls for it (speed, handwriting, a wine list). A mix is not.

Only the person can lift this, by asking for it or by having a logo that already does it.

## 2. From the subject to the letters

Do this in order, and write one line for each. It takes minutes.

1. **Voice.** Three words for how this business talks to its customer, and one it must never sound like ("steady, exact, human; never playful").
2. **Where its letters already live.** The signs, crates, tickets, labels, tools, book pages and shopfronts of this trade and place. That is a better source than any mood word: spare-part crates are stencilled, ledgers have old figures, school books have open round letters.
3. **Form.** Turn both into things you can see in a letter:

| Say | Look for |
|---|---|
| steady, exact, long papers | upright serif with sturdy feet, low contrast, even spacing |
| costly, slow | fine contrast at large size, open spacing, light weight. Not automatically a thin high-contrast serif: that is every luxury page |
| friendly, near | open shapes, round ends, single-storey a |
| hand made | uneven stroke, brush or pen traces, soft corners |
| strong, quick, outdoors | heavy, narrow or very wide, flat sides, tight spacing |
| made by machine, engineered | squared curves, even stroke, clear figures |
| old and local | wood type, sign painting, the period the business is from |

4. **What the category wears.** Note the typefaces of the three rivals you studied. If they share one look, either leave it, or keep it and be clearly better at it.
5. **Hard limits**: languages and signs needed (₵ € ₦, Twi ɛ ɔ, Yoruba ẹ ọ ṣ, French accents), figures for prices and tables, how long the texts are, a licence that allows web use.

Character is real but modest: tests find that people link typefaces to traits within a glance and that a fitting face helps the message, with small effects. A bad fit is noticed more than a perfect one. Legibility comes first.

## 3. Find candidates, then look

Never decide from memory or from a name.

```
node scripts/find-fonts.mjs "sincere competent -playful" --kind serif --not "Fonts Used Last Time"
```

It searches Google's own ratings of its library by trait, drops the badly drawn ones, and leaves out the worn-out ones (Inter, Poppins, Montserrat, Playfair Display, Space Grotesk, Instrument Serif, Fraunces, Cormorant, Bebas Neue and others that sit on every generated page). Its numbers are opinions, and it matches traits, not your subject: add candidates of your own from step 2. Fontshare, Velvetyne and small foundries are worth a look too, each with its own licence to read. If the person owns a brand typeface, use that and stop here.

Then open `scripts/type-sheet.html` with five or six candidates, **the real name, the real first line and a real paragraph**:

```
type-sheet.html?fonts=Gelasio|Bitter|Rokkitt&name=Harbour %26 Quansah&line=Shipping lawyers in Takoradi&chars=₵ɛɔ&weight=600
```

It loads them from Google Fonts and marks letters that a typeface does not have. Look at a screenshot and judge:

- **The letters in this name.** A typeface can be lovely and have a dull K. Look at the capitals, the g, a, R, &, and the odd pairs.
- **Cover the words and keep the shapes**: do they still belong to the voice? Set a rival's name in it. If it suits them as well, look further.
- **At 18 px**: do I, l and 1 differ? Is the x-height generous, are the openings open?
- **Missing letters.** One missing ₵ puts a stray sign in every price. Choose another face, or set that text in the partner that has it.

Keep one, and say why in a sentence that names the subject. "It looks modern" is not a reason. "Its letters are the ones on spare-part crates" is.

## 4. One or two, never three

- **One family is often enough**: a large family with several weights or widths carries a whole site.
- **A second one needs a job** the first cannot do, usually long text, prices or tables.
- The pair **shares one thing and differs clearly in another**. Shared: proportions, x-height, the way curves are built, the same designer. Different: serif and sans, wide and narrow, loud and plain. Two that nearly match look like a mistake.
- The display face speaks once per screen, large. It never sets paragraphs, buttons or forms.
- Fake bold and fake italic are out: load only weights that exist, and set `font-synthesis:none`.

## 5. Set it well

| | Start here |
|---|---|
| Text size | 17 to 20 px on phones as well; nothing people must read under 14 |
| Line length | 45 to 75 letters (`max-width:32em` is close) |
| Line height | text 1.4 to 1.55, large headings .9 to 1.1; longer lines need more |
| Letter spacing | large headings −.01 to −.03 em; text 0; all capitals +.05 em, except very large ones |
| Steps | few and far apart: text, line, heading. A heading at least three times the text on the first screen |
| Breaks | break a heading where the voice would pause; `text-wrap:balance` for headings, `pretty` for text; no lone last word |
| Figures | `tabular-nums lining-nums` in tables and prices that change; old-style figures inside sentences if the face has them |
| Signs | real ’ “ ” – × and a space that cannot break between a number and its unit |
| Alignment | left for more than two lines |
| Light text on dark | a little more weight and line height |

Headings use `clamp()`, and the longest word must fit at 390 px. Check it, never let it break in the middle.

**Loading.** Two files, about 100 KB at most: woff2, only the letters needed (`&text=` for a name set very large, otherwise the right language sets), served from the site itself. `font-display:swap`, preload the one in the first screen, and a system fallback of similar width so that nothing jumps.

**Moving letters.** If the type is to move (weight near the pointer, width on scroll), pick a variable font with that axis at this step, not after.

## 6. Tell the person

Show two or three finalists set in their own name, in the three directions of `guide.md`, with one plain line each: "sturdy, like a ledger", "round, like a float". Never ask "serif or sans?". Write the choice, the reason and one rejected face in the decision card, so the next project does not take the same.

`examples/type` shows four businesses taken through these steps.

Sources: [Google Design on choosing web fonts](https://design.google/library/choosing-web-fonts-beginners-guide), [Smashing Magazine on choosing a typeface](https://www.smashingmagazine.com/2011/03/how-to-choose-a-typeface/), [Adobe Design on pairing](https://adobe.design/ideas/three-secrets-to-font-pairing), [Practical Typography](https://practicaltypography.com/summary-of-key-rules.html), [two studies on typeface and content](https://microsoft.com/en-us/research/uploads/prod/2021/06/Hazlett-Larson-Shaikh-Chaparo-2013-two-studies-on-how-a-typeface-congruent-with-content-can-enhance-onscreen-communication.pdf), [design patterns common on generated pages](https://adriankrebs.ch/blog/design-slop/).
