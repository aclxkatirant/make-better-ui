# Typography

Type covers more of the screen than anything else, so most of the character and most of the mistakes are here.

## Choosing a typeface

1. Say what the letters have to do: be read at a distance, fit long German words, line up figures, shout one word, disappear.
2. Name your reflex and put it aside. Current reflexes: Fraunces, Playfair Display, Cormorant, Instrument Serif and DM Serif for "character"; Inter, Geist, DM Sans, Space Grotesk and Manrope for "modern"; IBM Plex Mono and JetBrains Mono for "technical".
3. Look at the dealt candidates. Set **the actual headline**, not "Hamburgefonts", in each, and take a screenshot. Choose by looking at the letters this headline really contains.
4. Check the language. Turkish needs ğ ş ı İ, Polish ł ą, Vietnamese stacked accents. `check.mjs` reports when a fallback font is filling in for missing letters.

One family is enough for most work. A second one earns its place by doing a job the first cannot do. Two similar sans-serifs side by side look like a mistake.

If the project already has a brand typeface, use it. Character then comes from size, weight, width and spacing.

## Contrast in scale

Average pages use sizes that sit too close together: 48, 24, 18, 16. Decide on **one large jump** and keep the rest quiet:

- Content pages: the largest text is 6 to 12 times the body size on desktop.
- Apps: usually one figure or title at 3 to 8 times the body size, and everything else within 13 to 20px.
- Between neighbouring levels, change at least two of size, weight, colour and width. A 2px difference reads as an error.

Limit yourself to about six sizes per screen. More than eight usually means that hierarchy was improvised.

Fluid sizes need limits at both ends and have to be tested at both: `font-size: clamp(3rem, 1rem + 9vw, 10rem)`. For a headline in very large type, choose the size by its longest word at 360px.

## Spacing of letters and lines

- Tracking gets tighter as type gets larger. A measured example, vercel.com: -2% at 14px headings, -4% at 24px, -6% from 40px. Those are values for its own typeface. Wide faces need less, condensed ones often none.
- Text below 16px that is not a heading keeps its default tracking.
- Line height falls as size grows: 1.5 to 1.65 for reading, 1.3 for small headings, 0.9 to 1.05 for display. Check for collisions between descenders and capitals, and leave room for İ, Ş, Ğ and Ü.
- 45 to 75 characters per line for reading (`max-width: 65ch`).
- `text-wrap: balance` for headings, `text-wrap: pretty` for paragraphs. Then break the main headline by hand where the sense breaks.

## Weights

Contrast between weights matters more than the weights themselves. 400 next to 500 is invisible. 400 next to 700, or 300 at large size next to 600 at small size, is a decision. Variable fonts allow values such as 450 or 550. Use them to correct for the ground: light text on dark looks bolder, so reduce its weight a little.

## Figures

- `font-variant-numeric: tabular-nums` where numbers are compared in columns or change in place. Proportional figures in headlines.
- Align numbers right, or on the decimal point. Units are smaller or lighter, and always there.
- One format per screen for currency, dates and decimals, following the locale of the page.

## Details people feel

- Real quotation marks and apostrophes, true minus sign (−), non-breaking space between a number and its unit.
- Optical alignment: large type has side bearing. Pull a huge headline 2 to 6px to the left so that its stem lines up with the text below.
- Vertical centring by numbers looks low for text in buttons. Check it zoomed in.
- Look for alternates and features the typeface offers (`font-feature-settings`), and turn them on on purpose. Resend enables specific stylistic sets on all of its headings.
- Uppercase is for a few words at most, with added tracking, and only where it does something sentence case cannot.

## When a rule may go

Any of these, when the idea is about it: a poster page can have three-line leading at 0.8. A dense tool can live entirely between 12 and 14px. Say so in `DESIGN.md`.
