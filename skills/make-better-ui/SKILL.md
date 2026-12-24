---
name: make-better-ui
description: Use when designing, building, restyling or improving any user interface - landing page, website, dashboard, admin panel, analytics, chart, web app screen, form, component, UI animation or transition - and when a UI looks generic, templated, AI-generated, bland, "slop", or the user asks for something beautiful, distinctive, polished or professionally designed. Works with any web stack (HTML, CSS, Tailwind, React, Vue, Svelte).
license: MIT
---

# Make better UI

Good interfaces are carried by **one idea, taken down to the smallest detail**. Generic ones are a set of safe defaults that never met each other.

You already have taste enough to recognise good work. What goes wrong is earlier: the first answer that comes to mind is the same one every time, whatever the product is. So this skill makes you name that answer, look past it, write down what you decided, and then look at what you made.

`<skill>` below is the folder this file is in.

## Pick the size of the job

| Request | Do |
|---|---|
| **Touch-up**: one component, one bug, one tweak | Follow the existing design. Change it, then do step 5 once. Skip the rest. |
| **New screen** in a product that already has a look | Read `DESIGN.md` or extract the look from the code. Start at step 3. |
| **Improve** an existing screen | Read [redesign.md](references/redesign.md), which tells you what to keep. |
| **New design**: new product, or a restart | All steps. |

## 1. Understand

Read the project first. Then write three lines:

- **Who, where, in what state?** "Bike mechanic, greasy hands, a customer waiting at the counter."
- **The one job.** The question this screen answers or the action it exists for.
- **The mechanism.** What the product actually does, as a physical verb: a tyre *wears down* with every kilometre, a waiting list *moves up* one place, a dictionary *joins* two people who share no language.

If something is unknown, choose a sensible answer and tell the user you assumed it. Do not invent facts that would be published: prices, customers, statistics, addresses, reviews. Mark those as placeholders.

## 2. Find the idea

Read [direction.md](references/direction.md) now. In short:

**a. Write the reflex.** The design you would produce without thinking, in one line: ground colour, typeface, layout, accent. Be honest. For most briefs today it is an off-white or cream page, a characterful serif, text on the left with a box on the right, one rust or green accent. This candidate is out.

**b. Deal.** Run this. It gives you starting constraints from outside your own habits, and takes two of the usual solutions off the table:

```bash
node <skill>/scripts/deal.mjs --for page        # landing pages, sites, editorial
node <skill>/scripts/deal.mjs --for app         # tools, forms, working screens
node <skill>/scripts/deal.mjs --for dashboard   # overviews, monitoring, analytics, admin panels
```

**Tone** comes from the request. Add `--tone quiet` when the user says clean, minimal, simple, professional, elegant, *sade* or *profesyonel*, or names a restrained site as a reference. Dashboards are quiet unless the user wants otherwise. Quiet work follows [quiet.md](references/quiet.md): neutral ground, one small accent, character from precision. A loud answer to a request for something professional is a wrong answer, however original it is.

**c. Write three directions**, one per dealt hand. Each is a single sentence that starts from **the mechanism or the answer**, then says what carries it and what is there to look at. What the user asked for (dark, a brand colour, a menu) always beats the deal. Otherwise change a dealt constraint only when it stops people from doing the one job, and say so.

> For a service that tracks tyre wear on delivery vans.
> Good: "The page loses its tread. Thick black grooves thin out as the kilometres rise, and black means *rubber left* everywhere."
> Costume: "A garage workshop, with oil stains, stencil type and a clipboard."

The second one describes what the page is *dressed as*. Take the nouns away and nothing is left to design with. If a direction is an old document, a paper texture or a trade's stationery, rewrite it from the mechanism.

**d. Choose** the direction that could belong to no other product, that a stranger would understand without reading, that helps the one job most, and that you can execute well with the tools you have. Tell the user the idea in two sentences and carry on. Stop for an answer only if they asked to choose.

## 3. Decide, in writing

Copy [DESIGN.template.md](assets/DESIGN.template.md) to `DESIGN.md` in the project (or add to the design document that exists) and fill in **every line** before writing UI code. If you may only deliver a single file, write it in a temporary folder. Fill it in all the same. Each decision carries a *because* that mentions this product. "Because it feels calm and trustworthy" fits every product, so it is not a reason.

Read the guides for the decisions you are making:

| Deciding | Read |
|---|---|
| Typefaces, sizes, spacing of type | [typography.md](references/typography.md) |
| Ground, palette, contrast, dark mode | [color.md](references/color.md) |
| Layout, hierarchy, scale, spacing | [composition.md](references/composition.md) |
| Borders, shadows, corners, icons, component states | [material.md](references/material.md) |
| What to show when you have no photographs | [imagery.md](references/imagery.md) |
| Charts, sparklines, data tables | [charts.md](references/charts.md) |
| A restrained, clean or professional look | [quiet.md](references/quiet.md) |
| Animation, transitions, feedback: whenever something opens, moves or changes | [motion.md](references/motion.md), with [recipes that run](assets/motion-recipes.html) |
| Headlines, labels, sample data, languages | [writing.md](references/writing.md) |

And the one for your surface: [landing](references/surface-landing.md), [dashboard](references/surface-dashboard.md), [app or tool](references/surface-app.md), [form or flow](references/surface-form.md). For any page people open on a phone, also [mobile](references/surface-mobile.md).

For a new design, typography, color and composition are the minimum.

## 4. Build

- Use the project's stack and components. Put the decisions into tokens (CSS variables or the theme file), so that `DESIGN.md` and the code agree.
- Write the real content first. Layout follows from the actual words and numbers, and sample data has to add up: totals match, trends match their captions.
- Build the part that carries the idea first, at full quality. Everything else stays quieter than it.
- Build the states that can occur: hover, keyboard focus, empty, loading, error, very long text.

## 5. Look, then fix

A design you have not looked at is not finished. Reading your own code does not count: the common failures (sideways scroll, unreadable buttons, a chart leaving its box, fonts that did not load) are invisible in the source.

```bash
node <skill>/scripts/look.mjs  <url or file.html> --slices --squint
node <skill>/scripts/check.mjs <url or file.html>
```

`look` saves screenshots. **Open them with your image or file reading tool.** `check` measures contrast, overflow, focus and fonts, and asks about habits. If anything on the page moves, `film.mjs` shows it as a strip of frames: `film.mjs page.html --click "#save"`. All of them use an installed Chrome or Edge.

Then follow [critique.md](references/critique.md). Each round:

1. **Describe** what is on screen before judging it. Where does the eye land first, second, third?
2. **Name the three weakest things**, at least one about the design itself and not only a measured error.
3. **Fix them, and look again.**

Before the last round, go through [finish.md](references/finish.md): difficult data, every state, what floats, what the browser leaves unstyled.

Do at least two rounds for a new design, and stop after four. Finish with a look, not with an edit: fill in *Last look* in `DESIGN.md` from pictures taken after the final change. All `ERRORS` from `check` are fixed before you finish.

If no browser is available, say in your final message that the result has not been seen.

## 6. Hand over

In a few lines: the idea, the decisions that matter, what you assumed or invented, and what you did not verify. Do not describe the page as beautiful. Leave `DESIGN.md` for the next screen.

## Before you say it is done

- [ ] Cover the logo and squint so that no word is readable. Is it still clear what kind of thing this is?
- [ ] Can you point to the idea in the largest thing on the page **and** in a small one?
- [ ] Does each colour mean something, or is it there because the page needed colour?
- [ ] Is there one clear jump in scale, with one thing much larger than everything else? (In quiet work: one thing clearly brighter or darker than the rest.)
- [ ] Does the main headline avoid the shape "X is down. Your Y isn't" and the other patterns in writing.md?
- [ ] For tools and dashboards: is everything the request asks for visible on the first screen at its real size? Do totals, titles and charts agree when recalculated?
- [ ] Does the tone match the words the user used?
- [ ] Does it differ from your reflex line in ground, type **and** layout? (In quiet work the ground may be white or black. The layout and the main element may not be the reflex.)
- [ ] Does it hold with a very long name, with one item and with none?
- [ ] Have you opened the desktop and the phone screenshots after your last change?

## Shortcuts that lead back to the average

| Thought | What is true |
|---|---|
| "The brief is simple, I'll go straight to code" | Simple briefs get the reflex most reliably. Steps 1 to 3 take a page of notes. |
| "Not cream, then. A pale blue feels fresh" | That is the same decision in another colour. Use the dealt hue, or say what the colour means. |
| "Warm cream suits this product" | It gets chosen for shops, developer tools and medical software alike. It suits none of them in particular. |
| "The subject is historical, crafted or serious, so a serif on paper" | That is the costume. Go back to the mechanism. |
| "I avoided every cliché, so it is good" | Avoiding is not an idea. Clean and forgettable also fails. |
| "I'll add one more effect to make it special" | Specialness comes from pushing the one idea further, not from a second one. |
| "The user already has a gradient, so it is their brand" | See the brand test in redesign.md. |
| "Four stat cards, a chart and a table: that is what a dashboard is" | The frame may stay if the product has several sections. The decisions inside it have to be yours: start from the questions in surface-dashboard.md. |
| "I checked the code carefully" | Look at the picture. |
