# Colour

## Give each colour a job

Before picking values, finish this sentence for every colour: "This colour appears if and only if ___." A green that means "this seat is free" works in the seating plan, in the list of dates, on the button that takes a seat, and in the sentence that says how many are left. A green that is "the accent" ends up on whatever looked empty.

Usually enough: a ground, an ink, one colour with the main job, and status colours that appear only with status. Every further colour needs its own sentence.

## Choose the ground first

The ground covers most of the pixels and sets the mood before anything is read, and it is where habits are strongest. Off-white, cream and near-black are not neutral choices. They are the ones everybody makes. Pale blue-grey is where people go next when they are told to avoid cream, and it is the same non-decision in another colour. Navy is its dark version.

Consider the whole range:

- **Pure white** is crisp and lets one strong colour work hard.
- **Tinted light grounds** in the hue you were dealt or can justify. Make the tint strong enough to name (chroma around 0.04 to 0.09 in OKLCH), or go back to white.
- **Mid-tones** (lightness around 0.65 to 0.85) are rarely used, memorable, and take dark text well.
- **Saturated grounds** for a first screen or a short page. Keep long reading off them.
- **Dark grounds** for things used in the dark or bright content such as images and maps. Dark does not mean technical.

Cream is right when something specific to this product is that colour. Write down what.

## Build the palette

Work in OKLCH, because equal steps look equal there.

```css
:root {
  --hue: /* the dealt or justified hue */;
  --ground: oklch(0.86 0.07 var(--hue));
  --ink:    oklch(0.24 0.05 var(--hue));  /* same hue as the ground, not grey */
  --free:   /* a seat you can take, and nothing else */;
  --late:   /* overdue, and nothing else */;
}
```

- Give the neutrals the hue of the ground. Pure grey on a tinted ground looks dirty.
- Secondary text: mix ink towards the ground until contrast is about 5:1 to 6:1, or keep full ink and use size and weight. Two text tones cover nearly everything.
- Avoid pairing colours of equal lightness. They vibrate and vanish for colour-blind people. Compare the screenshot in greyscale.
- Take unexpected neighbours over complementary pairs: moss and pink, brick and lilac, plum and pale lime.
- Match the temperature to the subject. A cold page for something people want to eat, wear or cuddle works against it, however well it is built.
- The proportions are the palette. The same three colours at 80/15/5 and at 40/40/20 are two different designs.

## Gradients

Gradients are fine when they describe **light, depth or a quantity**. On resend.com the headings run from white to half-transparent white, so the letters look lit from one side. One hue, changing in one property, for a physical reason. A gradient that travels from one hue to another as decoration has no such reason.

## Contrast

- 4.5:1 for text, 3:1 for text of 24px and more, for icons, for field borders and for focus rings.
- Labels on the coloured button are the most common failure: white on mid-orange, mid-green or sky blue. Use dark text or a darker fill.
- Never state something by colour alone. Add a word, a shape or a position.
- Text over an image is measured at the worst spot, not on average.

## Dark mode

Provide it if the project has it, or people will use the thing at night. It is a second design, not an inversion:

- Raised surfaces get lighter. Shadows hardly show, so separate with tone.
- Light letters on dark look heavier. Take the weight down a little (400 to 370 with a variable font), and keep pure white for the strongest element only.
- Set `color-scheme: dark`, or scrollbars, selects and date pickers stay white.
- Lower the chroma of large coloured areas, and raise the lightness of coloured text.
- The colour with the main job keeps its meaning and its rank. Look at both themes with `look.mjs --theme both`.
