# Looking and fixing

You wrote the code, so you will tend to see what you meant. The method below makes you see what is there.

## 1. Collect the pictures

```bash
node <skill>/scripts/look.mjs page.html --slices --squint
```

Open, in this order: desktop first screen, squint, desktop full page, the slices, phone first screen, phone full page. Also open the important states (`--click ".menu-button"`), and the second theme if there is one. If something moves, film it ([motion.md](motion.md), last section).

## 2. Describe before judging

Write down, for the first screen, only what is visible: "A large green area with a white headline in the top left. Below it a seating plan, and to the right a dark panel. My eye goes to the dark panel, then the headline, then the plan."

Compare that with the ranking you planned. If the eye goes somewhere else, this is the first thing to fix.

## 3. Ask

**Idea**
- Is the chosen idea on the first screen, large, without explanation? Estimate the share of the first screen that the carrier takes. Below about 40%, enlarge it or move it up.
- Stranger test: without reading a word, what kind of place or tool is this?
- Where does it stop? Find the section that could have come from any other site.
- Is it executed boldly, or did it shrink into an illustration in a box on the right?

**Composition**
- Squint: one clear mass, or several equal ones?
- Is there dead space nobody decided on, for example a half-empty column beside a long one, or a narrow container in the middle of a wide window?
- Do two sections in a row have the same structure?
- Is something moving? The picture you just took shows what many visitors see first. If the drawing is half empty in it, start from the finished state.

**Type**
- Is the headline one of the worn-out patterns in [writing.md](writing.md)?
- Can you read the smallest text in the screenshot at normal size without effort? If not, it is too small or too pale.
- Would somebody hang this up, or only file it? If only file it, name the one area that deserves more size, weight or care.
- Is there one real jump in scale? Are headline breaks where the sense breaks? Any single word alone on a line?
- Any accidental size, or text too small for the distance?

**Detail** (look at the slices at full size)
- Do edges line up? Are gaps equal where they claim to be?
- Does large type touch the next line (a g above a Y), or straddle an edge so that it looks like a mistake? If an overlap is intended, make it unmistakable. If not, remove it.
- Do labels collide, touch lines or leave their boxes? Look closely at charts, at drawings and at the end of long words.
- Do the smallest elements belong to the same physics as the biggest one?

**Truth**
- Do the numbers agree with each other and with the captions? Is any word or fact said twice in a row? Is anything invented that looks real?

**Phone**
- Does the idea survive? Is the one job reachable without scrolling past decoration?

**Reflex**
- Put your reflex line next to the screenshot. Which of ground, type and layout has crept back?

When the design itself stands, do the finishing pass in [finish.md](finish.md) before the last round.

## 4. Choose three

Write the three weakest things as observation, reason and change:

> The seating plan is the same size as the programme notes, so nothing asks to be pressed. Change: give the plan the full width, and turn the notes into one line with a link.

At least one of the three concerns the idea or the composition. If all your findings are paddings and contrast ratios, you are polishing a plan you have not questioned.

Prefer changes that remove or enlarge to changes that add. If an element resists three attempts, delete it and see whether anyone would miss it.

## 5. Look again

Take new pictures and check that the three problems are gone **and** that nothing else broke. Write one line per round into `DESIGN.md`. Two rounds at least, four at most. **The last thing you do is look, not edit.** After the final change, however small, take the desktop and phone pictures again and open them, then fill in the *Last look* line. If a page is still weak after four, the idea is the problem: go back to step 2 with another hand, and say so.

## Reading check.mjs

- **ERRORS** are measurable failures. Fix all of them. Contrast is computed from the backgrounds of parent elements. If a layer that is not a parent lies behind the text, verify it in the picture and note it.
- **LOOK** points to places that need your eyes. Some are fine.
- **ASK** lists habits. The answer is a reason or a change. If your reason would fit any other product, change it. [tells.md](tells.md) has the background.
- **INVENTORY** shows what the design really consists of. Eleven sizes and nine greys mean that the system in `DESIGN.md` was not followed.
